import { type Response, type Request, type RequestHandler,  } from "express";
import { StatusCodes } from "http-status-codes";
import { userServices } from "./user.service";

const registerUser: RequestHandler = async (req: Request, res: Response) => {
  try {
    const data = req.body;
    const { user } = await userServices.registerUserIntoDB(data);
    res.status(StatusCodes.CREATED).json({
      success: true,
      successCode: StatusCodes.CREATED,
      message: "User registered successfully",
      data: { user },
    });
  } catch (error) {
    console.log(error);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: true,
      StatusCode: StatusCodes.INTERNAL_SERVER_ERROR,
      message: "Failed to register user",
      error: (error as Error).message,
    });
  }
};

export const userController = {
  registerUser,
};
