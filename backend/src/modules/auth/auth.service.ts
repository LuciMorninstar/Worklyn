import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from "../../utils/jwt";
import { tokenRepository } from "./token.repository";
import type { LogInInput, SignUpInput } from "./auth.schema";
import { userRepository } from "./user.repository";
import { AppError } from "../../utils/AppError";
import bcrypt from "bcryptjs";
import { verify } from "node:crypto";

const createSession = async (userId: string) => {
  const accessToken = generateAccessToken(userId);
  const refreshToken = generateRefreshToken(userId);
  //also save the refresh token to the redis so,
  await tokenRepository.save(userId, refreshToken);

  return { accessToken, refreshToken };
};

// create multiple functions inside the authService
export const authService = {
  async signUp({ name, email, password, confirmPassword }: SignUpInput) {
    if (!name || !email || !password || !confirmPassword) {
      throw new AppError("All fields are required", 400);
    }
    if (await userRepository.findByEmail(email)) {
      throw new AppError("Email Already Exists!", 409);
    }
    if (password !== confirmPassword) {
      throw new AppError("Passwords do not match", 400);
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await userRepository.create({
      name,
      email,
      password: hashedPassword,
    });

    const session = await createSession(user.id);

    return { user, ...session };
  },

  async login({ email, password }: LogInInput) {
    const existingEmail = await userRepository.findByEmail(email);

    if (
      !existingEmail ||
      !(await bcrypt.compare(password, existingEmail.password))
    ) {
      throw new AppError("Invalid email or password", 401);
    }

    // const { password: _, ...user } = existingEmail;
    // // here ...user means besies the password in the data object all the others things such as name,email shall be put into user object and we are returning that user object and also passing the user.id to createSession
    // return { user, ...(await createSession(user.id)) };
    // --------------or do this----------
    const user = {
      id: existingEmail?.id,
      name: existingEmail?.name,
      role: existingEmail?.role,
    };

    const session = await createSession(user?.id);
    return {
      user,
      accessToken: session.accessToken,
      refreshToken: session.refreshToken,
    };
  },

  async refresh(token?: string) {
    if (!token) throw new AppError("No refresh Token", 401);
    const { userId } = verifyRefreshToken(token);

    if ((await tokenRepository.get(userId))! == token) {
      throw new AppError("Invalid refresh token", 401);
    }

    return generateAccessToken(userId);
  },

  async logout(token?: string) {
    if (!token) return;
    let userId: string;

    try {
      userId = verifyRefreshToken(token).userId;
    } catch {
      return;
    }
    await tokenRepository.remove(userId);
  },
};
