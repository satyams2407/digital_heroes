import { Router } from "express";
import { listCharities } from "../services/charity-service";
import { ok } from "../utils/http";

export const charitiesRouter = Router();

charitiesRouter.get("/", async (_req, res, next) => {
  try {
    return ok(res, await listCharities());
  } catch (error) {
    return next(error);
  }
});