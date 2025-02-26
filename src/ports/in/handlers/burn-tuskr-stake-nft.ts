import { SuiEvent } from "@/src/adapters/sui-events/sui-events.types";
import { BurnBlizzardStakeNFT } from "@/src/core/domain/events/sui-event.contracts";
import {
  defaultMapper,
  getAndNormalizeTypeName,
  RawLST,
} from "@/src/shared/mapper-helpers";

export type RawBurnBlizzardStakeNFT = RawLST<BurnBlizzardStakeNFT>;

export const mapBurnBlizzardStakeNFTToDomain = (
  event: SuiEvent<RawBurnBlizzardStakeNFT>,
): BurnBlizzardStakeNFT => ({
  ...defaultMapper(event),
  lst: getAndNormalizeTypeName(event.pos0.lst),
});

export interface THandleBurnBlizzardStakeNFT {
  (event: BurnBlizzardStakeNFT): void;
}
