import { IListenerStateRepository, SuiCursor } from "../out/cursor-repository";

export interface SuiEventCursor {
  (argument: SuiEventCursor.Argument): SuiEventCursor.Response;
}

export namespace SuiEventCursor {
  export type Argument = IListenerStateRepository;
  export type Response = {
    fetchLastCursor: (type: string) => Promise<SuiCursor | null>;
    saveCursor: (cursor: SuiCursor) => void;
  };
}
