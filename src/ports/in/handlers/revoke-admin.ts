import { SuiEvent } from "@/src/adapters/sui-events/sui-events.types";
import { RevokeAdmin } from "@/src/core/domain/events/sui-event.contracts";
import { mapUniqueProps, Raw, WithUnique } from "@/src/shared/mapper-helpers";

export type RawRevokeAdmin = Raw<{ pos0: string }>;

export const mapRevokeAdminToDomain = (
  event: SuiEvent<RawRevokeAdmin>,
): WithUnique<RevokeAdmin> => ({
  address: event.pos0.pos0,
  ...mapUniqueProps(event),
});

export interface THandleRevokeAdmin {
  (event: RevokeAdmin): void;
}
