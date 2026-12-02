import type { NextFunction, Request, Response } from "express";
import { bookingsService } from "./bookings.service";
import sendResponse from "../../utils/sendResponse";

const createBooking = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await bookingsService.insertBookingIntoDB(
      req.body,
      req.user,
    );
    sendResponse(res, {
      statusCode: 201,
      success: false,
      message: "Tickets booked successfully",
      data: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
};

export const bookingsController = {
  createBooking,
};
