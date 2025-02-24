import { SuiEvent } from "@/src/adapters/sui-events/sui-events.types";
import { Pause } from "@/src/core/domain/events/sui-event.contracts";
import { mapUniqueProps, WithUnique } from "@/src/shared/mapper-helpers";

export type RawPause = { pos0: string; pos1: number };

export const mapPauseToDomain = ({
  pos0,
  pos1,
  ...event
}: SuiEvent<RawPause>): WithUnique<Pause> => ({
  typeName: pos0,
  value: pos1,
  ...mapUniqueProps(event),
});

export interface THandlePause {
  (event: Pause): void;
}
