import { SuiEvent } from "@/src/adapters/sui-events/sui-events.types";
import { NewLST } from "@/src/core/domain/events/sui-event.contracts";
import {
  defaultMapper,
  getAndNormalizeTypeName,
  RawLST,
} from "@/src/shared/mapper-helpers";

export type RawNewLST = RawLST<NewLST>;

export const mapNewLSTToDomain = (event: SuiEvent<RawNewLST>): NewLST => ({
  ...defaultMapper(event),
  lst: getAndNormalizeTypeName(event.pos0.lst),
});

export interface THandleNewLST {
  (event: NewLST): void;
}
