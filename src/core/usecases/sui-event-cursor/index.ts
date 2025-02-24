import { getEventTypeByName } from "@/src/adapters/sui-events/sui-events.utils";
import {
  IListenerStateRepository,
  SuiCursor,
} from "@/src/ports/out/cursor-repository";

import { BlizzardEvents } from "../../domain/events";

export const fetchLastCursor =
  (listenerRepository: IListenerStateRepository) =>
  async (name: BlizzardEvents) => {
    const type = getEventTypeByName(name);
    return await listenerRepository.getLastCursor(type);
  };

export const saveCursor =
  (listenerRepository: IListenerStateRepository) =>
  async (cursor: SuiCursor & { name: BlizzardEvents }) => {
    if (!cursor) return;

    await listenerRepository.setLastCursor({
      ...cursor,
      type: getEventTypeByName(cursor.name),
    });
  };

// Export a factory function that returns an object with the cursor functions
export const createSuiEventCursor = (
  listenerRepository: IListenerStateRepository,
) => ({
  fetchLastCursor: fetchLastCursor(listenerRepository),
  saveCursor: saveCursor(listenerRepository),
});
