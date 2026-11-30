import type { Request, Response } from "express";
import { authService } from "./auth.service";

const signUp = async (req: Request, res: Response) => {
  try {
    const result = await authService.userSignUpIntoDB(req.body);
    res.status(201).json({
      success: true,
      message: "Sign in successfull!",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
      error: error,
    });
  }
};

export const authController = { signUp };
