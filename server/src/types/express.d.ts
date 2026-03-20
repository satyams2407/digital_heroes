import { RequestAuth } from "./auth";

declare global {
  namespace Express {
    interface Request {
      auth?: RequestAuth;
    }
  }
}

export {};