import { SuiEvent } from "@/src/adapters/sui-events/sui-events.types";
import { RemoveNode } from "@/src/core/domain/events/sui-event.contracts";
import {
  defaultMapper,
  getAndNormalizeTypeName,
  RawLST,
} from "@/src/shared/mapper-helpers";

export type RawRemoveNode = RawLST<RemoveNode>;

export const mapRemoveNodeToDomain = (
  event: SuiEvent<RawRemoveNode>,
): RemoveNode => ({
  ...defaultMapper(event),
  lst: getAndNormalizeTypeName(event.pos0.lst),
});

export interface THandleRemoveNode {
  (event: RemoveNode): void;
}
