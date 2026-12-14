import express, { type Express, type Request, type Response } from "express";
import cookieParser from "cookie-parser";
import { userRouter } from "./routes/userRouter.ts";
import { documentRouter } from "./routes/documentRouter.ts";
import { notificationRouter } from "./routes/notificationRouter.ts";
import cors from "cors";

const app: Express = express();
const PORT = process.env.PORT || 8000;

app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use("/api/users", userRouter);
app.use("/api/documents", documentRouter);
app.use("/api/notifications", notificationRouter);
app.listen(PORT, () => {
  console.log(`Start server on: http://localhost:${PORT}`);
});
