import type { Response, Request, RequestHandler, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";
import { userServices } from "./user.service";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";

const registerUser: RequestHandler = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const data = req.body;
    const { user } = await userServices.registerUserIntoDB(data);
    sendResponse(res, {
      success: true,
      statusCode: StatusCodes.CREATED,
      message: "User registered successfully",
      data: user,
    });
  },
);

export const userController = {
  registerUser,
};
