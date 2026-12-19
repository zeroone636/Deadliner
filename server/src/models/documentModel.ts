import { db } from "../config/db.ts";

export async function listDocuments(userId: number) {
  const result = await db.query(`SELECT * FROM documents WHERE user_id = $1`, [
    userId,
  ]);

  const { rows } = result;

  return { success: true, rows };
}

export async function createDocument(
  userId: number,
  title: string,
  description: string,
  category: string,
  issueDate: Date,
  expireDate: Date,
) {
  const result = await db.query(
    `INSERT INTO documents (user_id, title, description, category, issue_date, expire_date)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING id, user_id, title, description, category, issue_date, expire_date, created_at`,
    [userId, title, description, category, issueDate, expireDate],
  );

  return result.rows[0];
}

export async function editDocument(
  id: number,
  category: string | null,
  title: string | null,
  description: string | null,
  issue_date: string | null,
  expire_date: string | null,
) {
  const result = await db.query(
    `UPDATE documents SET category = COALESCE($1, category), title = COALESCE($2, title), description = COALESCE($3, description),
    issue_date = COALESCE($4, issue_date), expire_date = COALESCE($5, expire_date)
    WHERE id = $6
    RETURNING id, user_id, category, title, description, issue_date, expire_date`,
    [category, title, description, issue_date, expire_date, id],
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
