import type { NextFunction, Request, Response } from "express";
import { bookingsService } from "./bookings.service";
import sendResponse from "../../utils/sendResponse";
import type { IRequestedUser } from "../../interfaces";

const createBooking = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await bookingsService.insertBookingIntoDB(
      req.body,
      req.user as IRequestedUser,
    );
    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "Tickets booked successfully",
      data: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
};

const getAllBookings = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const token = await req.headers.authorization;

    if (!token) {
      sendResponse(res, {
        statusCode: 401,
        success: false,
        message: "Missing/Invalid token",
      });
    }
    const result = await bookingsService.getAllBookingsFromDB(
      req.user as IRequestedUser,
    );

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Bookings retrieved successfully",
      data: result.rows,
    });
  } catch (error) {
    next(error);
  }
};

const cancelBooking = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;

    const result = await bookingsService.makeStatusCancelOnDB(
      id as string,
      req.user as IRequestedUser,
    );
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Booking cancelled successfully",
      data: result.rows[0],
    });
  } catch (error) {
    console.log(error);

    next(error);
  }
};

export const bookingsController = {
  createBooking,
  getAllBookings,
  cancelBooking,
};
