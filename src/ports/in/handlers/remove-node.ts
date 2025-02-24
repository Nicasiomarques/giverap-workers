import { SuiEvent } from "@/src/adapters/sui-events/sui-events.types";
import { RemoveNode } from "@/src/core/domain/events/sui-event.contracts";
import { defaultMapper, Raw } from "@/src/shared/mapper-helpers";
export type RawRemoveNode = Raw<RemoveNode>;

export const mapRemoveNodeToDomain = (
  event: SuiEvent<RawRemoveNode>,
): RemoveNode => defaultMapper(event);

export interface THandleRemoveNode {
  (event: RemoveNode): void;
}
