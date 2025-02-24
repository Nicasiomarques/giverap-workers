import { SuiEvent } from "@/src/adapters/sui-events/sui-events.types";
import { NewFee } from "@/src/core/domain/events/sui-event.contracts";
import { defaultMapper, Raw } from "@/src/shared/mapper-helpers";
export type RawNewFee = Raw<NewFee>;

export const mapNewFeeToDomain = (event: SuiEvent<RawNewFee>): NewFee =>
  defaultMapper(event);

export interface THandleNewFee {
  (event: NewFee): void;
}
