import { SuiEvent } from "@/src/adapters/sui-events/sui-events.types";
import { NewLST } from "@/src/core/domain/events/sui-event.contracts";
import { defaultMapper, Raw } from "@/src/shared/mapper-helpers";

export type RawNewLST = Raw<NewLST>;

export const mapNewLSTToDomain = (event: SuiEvent<RawNewLST>): NewLST =>
  defaultMapper(event);

export interface THandleNewLST {
  (event: NewLST): void;
}
