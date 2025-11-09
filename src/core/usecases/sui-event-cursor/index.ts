import { SuiEventCursor } from "@/src/ports/in/sui-event-cursor";
import {
  IListenerStateRepository,
  SuiCursor,
} from "@/src/ports/out/cursor-repository";

export const fetchLastCursor =
  (listenerRepository: IListenerStateRepository) =>
  (type: string): Promise<SuiCursor | null> =>
    listenerRepository.getLastCursor(type);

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
