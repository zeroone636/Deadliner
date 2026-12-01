import express, { type Request, type Response, type Router } from "express";
import { checkExists } from "../middleware/checkExist.ts";
import { checkCookies } from "../middleware/checkCookies.ts";
import {
  loginController,
  registerController,
  meController,
  logoutController,
} from "../controllers/user.controller.ts";
export const userRouter: Router = express.Router();

userRouter.get("/me", checkCookies, meController);
userRouter.post("/register", registerController);
userRouter.post("/login", checkExists, loginController);
userRouter.post("/logout", logoutController);
