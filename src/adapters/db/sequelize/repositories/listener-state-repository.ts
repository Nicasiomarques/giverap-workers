import { serverLogger } from "@/src/adapters/logging";
import {
  IListenerStateRepository,
  SuiCursor,
} from "@/src/ports/out/cursor-repository";

import { StateModel } from "../models/state.model";

export const setLastCursor = (cursor: SuiCursor) =>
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

export const getLastCursor = (type: string): Promise<SuiCursor | null> =>
  StateModel.findOne({ where: { type } });

export const listenerStateRepository: IListenerStateRepository = {
  setLastCursor,
  getLastCursor,
};
