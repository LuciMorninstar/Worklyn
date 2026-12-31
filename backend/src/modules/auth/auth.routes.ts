import express from "express";
import { authController } from "./auth.controller";
import { protectRoute } from "./auth.middleware";

const router = express.Router();

router.post("/signup", authController.signUp);
router.post("/login", authController.login);
router.post("/refresh-token", authController.refresh);
router.post("/logout", authController.logout);
router.get("/me", protectRoute, authController.me);

export default router;
