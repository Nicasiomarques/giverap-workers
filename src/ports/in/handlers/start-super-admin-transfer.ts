import { SuiEvent } from "@/src/adapters/sui-events/sui-events.type";
import { StartSuperAdminTransfer } from "@/src/core/domain/events/sui-event.contracts";
import { defaultMapper, Raw } from "@/src/shared/mapper-helpers";

export type RawStartSuperAdminTransfer = Raw<StartSuperAdminTransfer>;

export const mapStartSuperAdminTransferToDomain = (
  event: SuiEvent<RawStartSuperAdminTransfer>,
): StartSuperAdminTransfer => defaultMapper(event);

export interface THandleStartSuperAdminTransfer {
  (event: StartSuperAdminTransfer): void;
}
