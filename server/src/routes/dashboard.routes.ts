import { Router } from "express";
import { z } from "zod";
import { optionalAuth } from "../middleware/auth";
import { getDashboardSnapshot } from "../services/dashboard-service";
import { ok } from "../utils/http";

const userQuerySchema = z.object({
  userId: z.string().min(1).optional()
});

export const dashboardRouter = Router();

dashboardRouter.get("/subscriber", optionalAuth, async (req, res, next) => {
  const parsed = userQuerySchema.safeParse(req.query);

  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      errors: parsed.error.flatten()
    });
  }

  const userId = req.auth?.userId ?? parsed.data.userId;

  if (!userId) {
    return res.status(400).json({
      success: false,
      message: "A userId query parameter or authenticated session is required."
    });
  }

  try {
    return ok(res, await getDashboardSnapshot(userId));
  } catch (error) {
    return next(error);
  }
});