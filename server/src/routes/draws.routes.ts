import { Router } from "express";
import { z } from "zod";
import { listDraws, publish, simulate } from "../services/draw-service";
import { ok } from "../utils/http";

const drawModeSchema = z.object({
  mode: z.enum(["random", "algorithmic"])
});

export const drawsRouter = Router();

drawsRouter.get("/", async (_req, res, next) => {
  try {
    return ok(res, await listDraws());
  } catch (error) {
    return next(error);
  }
});

drawsRouter.post("/simulate", async (req, res, next) => {
  const parsed = drawModeSchema.safeParse(req.body ?? {});
  const mode = parsed.success ? parsed.data.mode : "algorithmic";

  try {
    return ok(res, await simulate(mode), "Simulation completed.");
  } catch (error) {
    return next(error);
  }
});

drawsRouter.post("/publish", async (req, res, next) => {
  const parsed = drawModeSchema.safeParse(req.body ?? {});

  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      errors: parsed.error.flatten()
    });
  }

  try {
    return ok(res, await publish(parsed.data.mode), "Draw published.");
  } catch (error) {
    return next(error);
  }
});