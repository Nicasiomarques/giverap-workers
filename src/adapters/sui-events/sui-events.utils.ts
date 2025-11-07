import { SuiEvent as MystenSuiEvent } from "@mysten/sui/client";

import {
  ContractEvents,
  SuiEvent,
  SuiNetwork,
  VALID_NETWORKS,
} from "./sui-events.types";

export const intoSuiEvent = <T>({
  parsedJson,
  ...metadata
}: MystenSuiEvent): SuiEvent<T> =>
  ({ metadata, ...(parsedJson as object) }) as SuiEvent<T>;

export const getEventTypeByName = (name: ContractEvents) =>
  `0x73cd76168d3cca0f502849ab026c7678cfe51f51dea5d64c87f844c71924fab0::transfer::${name}<0xce7ff77a83ea0cb6fd39bd8748e2ec89a3f41e8efdc3f4eb123e0ca37b184db2::buck::BUCK>`;

  export const isValidNetwork = (
  network: string | undefined,
): network is SuiNetwork => VALID_NETWORKS.includes(network as SuiNetwork);
// postgresql://