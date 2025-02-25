import { SuiEvent } from "@/src/adapters/sui-events/sui-events.types";
import { NewAdmin } from "@/src/core/domain/events/sui-event.contracts";
import {
  mapUniqueProps,
  Raw,
  unwrapType,
  WithUnique,
} from "@/src/shared/mapper-helpers";

export type RawNewAdmin = Raw<{ address: Raw<string> }>;

export const mapNewAdminToDomain = (
  event: SuiEvent<RawNewAdmin>,
): WithUnique<NewAdmin> => ({
  address: unwrapType(event.pos0.address),
  ...mapUniqueProps(event),
});

export interface THandleNewAdmin {
  (event: NewAdmin): void;
}
