import type { NextFunction, Request, RequestHandler, Response } from "express";
import { StatusCodes } from "http-status-codes";

const catchAsync = (fn: RequestHandler) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      await fn(req, res, next);
    } catch (err) {
      console.log(err);
      res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
        success: true,
        StatusCode: StatusCodes.INTERNAL_SERVER_ERROR,
        message: "Failed to register user",
        error: (err as Error).message,
      });
    }
  };
};

export default catchAsync;
