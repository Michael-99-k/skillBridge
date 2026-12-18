import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/config.js";
import employerRoutes from "./routes/employer.routes.js";
import authRoutes from "./routes/auth.routes.js";
import jobSeekerRoutes from "./routes/jobseeker.routes.js";
import cors from "cors";
import cookieParser from "cookie-parser";
import portfolioRoutes from "./routes/portfolio.routes.js";
import jobRoutes from "./routes/job.routes.js";
import paymentRoutes from "./routes/payment.routes.js";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: function (origin, callback) {
      if (
        !origin ||
        origin === "http://localhost:5173" ||
        origin.endsWith(".vercel.app")
      ) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  }),
);

const MYPORT = process.env.PORT || 10000;

app.use("/api/v1/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Backend working just fine",
  });
});

app.use("/api/v1/employer", employerRoutes);
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/jobseeker", jobSeekerRoutes);
app.use("/api/v1/portfolio", portfolioRoutes);
app.use("/api/v1/jobs", jobRoutes);
app.use("/api/v1/payments", paymentRoutes);

const startServer = async () => {
  connectDB();
  app.listen(MYPORT, "0.0.0.0", () => {
    console.log(`Listening to request via PORT ${MYPORT}`);
  });
};

startServer();
