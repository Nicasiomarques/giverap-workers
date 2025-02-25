import { SuiEvent } from "@/src/adapters/sui-events/sui-events.types";
import { BurnTuskrStakeNFT } from "@/src/core/domain/events/sui-event.contracts";
import {
  defaultMapper,
  getAndNormalizeTypeName,
  RawLST,
} from "@/src/shared/mapper-helpers";

export type RawBurnTuskrStakeNFT = RawLST<BurnTuskrStakeNFT>;

export const mapBurnTuskrStakeNFTToDomain = (
  event: SuiEvent<RawBurnTuskrStakeNFT>,
): BurnTuskrStakeNFT => ({
  ...defaultMapper(event),
  lst: getAndNormalizeTypeName(event.pos0.lst),
});

export interface THandleBurnTuskrStakeNFT {
  (event: BurnTuskrStakeNFT): void;
}
