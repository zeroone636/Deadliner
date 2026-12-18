import { createNotification, deleteNotification, listNotifications } from '../models/notificationsModel.ts';

export async function addNotification(
    userId: number,
    documentId: number,
    title: string,
    message: string,
    scheduledFor: Date,
) {
    return createNotification(userId, documentId, title, message, scheduledFor);
}

export const removeNotification = async (id: number, userId: number) => {
    const data = deleteNotification(id, userId);

    return data;
}

export async function getNotifications(userId: number) {
    return listNotifications(userId);
}