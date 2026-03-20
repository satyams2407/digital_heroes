import { Router } from "express";
import { getAdminOverview } from "../services/admin-service";
import { ok } from "../utils/http";

export const adminRouter = Router();

adminRouter.get("/overview", async (_req, res, next) => {
  try {
    return ok(res, await getAdminOverview());
  } catch (error) {
    return next(error);
  }
});