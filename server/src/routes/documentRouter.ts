import { Router } from "express";
import { checkCookies } from "../middleware/checkCookies.ts";
import { createDocumentController } from "../controllers/document.controller.ts";

export const documentRouter = Router();

documentRouter.post("/", checkCookies, createDocumentController);