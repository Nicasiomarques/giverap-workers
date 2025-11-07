import {
  IListenerStateRepository,
  SuiCursor,
} from "@/src/ports/out/cursor-repository";

import { StateModel } from "../models/state.model";

export const setLastCursor = async (cursor: SuiCursor): Promise<void> => {
  await StateModel.upsert(cursor);
};

export const getLastCursor = async (
  type: string,
): Promise<SuiCursor | null> => {
  const lastCursor = await StateModel.findOne({ where: { type } });

  if (!lastCursor) return null;

  return {
    type: lastCursor.getDataValue("type"),
    eventSeq: lastCursor.getDataValue("eventSeq"),
    txDigest: lastCursor.getDataValue("txDigest"),
  };
};

export const listenerStateRepository: IListenerStateRepository = {
  setLastCursor,
  getLastCursor,
};
