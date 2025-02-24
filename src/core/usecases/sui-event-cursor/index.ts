import { getEventTypeByName } from "@/src/adapters/sui-events/sui-events.utils";
import { SuiEventCursor } from "@/src/ports/in/sui-event-cursor";
import {
  IListenerStateRepository,
  SuiCursor,
} from "@/src/ports/out/cursor-repository";

import { BlizzardEvents } from "../../domain/events";

export const fetchLastCursor =
  (listenerRepository: IListenerStateRepository) => (name: BlizzardEvents) => {
    const type = getEventTypeByName(name);
    return listenerRepository.getLastCursor(type);
  };

export const saveCursor =
  (listenerRepository: IListenerStateRepository) =>
  (cursor: Omit<SuiCursor, "type"> & { name: BlizzardEvents }) => {
    if (!cursor) return;

    listenerRepository.setLastCursor({
      ...cursor,
      type: getEventTypeByName(cursor.name),
    });
  };

// Export a factory function that returns an object with the cursor functions
export const createSuiEventCursor: SuiEventCursor = (listenerRepository) => ({
  fetchLastCursor: fetchLastCursor(listenerRepository),
  saveCursor: saveCursor(listenerRepository),
});
