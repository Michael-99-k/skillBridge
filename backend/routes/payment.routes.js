import express from "express";
import { protect, requireRole } from "../middleware/auth.middleware.js";
import {
  initiatePayment, mpesaCallback, getPaymentStatus,
} from "../controller/payment.controller.js";

const router = express.Router();

// Daraja callback — NO auth (Daraja calls it). No "mpesa" in URL path.
router.post("/callback", mpesaCallback);

// Employer-only
router.use(protect, requireRole("employer"));
router.post("/stkpush", initiatePayment);
router.get("/status/:checkoutRequestId", getPaymentStatus);

export default router;