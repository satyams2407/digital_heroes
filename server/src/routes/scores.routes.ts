import { Router } from "express";
import { z } from "zod";
import { createScore, listScores } from "../services/score-service";
import { ok } from "../utils/http";

const createScoreSchema = z.object({
  userId: z.string().min(1),
  scoreValue: z.number().int().min(1).max(45),
  playedAt: z.string().min(1)
});

export const scoresRouter = Router();

scoresRouter.get("/", async (_req, res, next) => {
  try {
    return ok(res, await listScores());
  } catch (error) {
    return next(error);
  }
});

scoresRouter.post("/", async (req, res, next) => {
  const parsed = createScoreSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      errors: parsed.error.flatten()
    });
  }

  try {
    const latestScores = await createScore(parsed.data);
    return ok(res, latestScores, "Score saved with rolling 5-score retention.");
  } catch (error) {
    return next(error);
  }
});