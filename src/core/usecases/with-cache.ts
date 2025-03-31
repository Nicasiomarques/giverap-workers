import { CacheRepository } from "@/src/ports/out/cache-repository";

type AsyncFunction<T> = (...args: any[]) => Promise<T>;

export type WithCache = <T = unknown>(
  key: string,
  fetchFunction: AsyncFunction<T>,
  cacheTime: number,
  ...args: any[]
) => Promise<T>;

type BuildWithCache = (
  cacheRepo: Pick<CacheRepository, "read" | "save">,
) => WithCache;

export const withCache: BuildWithCache =
  (cacheRepo) =>
  async <T>(
    key: string,
    fetchFunction: AsyncFunction<T>,
    cacheTime: number,
    ...args: any[]
  ): Promise<T> => {
    const cachedData = await cacheRepo.read<T>(key);

    if (cachedData !== null && cachedData !== undefined) {
      return cachedData;
    }

    const result = await fetchFunction(...args);

    await cacheRepo.save(key, result, cacheTime);

    return result;
  };
