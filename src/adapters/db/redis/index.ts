
import RedisConnection from "./client";
import { CacheRepository } from "@/src/ports/out/cache-repository";

export const redisRepository: CacheRepository = {
  async save(key, params, expiresIn) {
    const client = await RedisConnection.getConnection();
    await client.set(key, JSON.stringify(params), {
      EX: expiresIn,
    });
  },
  async read(key) {
    const client = await RedisConnection.getConnection();
    const result = await client.get(key);
    if (result) {
      return JSON.parse(result);
    }
    return result;
  },
  async destroy(key) {
    const client = await RedisConnection.getConnection();
    await client.del(key);
  },
}
