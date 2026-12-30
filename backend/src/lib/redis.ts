import { Redis } from "ioredis";
import { env } from "../config/env";

export const redis = new Redis(env.REDIS_URL);
redis.on("error", (err) => console.error(`Redis error : ${err}`));
redis.on("ready", () => console.log("Redis ready"));

redis
  .ping()
  .then((res) => console.log("Ping:", res))
  .catch((err) => console.error("Ping failed:", err.message));
