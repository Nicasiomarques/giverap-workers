import { SuiEvent } from "@/src/adapters/sui-events/sui-events.types";
import { StakedWalAdded } from "@/src/core/domain/events/sui-event.contracts";
import {
  defaultMapper,
  getAndNormalizeTypeName,
  RawLST,
  WithUnique,
} from "@/src/shared/mapper-helpers";

export type RawStakedWalAdded = RawLST<StakedWalAdded>;

export const mapStakedWalAddedToDomain = (
  event: SuiEvent<RawStakedWalAdded>,
): WithUnique<StakedWalAdded> => ({
  ...defaultMapper(event),
  lst: getAndNormalizeTypeName(event.pos0.lst),
});

export interface THandleStakedWalAdded {
  (event: StakedWalAdded): void;
}
