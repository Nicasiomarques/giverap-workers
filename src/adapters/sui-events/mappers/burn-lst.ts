import { SuiEvent } from "@/src/adapters/sui-events/sui-events.types";
import { BurnLst } from "@/src/core/domain/events/sui-event.contracts";
import {
  defaultMapper,
  getAndNormalizeTypeName,
  RawLST,
} from "@/src/shared/mapper-helpers";

export type RawBurnLst = RawLST<BurnLst>;

export const mapBurnLstToDomain = (event: SuiEvent<RawBurnLst>): BurnLst => ({
  ...defaultMapper(event),
  lst: getAndNormalizeTypeName(event.pos0.lst),
});

export interface THandleBurnLst {
  (event: BurnLst): void;
}
