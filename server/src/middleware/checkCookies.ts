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

    const exist =
      typeof token === "string" && token ? await getSessionUser(token) : null;
    console.log(token);

    if (!exist) {
      res.status(401).json({
        success: false,
        message: "Отсутствует сессия",
        redirect: "register",
      });
    }

    next();
  } catch (error) {
    console.error(error);

    next(error);
  }
};
