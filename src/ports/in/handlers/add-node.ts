import { SuiEvent } from "@/src/adapters/sui-events/sui-events.types";
import { AddNode } from "@/src/core/domain/events/sui-event.contracts";
import { defaultMapper, Raw } from "@/src/shared/mapper-helpers";
export type RawAddNode = Raw<AddNode>;

export const mapAddNodeToDomain = (event: SuiEvent<RawAddNode>): AddNode =>
  defaultMapper(event);

export interface THandleAddNode {
  (event: AddNode): void;
}
