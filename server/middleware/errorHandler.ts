import type { NextFunction, Request, Response } from "express";
import { RoadmapEngineError } from "../services/roadmapEngine.ts";

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof SyntaxError && "body" in err) {
    res.status(400).json({
      error: "Malformed JSON request body.",
      code: "INVALID_JSON",
    });
    return;
  }

  if (err instanceof RoadmapEngineError) {
    res.status(err.statusCode).json({
      error: err.message,
      code: err.code,
    });
    return;
  }

  const message =
    err instanceof Error && err.message
      ? err.message
      : "An unexpected server error occurred.";

  res.status(500).json({
    error: message,
    code: "INTERNAL_ERROR",
  });
}
