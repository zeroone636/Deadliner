import { Router } from "express";
import { checkCookies } from "../middleware/checkCookies.ts";
import { createNotificationController, listNotificationsController, deleteNotificationController } from "../controllers/notifications.controller.ts";

export const notificationRouter = Router();

notificationRouter.post("/", checkCookies, createNotificationController);
notificationRouter.get("/", checkCookies, listNotificationsController);
notificationRouter.delete("/:id", checkCookies, deleteNotificationController);