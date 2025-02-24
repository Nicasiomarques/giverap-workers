import { SuiEvent } from "@/src/adapters/sui-events/sui-events.types";
import { Transmute } from "@/src/core/domain/events/sui-event.contracts";
import { defaultMapper, Raw } from "@/src/shared/mapper-helpers";

export type RawTransmute = Raw<Transmute>;

export const mapTransmuteToDomain = (
  event: SuiEvent<RawTransmute>,
): Transmute => defaultMapper(event);

export interface THandleTransmute {
  (event: Transmute): void;
}
