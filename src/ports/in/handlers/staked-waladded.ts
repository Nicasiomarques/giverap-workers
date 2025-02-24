import { SuiEvent } from "@/src/adapters/sui-events/sui-events.types";
import { StakedWalAdded } from "@/src/core/domain/events/sui-event.contracts";
import { defaultMapper, Raw } from "@/src/shared/mapper-helpers";
export type RawStakedWalAdded = Raw<StakedWalAdded>;

export const mapStakedWalAddedToDomain = (
  event: SuiEvent<RawStakedWalAdded>,
): StakedWalAdded => defaultMapper(event);

export interface THandleStakedWalAdded {
  (event: StakedWalAdded): void;
}
