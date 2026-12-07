import type { Request, Response } from "express";
import {
  createDocument,
  deleteDocument,
  listDocuments,
} from "../models/documentModel.ts";

const categories = new Set([
  "warranty",
  "insurance",
  "contracts",
  "cards",
  "other",
]);

export const documentsListController = async (req: Request, res: Response) => {
  const documents = await listDocuments(res.locals.user?.id);

  if (documents?.error) {
    return res
      .status(404)
      .json({ success: false, message: "Не найдено не одной записи" });
  }

  return res.json({
    success: true,
    message: "Записи найдены",
    rows: documents.rows,
  });
};

export const createDocumentController = async (req: Request, res: Response) => {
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
      document,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Не удалось создать документ",
    });
  }
};

export const deleteDocumentController = async (req: Request, res: Response) => {
  try {
    const { id } = req.body;

    if (!id || typeof id !== "number") {
      return res.status(400).json({
        success: false,
        message: "Неверный тип данных",
      });
    }

    const result = await deleteDocument(id, res.locals.user.id);

    if (result.success === false) {
      switch (result.error) {
        case "not_found":
          return res.status(404).json({
            success: false,
            message: "Не удалось найти запись",
          });
      }
    }

    return res.json({
      success: true,
      message: "Запись удалена",
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Не удалось создать документ",
    });
  }
};
