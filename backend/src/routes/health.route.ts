import { Router, Request, Response } from "express";
import mongoose from "mongoose";
import { redis } from "../config/redis.config.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.get(
  "/",
  asyncHandler(async (req: Request, res: Response) => {
    const mongoStatus = mongoose.connection.readyState === 1 ? "healthy" : "unhealthy";
    
    let redisStatus = "unhealthy";
    try {
      const ping = await redis.ping();
      if (ping === "PONG") {
        redisStatus = "healthy";
      }
    } catch (e) {
      redisStatus = "unhealthy";
    }

    const isHealthy = mongoStatus === "healthy" && redisStatus === "healthy";

    res.status(isHealthy ? 200 : 500).json({
      success: isHealthy,
      timestamp: new Date().toISOString(),
      services: {
        mongodb: mongoStatus,
        redis: redisStatus,
      },
    });
  })
);

export default router;
