import express from "express";
import cors from "cors";
import { env } from "./config/env.js";
import { connectDB } from "./config/db.config.js";
import { connectRedis } from "./config/redis.config.js";
import { logger } from "./utils/logger.js";
import { loggingMiddleware } from "./middlewares/loggingMiddleware.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import healthRouter from "./routes/health.route.js";
import authRouter from "./routes/auth.route.js";

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(loggingMiddleware);

// Base route
app.get("/", (req, res) => {
  res.send("PsyCare AI Backend Running");
});

// APIs
app.use("/api/health", healthRouter);
app.use("/api/auth", authRouter);

// Fallback 404 Route
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Cannot ${req.method} ${req.originalUrl}`,
    code: "NOT_FOUND",
  });
});

// Central Error Handler
app.use(errorHandler);

const startServer = async () => {
  try {
    // Connect to database
    await connectDB();

    // Connect to Redis
    await connectRedis();

    const PORT = env.PORT;
    app.listen(PORT, () => {
      logger.info(`Server running in ${env.NODE_ENV} mode on port ${PORT}`);
    });
  } catch (error) {
    logger.error("Failed to start the application server:", error);
    process.exit(1);
  }
};

startServer();
