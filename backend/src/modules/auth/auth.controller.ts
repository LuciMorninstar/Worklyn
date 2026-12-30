import { Request, Response } from "express";
import { authService } from "./auth.service";
import { logInSchema, signUpSchema } from "./auth.schema";
import { clearCookies, setCookies } from "../../utils/cookies";

export const authController = {
  async signUp(req: Request, res: Response) {
    const { user, accessToken, refreshToken } = await authService.signUp(
      signUpSchema.parse(req.body),
    );
    setCookies(res, accessToken, refreshToken);
    res.status(201).json({ success: true, user });
  },

  async login(req: Request, res: Response) {
    const { user, accessToken, refreshToken } = await authService.login(
      logInSchema.parse(req.body),
    );
    setCookies(res, accessToken, refreshToken);
    res.status(201).json({ sucess: true, user });
  },

  async refresh(req: Request, res: Response) {
    const token = req.cookies.refreshToken;
    const accessToken = await authService.refresh(token);
    setCookies(res, accessToken, token);
    res.json({ success: true });
  },

  async logout(req: Request, res: Response) {
    clearCookies(res);
    await authService.logout(req.cookies.refreshToken);
    res.json({ sucess: true });
  },

  me(req: Request, res: Response) {
    res.json({ success: true, user: req.user });
  },
};
