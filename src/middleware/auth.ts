import type { NextFunction, Request, Response } from "express";
import sendResponse from "../utils/sendResponse";
import jwt, { type JwtPayload } from "jsonwebtoken";
import config from "../config";
import { pool } from "../config/db";
import type { Role } from "../types";

const auth = (...roles: Role[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const authHeader = req.headers.authorization;

      const token = authHeader?.startsWith("Bearer ")
        ? authHeader.split(" ")[1]
        : authHeader;

      if (!token) {
        sendResponse(res, {
          statusCode: 401,
          success: false,
          message: "Missing/Invalid token",
        });
      }

      const decode = jwt.verify(
        token as string,
        config.jwt_secret,
      ) as JwtPayload;

      const user = await pool.query(
        `
        SELECT * FROM users WHERE id=$1
        `,
        [decode.id],
      );

      if (user.rowCount === 0) {
        sendResponse(res, {
          statusCode: 404,
          success: false,
          message: "User not found!",
        });
      }

      if (roles.length && !roles.includes(user.rows[0].role)) {
        sendResponse(res, {
          statusCode: 403,
          success: false,
          message: "Caller is not an organizer",
        });
      }

      req.user = decode;

      next();
    } catch (error) {
      console.log(error);
      next(error);
    }
  };
};

export default auth;
