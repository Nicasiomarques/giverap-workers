import { SuiEvent } from "@/src/adapters/sui-events/sui-events.types";
import { MintAfterVotesFinished } from "@/src/core/domain/events/sui-event.contracts";
import {
  defaultMapper,
  getAndNormalizeTypeName,
  RawLST,
} from "@/src/shared/mapper-helpers";

export type RawMintAfterVotesFinished = RawLST<MintAfterVotesFinished>;

export const mapMintAfterVotesFinishedToDomain = (
  event: SuiEvent<RawMintAfterVotesFinished>,
): MintAfterVotesFinished => ({
  ...defaultMapper(event),
  lst: getAndNormalizeTypeName(event.pos0.lst),
});

export interface THandleMintAfterVotesFinished {
  (event: MintAfterVotesFinished): void;
}
