import { type Request, type Response, type NextFunction } from "express";
import { getSessionUser } from "../services/session.service.ts";

export const checkCookies = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    res.set("Cache-Control", "no-store");

    const token = req.cookies.session;

    if (typeof token !== "string" || !token) {
      res.status(401).json({
        success: false,
        message: "Отсутствует сессия или неверный тип данных",
      });
    }

    const user = await getSessionUser(token);
    if (!user) {
      res.status(401).json({
        success: false,
        message: "Отсутствует сессия",
        redirect: "register",
      });
    }

    res.locals.user = user;
    next();
  } catch (error) {
    console.error(error);

    next(error);
  }
};
