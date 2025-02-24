import { SuiEvent } from "@/src/adapters/sui-events/sui-events.types";
import { BurnTuskrStakeNFT } from "@/src/core/domain/events/sui-event.contracts";
import { defaultMapper, Raw } from "@/src/shared/mapper-helpers";

export type RawBurnTuskrStakeNFT = Raw<BurnTuskrStakeNFT>;

export const mapBurnTuskrStakeNFTToDomain = (
  event: SuiEvent<RawBurnTuskrStakeNFT>,
): BurnTuskrStakeNFT => defaultMapper(event);

export interface THandleBurnTuskrStakeNFT {
  (event: BurnTuskrStakeNFT): void;
}
