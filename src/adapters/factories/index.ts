import { getFullnodeUrl, SuiClient } from "@mysten/sui/client";

import { listenerStateRepository } from "@/src/adapters/db/sequelize/repositories/listener-state-repository";
import { calculateAprApyUseCase } from "@/src/core/usecases/get-apr-apy";
import { getEventsBySenderUseCase } from "@/src/core/usecases/get-events";
import { createSuiEventCursor } from "@/src/core/usecases/sui-event-cursor";

import { getConnection } from "../db/sequelize";
import { getEventsBySenderRepository } from "../db/sequelize/repositories/event.repository";
import { getLatestExchangeRates } from "../db/sequelize/repositories/get-latest-exchange-rate";
import { getAprApyController } from "../http/express/get-apr-apy";
import { getEventsBySenderController } from "../http/express/get-events";
import { createSuiEventListener } from "../sui-events/listenner";
import { createSuiEventWorker } from "../sui-events/sui-event-worker";
import { VALID_NETWORKS } from "../sui-events/sui-events.types";
import { isValidNetwork } from "../sui-events/sui-events.utils";

export * from "./event-handler-factory";
export * from "./handlers";

export const makeSuiEventCursor = () =>
  createSuiEventCursor(listenerStateRepository);

export const makeSuiEventListener = () =>
  createSuiEventListener(makeSuiEventCursor());

export const makeSuiInitWorker = () =>
  createSuiEventWorker(makeSuiEventListener());

export const makeCalculateAprApyUseCase = () =>
  calculateAprApyUseCase({ getLatestExchangeRates });

export const makeGetAprApyController = () =>
  getAprApyController(makeCalculateAprApyUseCase());

const makeGetEventsBySenderRepository = () =>
  getEventsBySenderRepository(getConnection());

const makeGetEventsBySenderUseCase = () =>
  getEventsBySenderUseCase({
    getEventsBySender: makeGetEventsBySenderRepository(),
  });

export const makeGetEventsBySenderController = () =>
  getEventsBySenderController(makeGetEventsBySenderUseCase());

export const makeSuiClient = () => {
  const network = process.env.SUI_NETWORK;

  if (!isValidNetwork(network)) {
    throw new Error(
      `SUI_NETWORK should be one of: ${VALID_NETWORKS.join(", ")}`,
    );
  }

  return new SuiClient({
    url: process.env.SUI_RPC_URL || getFullnodeUrl(network),
  });
};
