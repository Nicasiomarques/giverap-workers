export interface CacheRepository {
  save: (key: string, params: any, expiresIn: number) => Promise<void>;
  read: <T = any>(key: string) => Promise<T | null>;
  destroy: (key: string) => Promise<void>;
}

