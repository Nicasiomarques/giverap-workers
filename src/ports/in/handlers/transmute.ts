import { SuiEvent } from "@/src/adapters/sui-events/sui-events.types";
import { Transmute } from "@/src/core/domain/events/sui-event.contracts";
import {
  defaultMapper,
  getAndNormalizeTypeName,
  Raw,
  Typename,
} from "@/src/shared/mapper-helpers";

export type RawTransmute = Raw<
  Omit<Transmute, "to_lst" | "from_lst"> & {
    from_lst: Typename;
    to_lst: Typename;
  }
>;

export const mapTransmuteToDomain = (
  event: SuiEvent<RawTransmute>,
): Transmute => ({
  ...defaultMapper(event),
  from_lst: getAndNormalizeTypeName(event.pos0.from_lst),
  to_lst: getAndNormalizeTypeName(event.pos0.to_lst),
});

export interface THandleTransmute {
  (event: Transmute): void;
}
