import { Response } from "express";

export function ok<T>(res: Response, data: T, message?: string) {
  return res.status(200).json({
    success: true,
    message,
    data
  });
}