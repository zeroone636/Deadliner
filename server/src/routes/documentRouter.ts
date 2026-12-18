import { Router } from "express";
import { checkCookies } from "../middleware/checkCookies.ts";
import {
  documentsListController,
  createDocumentController,
  deleteDocumentController,
  editDocumentController,
} from "../controllers/document.controller.ts";

export const documentRouter = Router();

documentRouter.get("/", checkCookies, documentsListController);
documentRouter.post("/", checkCookies, createDocumentController);
documentRouter.post(
  "/change-document/:id",
  checkCookies,
  editDocumentController,
);
documentRouter.delete("/:id", checkCookies, deleteDocumentController);
