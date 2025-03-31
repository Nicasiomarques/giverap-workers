export type CacheRepository = {
  read: <T = unknown>(key: string) => Promise<T>;
  save: <T = unknown>(
    key: string,
    params: T,
    expiresIn?: number,
  ) => Promise<void>;
  destroy: (key: string) => Promise<void>;
};
