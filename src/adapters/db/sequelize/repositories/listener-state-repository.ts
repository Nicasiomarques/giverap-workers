import { serverLogger } from "@/src/adapters/logging";
import {
  IListenerStateRepository,
  SuiCursor,
} from "@/src/ports/out/cursor-repository";

import { StateModel } from "../models/state.model";

export const setLastCursor = (cursor: SuiCursor) => {
  console.warn("[setLastCursor]: ", cursor);
  StateModel.upsert(cursor).catch((error) => {
    if (error.name === "SequelizeUniqueConstraintError") {
      serverLogger.warn(
        "[ListenerStateRepository]: Ignored duplicated record:",
        error.message,
      );
      return;
    }
    throw error;
  });
};

export const getLastCursor = async (
  type: string,
): Promise<SuiCursor | null> => {
  const lastCursor = await StateModel.findOne({ where: { type } });
  if (!lastCursor) return null;
  return {
    eventSeq: lastCursor.dataValues.eventSeq,
    txDigest: lastCursor.dataValues.txDigest,
    type: lastCursor.dataValues.type,
  };
};

export const listenerStateRepository: IListenerStateRepository = {
  setLastCursor,
  getLastCursor,
};
