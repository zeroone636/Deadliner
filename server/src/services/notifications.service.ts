import { createNotification, listNotifications } from '../models/notificationsModel.ts';

export async function addNotification(
    userId: number,
    documentId: number,
    title: string,
    message: string,
    scheduledFor: Date,
) {
    return createNotification(userId, documentId, title, message, scheduledFor);
}

export async function getNotifications(userId: number) {
    return listNotifications(userId);
}