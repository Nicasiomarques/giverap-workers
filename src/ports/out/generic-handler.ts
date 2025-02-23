export type GenericHandlerPort<P = any> = {
  handle(payload: P): Promise<void>;
};
