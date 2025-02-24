import { SuiEvent } from "@/src/adapters/sui-events/sui-events.types";
import { MintAfterVotesFinished } from "@/src/core/domain/events/sui-event.contracts";
import { defaultMapper, Raw } from "@/src/shared/mapper-helpers";

export type RawMintAfterVotesFinished = Raw<MintAfterVotesFinished>;

export const mapMintAfterVotesFinishedToDomain = (
  event: SuiEvent<RawMintAfterVotesFinished>,
): MintAfterVotesFinished => defaultMapper(event);

export interface THandleMintAfterVotesFinished {
  (event: MintAfterVotesFinished): void;
}
