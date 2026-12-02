import type { NextFunction, Request, Response } from "express";
import { eventsService } from "./events.service";
import sendResponse from "../../utils/sendResponse";

const createEvent = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await eventsService.createEventsIntoDB(req);
    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "Event created successfully",
      data: result,
    });
  } catch (error) {
    console.log(error);

    next(error);
  }
};

const getAllEvents = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await eventsService.getAllEventsFromDB();
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Events retrieved successfully",
      data: result.rows,
    });
  } catch (error) {
    next(error);
  }
};

const getSingleEventById = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    console.log(typeof id);

    const reid = Number(id);
    console.log(typeof reid);

    const result = await eventsService.getSingleEventFromDB(reid);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Event retrieved successfully",
      data: result.rows[0],
    });
  } catch (error) {
    console.log(error);

    next(error);
  }
};

export const eventsController = {
  createEvent,
  getAllEvents,
  getSingleEventById,
};
