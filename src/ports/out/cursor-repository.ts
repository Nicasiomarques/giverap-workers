import { EventId } from "@mysten/sui/client";

export type SuiCursor = EventId & {
  type: string;
};

export interface IListenerStateRepository {
  setLastCursor(cursor: SuiCursor): void;
  getLastCursor(type: string): Promise<SuiCursor | null>;
}
