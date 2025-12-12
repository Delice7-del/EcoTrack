import express from "express";
import cors from "cors";
import { authRouter } from "./routes/authRoute";
import activityRouter from "./routes/activityRoutes";
import wasteRouter from "./routes/wasteRoute";
import challengeRouter from "./routes/challengeRoute";
import tipsRouter from "./routes/tipsRoute";
import recyclingRouter from "./routes/recyclingRoute";
import { errorHandler } from "./middleware/errorMiddleware";

export const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRouter);
app.use("/api/activities", activityRouter);
app.use("/api/waste", wasteRouter);
app.use("/api/challenges", challengeRouter);
app.use("/api/tips", tipsRouter);
app.use("/api/recycling", recyclingRouter);

// Error handling
app.use(errorHandler);
