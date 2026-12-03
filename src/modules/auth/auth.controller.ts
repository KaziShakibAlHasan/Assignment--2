import type { Request, Response } from "express";
import { pool } from "../../config/db";
import { authService } from "./auth.service";
import sendResponse from "../../utils/sendResponse";

const singnUp = async (req: Request, res: Response) => {
  try {
    const result = await authService.userSignUpDB(req.body);
    sendResponse(res,{
      statusCode: 201,
      success: true,
      message: "User registered successfully",
      data: result.rows[0],
    })
  } catch (error: any) {
    console.error("SIGNUP ERROR:", error);
     sendResponse(res,{
      statusCode: 400,
      success: false,
      message: error?.message,
  
    })
  }
};
const logIn = async (req: Request, res: Response) => {
  try {
    const result = await authService.userLoginDB(req.body);
    sendResponse(res,{
      statusCode: 200,
      success: true,
      message: "Login successful",
      data:result
    })
  } catch (error: any) {
    sendResponse(res,{
      statusCode: 400,
      success: false,
      message: error.message,
  
    })}
};
export const authController = {
  singnUp,
  logIn
};
