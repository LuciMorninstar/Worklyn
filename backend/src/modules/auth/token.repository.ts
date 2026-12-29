import { redis } from "../../lib/redis";

// for redis we are performing refereshToken related (saving,get,remove)
const key = (userId: string) => `refreshToken:${userId}`;

export const tokenRepository = {
  save: (userId: string, token: string) =>
    redis.set(key(userId), token, "EX", 7 * 24 * 60 * 60),
  get: (userId: string) => redis.get(key(userId)),
  remove: (userId: string) => redis.del(key(userId)),
};
