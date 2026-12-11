import type { Request, Response } from 'express';
import { addNotification, getNotifications } from '../services/notifications.service.ts';

export const createNotificationController = async (req: Request, res: Response) => {
    const { document_id, title, message = "", scheduled_for } = req.body ?? {};

    if (!Number.isInteger(document_id) || document_id <= 0 || document_id > 2147483647 || typeof title !== "string" || typeof message !== "string" || typeof scheduled_for !== "string") {
        return res.status(400).json({
            success: false,
            message: "Некорректный формат данных",
         });
    }

    const clearTitle = title.trim();
    const clearMessage = message.trim();

    if (
    !clearTitle ||
    clearTitle.length > 255 ||
    clearMessage.length > 255
  ) {
    return res.status(400).json({
      success: false,
      message: "Укажите название",
    });
  }

    const dateFormat =
        /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?(?:Z|[+-]\d{2}:\d{2})$/;

    const scheduledFor = new Date(scheduled_for);

    if (
        !dateFormat.test(scheduled_for) ||
        !Number.isFinite(scheduledFor.getTime()) ||
        scheduledFor.getTime() <= Date.now()
    ) {
        return res.status(400).json({
        success: false,
        message: "Укажите будущую дату со временем и часовым поясом",
        });
    }

    try {
        const notification = await addNotification(
        res.locals.user.id,
        document_id,
        clearTitle,
        clearMessage,
        scheduledFor,
        );

        if (!notification) {
        return res.status(404).json({
            success: false,
            message: "Документ не найден",
        });
        }

        return res.status(201).json({
        success: true,
        message: "Напоминание создано",
        notification,
        });
    } catch (error) {
        console.error(error);

        return res.status(500).json({
        success: false,
        message: "Не удалось создать напоминание",
        });
    }
};

export const listNotificationsController = async (req: Request, res: Response) => {
    try {
        const notifications = await getNotifications(res.locals.user.id);

        return res.status(200).json({
        success: true,
        notifications,
        });
    } catch (error) {
        console.error(error);

        return res.status(500).json({
        success: false,
        message: "Не удалось получить напоминания",
        });
    }
};