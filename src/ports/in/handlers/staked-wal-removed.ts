import { SuiEvent } from "@/src/adapters/sui-events/sui-events.types";
import { StakedWalRemoved } from "@/src/core/domain/events/sui-event.contracts";
import { defaultMapper, Raw } from "@/src/shared/mapper-helpers";
export type RawStakedWalRemoved = Raw<StakedWalRemoved>;

export const mapStakedWalRemovedToDomain = (
  event: SuiEvent<RawStakedWalRemoved>,
): StakedWalRemoved => defaultMapper(event);

export interface THandleStakedWalRemoved {
  (event: StakedWalRemoved): void;
}
