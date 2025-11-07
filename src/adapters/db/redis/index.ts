import { CacheRepository } from "@/src/ports/out/cache-repository";

import RedisConnection from "./client";

export const redisRepository: CacheRepository = {
  async save(key: string, params: any, expiresIn: number) {
    const client = await RedisConnection.getConnection();
    await client.setEx(key, expiresIn, JSON.stringify(params));
  },

  async read<T = any>(key: string): Promise<T | null> {
    const client = await RedisConnection.getConnection();
    const data = await client.get(key);

    if (!data) return null;

    try {
      return JSON.parse(data) as T;
    } catch {
      return null;
    }
  },

  async destroy(key: string) {
    const client = await RedisConnection.getConnection();
    await client.del(key);
  },
};

