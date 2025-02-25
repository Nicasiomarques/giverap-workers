import { SuiEvent } from "@/src/adapters/sui-events/sui-events.types";
import { NewFee } from "@/src/core/domain/events/sui-event.contracts";
import {
  defaultMapper,
  getAndNormalizeTypeName,
  RawLST,
} from "@/src/shared/mapper-helpers";

export type RawNewFee = RawLST<NewFee>;

export const mapNewFeeToDomain = (event: SuiEvent<RawNewFee>): NewFee => ({
  ...defaultMapper(event),
  lst: getAndNormalizeTypeName(event.pos0.lst),
});
export interface THandleNewFee {
  (event: NewFee): void;
}
