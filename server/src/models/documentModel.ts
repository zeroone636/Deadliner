import { db } from "../config/db.ts";

export async function listDocuments(userId: number) {
  const result = await db.query(`SELECT * FROM documents WHERE user_id = $1`, [
    userId,
  ]);

  const { rows } = result;

  if (rows.length < 1) return { success: false, error: "not_found" };

  return { success: true, rows };
}

export async function createDocument(
  userId: number,
  title: string,
  description: string,
  categoryName: string,
  issueDate: Date,
  expiryDate: Date,
) {
  const result = await db.query(
    `INSERT INTO documents (user_id, title, description, category_name, issue_date, expiry_date)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING id, user_id, title, description, category_name, issue_date, expiry_date, created_at`,
    [userId, title, description, categoryName, issueDate, expiryDate],
  );

  return result.rows[0];
}

export async function deleteDocument(id: number, userId: number) {
  const exist = await db.query(
    `SELECT id, user_id FROM documents WHERE id = $1 AND user_id = $2`,
    [id, userId],
  );

  if (!exist.rows.length) {
    return { success: false, error: "not_found" };
  }

  await db.query(`DELETE FROM documents WHERE id = $1 AND user_id = $2`, [
    id,
    userId,
  ]);

  return { success: true };
}
