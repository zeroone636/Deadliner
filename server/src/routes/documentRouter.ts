import { Router } from "express";
import { checkCookies } from "../middleware/checkCookies.ts";
import {
  documentsListController,
  createDocumentController,
  deleteDocumentController,
} from "../controllers/document.controller.ts";

export const documentRouter = Router();

documentRouter.get("/", checkCookies, documentsListController);
documentRouter.post("/add", checkCookies, createDocumentController);
documentRouter.delete("/delete", checkCookies, deleteDocumentController);
