export type SuiCursor = {
  type: string;
  eventSeq: string;
  txDigest: string;
};

export interface IListenerStateRepository {
  setLastCursor(cursor: SuiCursor): void;
  getLastCursor(type: string): Promise<SuiCursor | null>;
}
