import * as Models from "@/src/adapters/db/sequelize/models";
import { createEventHandler } from "@/src/adapters/factories/event-handler-factory";
import * as Mappers from "@/src/ports/in/handlers";
import { mapUnpauseToDomain } from "@/src/ports/in/handlers/unpause";
import { defaultEventWrapper as defaultMapper } from "@/src/shared/mapper-helpers";

export const eventHandlers = {
  StartSuperAdminTransfer: createEventHandler(
    Models.StartSuperAdminTransferModel,
    defaultMapper,
  ),
  FinishSuperAdminTransfer: createEventHandler(
    Models.FinishSuperAdminTransferModel,
    defaultMapper,
  ),
  NewAdmin: createEventHandler(
    Models.NewAdminModel,
    Mappers.mapNewAdminToDomain,
  ),
  RevokeAdmin: createEventHandler(Models.RevokeAdminModel, defaultMapper),
  NewLST: createEventHandler(Models.NewLSTModel, Mappers.mapNewLSTToDomain),
  Mint: createEventHandler(Models.MintModel, defaultMapper),
  MintAfterVotesFinished: createEventHandler(
    Models.MintAfterVotesFinishedModel,
    defaultMapper,
  ),
  BurnTuskrStakeNFT: createEventHandler(
    Models.BurnTuskrStakeNFTModel,
    defaultMapper,
  ),
  BurnLst: createEventHandler(Models.BurnLstModel, defaultMapper),
  Transmute: createEventHandler(Models.TransmuteModel, defaultMapper),
  Pause: createEventHandler(Models.PauseModel, Mappers.mapPauseToDomain),
  Unpause: createEventHandler(Models.UnpauseModel, mapUnpauseToDomain),
  NewFee: createEventHandler(Models.NewFeeModel, Mappers.mapNewFeeToDomain),
  AddNode: createEventHandler(Models.AddNodeModel, Mappers.mapAddNodeToDomain),
  RemoveNode: createEventHandler(Models.RemoveNodeModel, defaultMapper),
  SyncExchangeRate: createEventHandler(
    Models.SyncExchangeRateModel,
    defaultMapper,
  ),
  StakedWalAdded: createEventHandler(Models.StakedWalAddedModel, defaultMapper),
  StakedWalRemoved: createEventHandler(
    Models.StakedWalRemovedModel,
    defaultMapper,
  ),
};

export type EventType = keyof typeof eventHandlers;
