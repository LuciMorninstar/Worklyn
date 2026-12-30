import express from "express";
import { Express, Request, Response } from "express";
import cors from "cors";
import { errorMiddleware } from "./middlewares/error.middleware";
import { env } from "./config/env";
import cookieParser from "cookie-parser";
import authRoutes from "./modules/auth/auth.routes";

export const app: Express = express();

app.use(
  cors({
    origin: env.CLIENT_URL,
    credentials: true,
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.get("/health", (req: Request, res: Response<{ status: string }>) => {
  res.json({ status: "ok" });
});

app.use("/api/v1/auth", authRoutes);

app.use(errorMiddleware);
