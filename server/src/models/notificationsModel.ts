import { db } from '../config/db.ts';

export async function createNotification(userId: number, documentId: number, title: string, message: string, scheduledFor: Date) {
    const result = await db.query(
        `INSERT INTO notifications (
        user_id,
        document_id,
        title,
        message,
        scheduled_for,
        is_read,
        sent_at,
        created_at
    )
    SELECT $1, d.id, $3, $4, $5, false, NULL, NOW()
    FROM documents AS d
    WHERE d.id = $2 AND d.user_id = $1
    RETURNING *`,
    [userId, documentId, title, message, scheduledFor],
    );

    return result.rows[0];
}

export async function deleteNotification(id: number, userId: number) {
  const exist = await db.query(
    `SELECT id, user_id FROM notifications WHERE id = $1 AND user_id = $2`,
    [id, userId],
  );

  if (!exist.rows.length) {
    return { success: false, error: "not_found" };
  }

  await db.query(`DELETE FROM notifications WHERE id = $1 AND user_id = $2`, [
    id,
    userId,
  ]);

  return { success: true };
}

export async function listNotifications(userId: number) {
    const result = await db.query(
        `SELECT *
        FROM notifications
        WHERE user_id = $1
            AND is_read = false
            AND sent_at IS NULL
        ORDER BY scheduled_for ASC, id ASC`,
        [userId],
    );

    return result.rows;
}