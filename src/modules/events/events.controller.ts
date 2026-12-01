import type { NextFunction, Request, Response } from "express";
import { eventsService } from "./events.service";
import sendResponse from "../../utils/sendResponse";

const createEvent = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await eventsService.createEventsIntoDB(req.body);
    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "Event created successfully",
      data: result,
    });
  } catch (error) {
    console.log(error);
    sendResponse(res, {
      statusCode: 404,
      success: false,
      message: "some error",
      errors: error,
    });

    // next(error);
  }
};

export const eventsController = {
  createEvent,
};
