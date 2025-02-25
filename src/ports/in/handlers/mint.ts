import { SuiEvent } from "@/src/adapters/sui-events/sui-events.types";
import { Mint } from "@/src/core/domain/events/sui-event.contracts";
import {
  defaultMapper,
  getAndNormalizeTypeName,
  RawLST,
} from "@/src/shared/mapper-helpers";

export type RawMint = RawLST<Mint>;

export const mapMintToDomain = (event: SuiEvent<RawMint>): Mint => ({
  ...defaultMapper(event),
  lst: getAndNormalizeTypeName(event.pos0.lst),
});

export interface THandleMint {
  (event: Mint): void;
}
