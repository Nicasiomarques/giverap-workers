import { getFullnodeUrl, SuiClient } from "@mysten/sui/client";

import { listenerStateRepository } from "@/src/adapters/db/sequelize/repositories/listener-state-repository";
import { createSuiEventCursor } from "@/src/core/usecases/sui-event-cursor";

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
