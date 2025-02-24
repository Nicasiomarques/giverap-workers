import { SuiEvent } from "@/src/adapters/sui-events/sui-events.types";
import { Mint } from "@/src/core/domain/events/sui-event.contracts";
import { defaultMapper, Raw } from "@/src/shared/mapper-helpers";

export type RawMint = Raw<Mint>;

export const mapMintToDomain = (event: SuiEvent<RawMint>): Mint =>
  defaultMapper(event);

export interface THandleMint {
  (event: Mint): void;
}
