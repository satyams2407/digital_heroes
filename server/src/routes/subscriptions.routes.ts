import { Router } from "express";
import { listSubscriptions } from "../services/subscriptions-service";
import { ok } from "../utils/http";

export const subscriptionsRouter = Router();

subscriptionsRouter.get("/", async (_req, res, next) => {
  try {
    return ok(res, await listSubscriptions());
  } catch (error) {
    return next(error);
  }
});

subscriptionsRouter.post("/checkout-session", (_req, res) => {
  return ok(
    res,
    {
      checkoutUrl: "https://checkout.stripe.com/mock-session"
    },
    "Replace with Stripe Checkout session creation."
  );
});

subscriptionsRouter.post("/webhook", (_req, res) => {
  return ok(res, null, "Replace with Stripe webhook signature verification.");
});