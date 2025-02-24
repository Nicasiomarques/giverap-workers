import { BlizzardEvents } from "@/src/core/domain/events";

import { IListenerStateRepository, SuiCursor } from "../out/cursor-repository";

export interface SuiEventCursor {
  (argument: SuiEventCursor.Argument): SuiEventCursor.Response;
}

export namespace SuiEventCursor {
  export type Argument = IListenerStateRepository;
  export type Response = {
    fetchLastCursor: (name: BlizzardEvents) => Promise<SuiCursor>;
    saveCursor: (
      cursor: Omit<SuiCursor, "type"> & { name: BlizzardEvents },
    ) => void;
  };
}
