import { SuiEvent } from "@/src/adapters/sui-events/sui-events.types";
import { SyncExchangeRate } from "@/src/core/domain/events/sui-event.contracts";
import { defaultMapper, Raw } from "@/src/shared/mapper-helpers";
export type RawSyncExchangeRate = Raw<SyncExchangeRate>;

export const mapSyncExchangeRateToDomain = (
  event: SuiEvent<RawSyncExchangeRate>,
): SyncExchangeRate => defaultMapper(event);

export interface THandleSyncExchangeRate {
  (event: SyncExchangeRate): void;
}
