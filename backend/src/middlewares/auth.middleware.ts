import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { AppError } from "../utils/AppError.js";

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    role: string;
  };
}

export const authenticateToken = (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.startsWith("Bearer ") ? authHeader.split(" ")[1] : null;

  if (!token) {
    throw new AppError("Authentication token required", 401, "UNAUTHORIZED");
  }

  try {
    const decoded = jwt.verify(token, env.JWT_ACCESS_SECRET) as { id: string; role: string };
    req.user = decoded;
    next();
  } catch (err) {
    throw new AppError("Invalid or expired authentication token", 401, "UNAUTHORIZED");
  }
};

export const requireRole = (allowedRoles: string[]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      throw new AppError("Authentication required", 401, "UNAUTHORIZED");
    }

    const userRole = req.user.role.toLowerCase();
    const normalizedAllowed = allowedRoles.map(r => r.toLowerCase());

    const hasPermission = normalizedAllowed.some(role => {
      if (role === "patient" || role === "user") return userRole === "user" || userRole === "patient";
      if (role === "admin" || role === "system_admin") return userRole === "system_admin" || userRole === "admin";
      return userRole === role;
    });

    if (!hasPermission) {
      throw new AppError("Access forbidden: Insufficient privileges for this action", 403, "FORBIDDEN");
    }

    next();
  };
};
