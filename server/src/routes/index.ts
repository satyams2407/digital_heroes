import { Router } from "express";
import { adminRouter } from "./admin.routes";
import { authRouter } from "./auth.routes";
import { charitiesRouter } from "./charities.routes";
import { dashboardRouter } from "./dashboard.routes";
import { drawsRouter } from "./draws.routes";
import { scoresRouter } from "./scores.routes";
import { subscriptionsRouter } from "./subscriptions.routes";

export const apiRouter = Router();

apiRouter.get("/health", (_req, res) => {
  res.status(200).json({
    success: true,
    service: "golf-charity-api"
  });
});

apiRouter.use("/auth", authRouter);
apiRouter.use("/charities", charitiesRouter);
apiRouter.use("/subscriptions", subscriptionsRouter);
apiRouter.use("/scores", scoresRouter);
apiRouter.use("/draws", drawsRouter);
apiRouter.use("/dashboard", dashboardRouter);
apiRouter.use("/admin", adminRouter);