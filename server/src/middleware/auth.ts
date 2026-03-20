import { NextFunction, Request, Response } from "express";
import { resolveRequestAuth } from "../services/auth-service";

async function hydrateAuth(req: Request) {
  const header = req.headers.authorization;
  const accessToken = header?.startsWith("Bearer ") ? header.slice(7) : null;
  const demoUserId = req.headers["x-demo-user-id"];
  const demoRole = req.headers["x-demo-role"];

  const resolved = await resolveRequestAuth({
    accessToken,
    demoUserId: typeof demoUserId === "string" ? demoUserId : null,
    demoRole: typeof demoRole === "string" ? demoRole : null
  });

  req.auth = resolved ?? undefined;
}

export async function optionalAuth(
  req: Request,
  _res: Response,
  next: NextFunction
) {
  try {
    await hydrateAuth(req);
    return next();
  } catch {
    req.auth = undefined;
    return next();
  }
}

export async function requireAuth(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    await hydrateAuth(req);
    if (!req.auth) {
      return res.status(401).json({
        success: false,
        message: "Authentication required."
      });
    }
    return next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: error instanceof Error ? error.message : "Invalid auth token."
    });
  }
}