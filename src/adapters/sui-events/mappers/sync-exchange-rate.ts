import { SuiEvent } from "@/src/adapters/sui-events/sui-events.types";
import { SyncExchangeRate } from "@/src/core/domain/events/sui-event.contracts";
import {
  defaultMapper,
  getAndNormalizeTypeName,
  RawLST,
} from "@/src/shared/mapper-helpers";

export type RawSyncExchangeRate = RawLST<SyncExchangeRate>;

export const mapSyncExchangeRateToDomain = (
  event: SuiEvent<RawSyncExchangeRate>,
): SyncExchangeRate => ({
  ...defaultMapper(event),
  lst: getAndNormalizeTypeName(event.pos0.lst),
});

export interface THandleSyncExchangeRate {
  (event: SyncExchangeRate): void;
}
