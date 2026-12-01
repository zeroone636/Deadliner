import { db } from "../config/db.ts";

export async function createDocument(
  userId: number,
  title: string,
  categoryName: string,
  issueDate: Date,
  expiryDate: Date,
) {
  const result = await db.query(
    `INSERT INTO documents (user_id, title, category_name, issue_date, expiry_date)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, user_id, title, category_name, issue_date, expiry_date, created_at`,
    [userId, title, categoryName, issueDate, expiryDate],
  );

  return result.rows[0];
}