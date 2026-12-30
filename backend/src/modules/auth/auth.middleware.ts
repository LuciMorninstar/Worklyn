import { Request, Response, NextFunction, RequestHandler } from "express";
import { Role, UserStatus } from "../../generated/prisma/enums";
import { AppError } from "../../utils/AppError";
import { verifyAccessToken } from "../../utils/jwt";
import { userRepository } from "./user.repository";

// Each middleware function in express takes the type of RequestHandler since it handles the incoming requests.
export const protectRoute: RequestHandler = async (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  const token = req.cookies.accessToken;
  if (!token) {
    throw new AppError("Not Authenticated", 401);
  }
  const { userId } = verifyAccessToken(token);
  const user = await userRepository.findById(userId);

  if (!user) {
    throw new AppError("Not Authenticated", 401);
  }
  req.user = user;
  next();
};

export const requireRole =
  (...roles: Role[]): RequestHandler =>
  (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      throw new AppError("Forbidden", 403);
    }
    next();
  };

//   requireRole
// uses higher order function
// -spread the roles coming from the enum Role from schema
