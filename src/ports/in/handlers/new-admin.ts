import { SuiEvent } from "@/src/adapters/sui-events/sui-events.types";
import { NewAdmin } from "@/src/core/domain/events/sui-event.contracts";
import { mapUniqueProps, Raw, WithUnique } from "@/src/shared/mapper-helpers";

export type RawNewAdmin = Raw<{ pos0: string }>;

export const mapNewAdminToDomain = (
  event: SuiEvent<RawNewAdmin>,
): WithUnique<NewAdmin> => ({
  address: event.pos0.pos0,
  ...mapUniqueProps(event),
});

export interface THandleNewAdmin {
  (event: NewAdmin): void;
}
