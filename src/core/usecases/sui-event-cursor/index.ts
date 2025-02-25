import { getEventTypeByName } from "@/src/adapters/sui-events/sui-events.utils";
import { SuiEventCursor } from "@/src/ports/in/sui-event-cursor";
import {
  IListenerStateRepository,
  SuiCursor,
} from "@/src/ports/out/cursor-repository";

import { BlizzardEvents } from "../../domain/events";

export const fetchLastCursor =
  (listenerRepository: IListenerStateRepository) =>
  async (name: BlizzardEvents) => {
    const type = getEventTypeByName(name);
    const lastCursor = await listenerRepository.getLastCursor(type);
    return lastCursor;
  };

export const saveCursor =
  (listenerRepository: IListenerStateRepository) => (cursor: SuiCursor) => {
    if (!cursor) return;

    listenerRepository.setLastCursor(cursor);
  };

// Export a factory function that returns an object with the cursor functions
export const createSuiEventCursor: SuiEventCursor = (listenerRepository) => ({
  fetchLastCursor: fetchLastCursor(listenerRepository),
  saveCursor: saveCursor(listenerRepository),
});
