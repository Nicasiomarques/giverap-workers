export interface SuiCursor {
  type: string;
  eventSeq: string;
  txDigest: string;
}

export interface IListenerStateRepository {
  setLastCursor: (cursor: SuiCursor) => Promise<void>;
  getLastCursor: (type: string) => Promise<SuiCursor | null>;
}

