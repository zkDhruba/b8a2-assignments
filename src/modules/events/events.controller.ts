import type { NextFunction, Request, Response } from "express";
import { eventsService } from "./events.service";
import sendResponse from "../../utils/sendResponse";
import type { IRequestedUser } from "../../interfaces";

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
    const search = req.query.search as string | undefined;
    const result = await eventsService.getAllEventsFromDB(search as string);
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

    const result = await eventsService.getSingleEventFromDB(id as string);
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

const updateEvent = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;

    const result = await eventsService.updateEventOnDB(
      req.body,
      req.user,
      id as string,
    );
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Event updated successfully",
      data: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
};

const deleteEvent = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const result = await eventsService.deleteEventFromDB(
      id as string,
      req.user as IRequestedUser,
    );
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Event deleted successfully",
      data: null,
    });
  } catch (error) {
    next(error);
  }
};

export const eventsController = {
  createEvent,
  getAllEvents,
  getSingleEventById,
  updateEvent,
  deleteEvent,
};
