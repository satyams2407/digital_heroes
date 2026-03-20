import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../middleware/auth";
import { getCurrentProfile, syncCurrentProfile } from "../services/auth-service";
import { ok } from "../utils/http";

const signupSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  charityId: z.string().min(1),
  charityContributionPercentage: z.number().min(10)
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

const syncProfileSchema = z.object({
  fullName: z.string().min(1),
  charityId: z.string().nullable(),
  charityContributionPercentage: z.number().min(10)
});

export const authRouter = Router();

authRouter.post("/signup", (req, res) => {
  const parsed = signupSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      errors: parsed.error.flatten()
    });
  }

  return ok(
    res,
    {
      nextStep: "create-checkout-session",
      subscriber: {
        email: parsed.data.email,
        charityId: parsed.data.charityId,
        charityContributionPercentage: parsed.data.charityContributionPercentage
      }
    },
    "Signup payload accepted. Frontend auth can now pair with auth/sync-profile to persist the profile into MongoDB-backed services."
  );
});

authRouter.post("/login", (req, res) => {
  const parsed = loginSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      errors: parsed.error.flatten()
    });
  }

  return ok(
    res,
    {
      redirectTo: "/dashboard",
      email: parsed.data.email
    },
    "Login contract validated."
  );
});

authRouter.get("/me", requireAuth, async (req, res, next) => {
  try {
    if (!req.auth) {
      return res.status(401).json({ success: false, message: "Authentication required." });
    }

    const profile = await getCurrentProfile(req.auth.userId);
    return ok(res, {
      auth: req.auth,
      profile
    });
  } catch (error) {
    return next(error);
  }
});

authRouter.post("/sync-profile", requireAuth, async (req, res, next) => {
  const parsed = syncProfileSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      errors: parsed.error.flatten()
    });
  }

  try {
    if (!req.auth) {
      return res.status(401).json({ success: false, message: "Authentication required." });
    }

    const profile = await syncCurrentProfile({
      auth: req.auth,
      fullName: parsed.data.fullName,
      charityId: parsed.data.charityId,
      charityContributionPercentage: parsed.data.charityContributionPercentage
    });

    return ok(res, profile, "Profile synced successfully.");
  } catch (error) {
    return next(error);
  }
});