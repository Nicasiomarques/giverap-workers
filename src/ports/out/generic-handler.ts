export interface GenericHandlerPort<T = any> {
  handle: (payload: T) => Promise<void>;
}

