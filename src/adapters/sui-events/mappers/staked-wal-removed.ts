import { SuiEvent } from "@/src/adapters/sui-events/sui-events.types";
import { StakedWalRemoved } from "@/src/core/domain/events/sui-event.contracts";
import {
  defaultMapper,
  getAndNormalizeTypeName,
  RawLST,
  WithUnique,
} from "@/src/shared/mapper-helpers";

export type RawStakedWalRemoved = RawLST<StakedWalRemoved>;

export const mapStakedWalRemovedToDomain = (
  event: SuiEvent<RawStakedWalRemoved>,
): WithUnique<StakedWalRemoved> => ({
  ...defaultMapper(event),
  lst: getAndNormalizeTypeName(event.pos0.lst),
});

export interface THandleStakedWalRemoved {
  (event: StakedWalRemoved): void;
}
