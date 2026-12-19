import type { Request, Response } from "express";
import {
  changeDocument,
  createDocuments,
  deleteDocuments,
  getDocumentsList,
} from "../services/document.service.ts";
import { isString } from "../utils/isString.ts";

const categories = new Set([
  "warranty",
  "insurance",
  "contracts",
  "cards",
  "other",
]);

export const documentsListController = async (req: Request, res: Response) => {
  const documents = await getDocumentsList(res.locals.user?.id);

  if (!documents) {
    return res
      .status(404)
      .json({ success: false, message: "Не найдено не одной записи" });
  }

  return res.json({
    success: true,
    message: "Записи найдены",
    rows: documents,
  });
};

export const createDocumentController = async (req: Request, res: Response) => {
  // DELETE issue_date, expire_date when it will be accept from frontend
  if (!isString(req.body, ["title", "category", "issue_date", "expire_date"])) {
    return res.status(400).json({
      success: false,
      message: "Некорректный формат данных",
    });
  }

  const {
    title,
    category,
    description = "", // avoid null, when we omit this field in Postman
    issue_date,
    expire_date,
  } = req.body ?? {};

  if (typeof description !== "string") {
    return res.status(400).json({
      success: false,
      message: "Некорректный формат данных",
    });
  }

  const clearTitle = title.trim();
  const clearDescription = description.trim();

  if (!clearTitle) {
    return res.status(400).json({
      success: false,
      message: "Введите название документа",
    });
  }

  if (!categories.has(category)) {
    return res.status(400).json({
      success: false,
      message: "Укажите допустимую категорию документа",
    });
  }

  if (
    !Number.isFinite(Date.parse(issue_date)) ||
    !Number.isFinite(Date.parse(expire_date))
  ) {
    return res.status(400).json({
      success: false,
      message: "Укажите корректные даты выдачи и окончания действия документа",
    });
  }

  try {
    const issue = new Date(issue_date);
    const expire = new Date(expire_date);

    if (issue > expire) {
      return res.status(400).json({
        success: false,
        message: "Некорректная дата окончания срока",
      });
    }

    const document = await createDocuments(
      res.locals.user.id,
      clearTitle,
      clearDescription,
      category,
      issue,
      expire,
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

export const editDocumentController = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const {
      category = null,
      title = null,
      description = null,
      issue_date = null,
      expire_date = null,
    } = req.body;

    const clearCategory =
      typeof category === "string" ? category.trim() || null : null;
    const clearTitle = typeof title === "string" ? title.trim() || null : null;
    const clearDescription =
      typeof description === "string" ? description.trim() || null : null;

    if (typeof category === "string" && !categories.has(category)) {
      return res.status(400).json({
        success: false,
        message: "Укажите допустимую категорию документа",
      });
    }

    if (
      (issue_date !== null && !Number.isFinite(Date.parse(issue_date))) ||
      (expire_date !== null && !Number.isFinite(Date.parse(expire_date)))
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Укажите корректные даты выдачи и окончания действия документа",
      });
    }

    const edit = await changeDocument(
      id,
      clearCategory,
      clearTitle,
      clearDescription,
      issue_date,
      expire_date,
    );

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Неверный тип данных",
      });
    }

    return res.json({
      success: true,
      message: "Документ успешно изменен",
      edit,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Не удалось изменить документ",
    });
  }
};

export const deleteDocumentController = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Неверный тип данных",
      });
    }

    const result = await deleteDocuments(id, res.locals.user.id);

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
      message: "Не удалось удалить документ",
    });
  }
};
