import { Router } from "express";
import { checkCookies } from "../middleware/checkCookies.ts";
import { createNotificationController, listNotificationsController } from "../controllers/notifications.controller.ts";

export const notificationRouter = Router();

notificationRouter.post("/", checkCookies, createNotificationController);
notificationRouter.get("/", checkCookies, listNotificationsController);