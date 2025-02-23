import { SuiEvent } from "@/src/adapters/sui-events/sui-events.type";
import { BurnLst } from "@/src/core/domain/events/sui-event.contracts";
import { defaultMapper, Raw } from "@/src/shared/mapper-helpers";

export type RawBurnLst = Raw<BurnLst>;

export const mapBurnLstToDomain = (event: SuiEvent<RawBurnLst>): BurnLst =>
  defaultMapper(event);

export interface THandleBurnLst {
  (event: BurnLst): void;
}
