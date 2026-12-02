import type { Request, Response } from "express";
import { createDocument } from "../models/documentModel.ts";

const categories = new Set([
  "warranty",
  "insurance",
  "contracts",
  "cards",
  "other",
]);

export const createDocumentController = async (
  req: Request,
  res: Response,
) => {
  const { title, category_name, issue_date, expiry_date } = req.body ?? {};

  if (typeof title !== "string" || !title.trim()) {
    return res.status(400).json({
      success: false,
      message: "Введите название документа",
    });
  }

  if (!categories.has(category_name)) {
    return res.status(400).json({
      success: false,
      message: "Укажите допустимую категорию документа",
    });
  }

  if (
  typeof issue_date !== "string" ||
  typeof expiry_date !== "string" ||
  !Number.isFinite(Date.parse(issue_date)) ||
  !Number.isFinite(Date.parse(expiry_date))
) {
  return res.status(400).json({
    success: false,
    message: "Укажите корректные даты выдачи и окончания действия документа",
  });
}

  try {
    const document = await createDocument(
      res.locals.user.id,
      title.trim(),
      category_name,
      new Date(issue_date),
      new Date(expiry_date),
    );

    return res.status(201).json({
        success: true,
        message: "Документ успешно создан",
        document 
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Не удалось создать документ",
    });
  }
};