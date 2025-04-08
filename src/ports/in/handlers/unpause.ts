import { SuiEvent } from "@/src/adapters/sui-events/sui-events.types";
import { Unpause } from "@/src/core/domain/events/sui-event.contracts";
import { mapUniqueProps, WithUnique } from "@/src/shared/mapper-helpers";

export type RawUnpause = { pos0: string; pos1: string };

export const mapUnpauseToDomain = ({
  pos0,
  pos1,
  ...event
}: SuiEvent<RawUnpause>): WithUnique<Unpause> => ({
  typeName: pos0,
  value: pos1,
  ...mapUniqueProps(event),
});

export interface THandleUnpause {
  (event: Unpause): void;
}
