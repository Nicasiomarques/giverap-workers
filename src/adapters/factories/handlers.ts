import * as Models from "@/src/adapters/db/sequelize/models";
import { createEventHandler } from "@/src/adapters/factories/event-handler-factory";
import * as Mappers from "@/src/ports/in/handlers";
import { mapUnpauseToDomain } from "@/src/ports/in/handlers/unpause";

export const eventHandlers = {
  StartSuperAdminTransfer: createEventHandler(
    Models.StartSuperAdminTransferModel,
    Mappers.mapStartSuperAdminTransferToDomain,
  ),
  FinishSuperAdminTransfer: createEventHandler(
    Models.FinishSuperAdminTransferModel,
    Mappers.mapFinishSuperAdminTransferToDomain,
  ),
  NewAdmin: createEventHandler(
    Models.NewAdminModel,
    Mappers.mapNewAdminToDomain,
  ),
  RevokeAdmin: createEventHandler(
    Models.RevokeAdminModel,
    Mappers.mapRevokeAdminToDomain,
  ),
  NewLST: createEventHandler(Models.NewLSTModel, Mappers.mapNewLSTToDomain),
  Mint: createEventHandler(Models.MintModel, Mappers.mapMintToDomain),
  MintAfterVotesFinished: createEventHandler(
    Models.MintAfterVotesFinishedModel,
    Mappers.mapMintAfterVotesFinishedToDomain,
  ),
  BurnBlizzardStakeNFT: createEventHandler(
    Models.BurnBlizzardStakeNFTModel,
    Mappers.mapBurnBlizzardStakeNFTToDomain,
  ),
  BurnLst: createEventHandler(Models.BurnLstModel, Mappers.mapBurnLstToDomain),
  Transmute: createEventHandler(
    Models.TransmuteModel,
    Mappers.mapTransmuteToDomain,
  ),
  Pause: createEventHandler(Models.PauseModel, Mappers.mapPauseToDomain),
  Unpause: createEventHandler(Models.UnpauseModel, mapUnpauseToDomain),
  NewFee: createEventHandler(Models.NewFeeModel, Mappers.mapNewFeeToDomain),
  AddNode: createEventHandler(Models.AddNodeModel, Mappers.mapAddNodeToDomain),
  RemoveNode: createEventHandler(
    Models.RemoveNodeModel,
    Mappers.mapRemoveNodeToDomain,
  ),
  SyncExchangeRate: createEventHandler(
    Models.SyncExchangeRateModel,
    Mappers.mapSyncExchangeRateToDomain,
  ),
  StakedWalAdded: createEventHandler(
    Models.StakedWalAddedModel,
    Mappers.mapStakedWalAddedToDomain,
  ),
  StakedWalRemoved: createEventHandler(
    Models.StakedWalRemovedModel,
    Mappers.mapStakedWalRemovedToDomain,
  ),
};

export type EventType = keyof typeof eventHandlers;
