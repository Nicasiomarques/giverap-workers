import { SuiEvent } from "@/src/adapters/sui-events/sui-events.types";
import { AddNode } from "@/src/core/domain/events/sui-event.contracts";
import {
  defaultMapper,
  getAndNormalizeTypeName,
  RawLST,
} from "@/src/shared/mapper-helpers";

export type RawAddNode = RawLST<AddNode>;

export const mapAddNodeToDomain = (event: SuiEvent<RawAddNode>): AddNode => ({
  ...defaultMapper(event),
  lst: getAndNormalizeTypeName(event.pos0.lst),
});
export interface THandleAddNode {
  (event: AddNode): void;
}
