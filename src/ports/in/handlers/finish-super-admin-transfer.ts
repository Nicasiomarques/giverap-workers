import { SuiEvent } from "@/src/adapters/sui-events/sui-events.types";
import { FinishSuperAdminTransfer } from "@/src/core/domain/events/sui-event.contracts";
import {
  mapUniqueProps,
  Raw,
  unwrapType,
  WithUnique,
} from "@/src/shared/mapper-helpers";

export type RawFinishSuperAdminTransfer = Raw<{ address: Raw<string> }>;

export const mapFinishSuperAdminTransferToDomain = (
  event: SuiEvent<RawFinishSuperAdminTransfer>,
): WithUnique<FinishSuperAdminTransfer> => ({
  address: unwrapType(event.pos0.address),
  ...mapUniqueProps(event),
});

export interface THandleFinishSuperAdminTransfer {
  (event: FinishSuperAdminTransfer): void;
}
