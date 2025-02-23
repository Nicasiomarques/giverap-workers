import { serverLogger } from "@/src/adapters/logging";
import {
  IListenerStateRepository,
  SuiCursor,
} from "@/src/ports/out/cursor-repository";

import { StateModel } from "../models/state.model";

export const setLastCursor = async (cursor: SuiCursor): Promise<void> => {
  await StateModel.upsert(cursor).catch((error) => {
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
  const state = await StateModel.findOne({ where: { type } });
  return !state ? null : state;
};

export const listenerStateRepository: IListenerStateRepository = {
  setLastCursor,
  getLastCursor,
};
