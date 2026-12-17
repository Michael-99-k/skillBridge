import { Mpesa } from "pesafy";
import Job from "../models/job.model.js";

const mpesa = new Mpesa({
  consumerKey: process.env.MPESA_CONSUMER_KEY,
  consumerSecret: process.env.MPESA_CONSUMER_SECRET,
  environment: process.env.MPESA_ENV || "sandbox",
  lipaNaMpesaShortCode: process.env.MPESA_SHORTCODE,
  lipaNaMpesaPassKey: process.env.MPESA_PASSKEY,
});

// POST /api/v1/payments/stkpush  body: { jobId, phone }
export const initiatePayment = async (req, res) => {
  try {
    const { jobId, phone } = req.body;
    if (!jobId || !phone) {
      return res.status(400).json({ success: false, message: "jobId and phone are required" });
    }

    const job = await Job.findOne({ _id: jobId, employer: req.user.id });
    if (!job) return res.status(404).json({ success: false, message: "Job not found" });
    if (job.paymentStatus === "paid") {
      return res.status(400).json({ success: false, message: "Job already paid" });
    }

    const push = await mpesa.stkPush({
      amount: 100, // KES, integer
      phoneNumber: phone,
      callbackUrl: process.env.MPESA_CALLBACK_URL,
      accountReference: `JOB-${job._id}`.slice(0, 12),
      transactionDesc: "Job posting fee",
    });

    job.checkoutRequestId = push.CheckoutRequestID;
    job.paymentStatus = "pending";
    await job.save();

    res.status(200).json({
      success: true,
      checkoutRequestId: push.CheckoutRequestID,
      message: "STK push sent. Enter your M-Pesa PIN.",
    });
  } catch (err) {
    console.error("STK push error:", err);
    res.status(500).json({ success: false, message: "Payment initiation failed" });
  }
};

// POST /api/v1/payments/callback  (Daraja calls this)
export const mpesaCallback = async (req, res) => {
  res.sendStatus(200); // respond first to stop Daraja retries

  try {
    const callback = req.body?.Body?.stkCallback;
    if (!callback) return;

    const checkoutId = callback.CheckoutRequestID;
    const job = await Job.findOne({ checkoutRequestId: checkoutId });
    if (!job) return;

    // Do NOT trust the callback alone — actively query Daraja
    const status = await mpesa.stkQuery({ checkoutRequestId: checkoutId });

    if (status.ResultCode === 0) {
      const receipt = status.CallbackMetadata?.Item?.find(
        (i) => i.Name === "MpesaReceiptNumber"
      )?.Value;

      job.paymentStatus = "paid";
      job.mpesaReceipt = receipt || "N/A";
      job.status = "published";
      job.publishedAt = new Date();
      await job.save();
    } else {
      // Timeout (1037) may still mean money moved — keep pending and re-check later
      if (callback.ResultCode === 1037) {
        job.paymentStatus = "pending";
      } else {
        job.paymentStatus = "failed";
      }
      await job.save();
    }
  } catch (err) {
    console.error("Callback error:", err);
  }
};

// GET /api/v1/payments/status/:checkoutRequestId
export const getPaymentStatus = async (req, res) => {
  try {
    const job = await Job.findOne({
      checkoutRequestId: req.params.checkoutRequestId,
      employer: req.user.id,
    });
    if (!job) return res.status(404).json({ success: false, message: "Not found" });

    res.status(200).json({
      success: true,
      paymentStatus: job.paymentStatus,
      status: job.status,
      mpesaReceipt: job.mpesaReceipt || null,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Something went wrong" });
  }
};