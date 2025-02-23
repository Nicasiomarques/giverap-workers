import { SuiEvent as MystenSuiEvent } from "@mysten/sui/client";

import {
  MemezEvents,
  SuiEvent,
  SuiNetwork,
  VALID_NETWORKS,
} from "./sui-events.type";

export const intoSuiEvent = <T>({
  parsedJson,
  ...metadata
}: MystenSuiEvent): SuiEvent<T> =>
  ({ metadata, ...(parsedJson as object) }) as SuiEvent<T>;

export const getEventTypeByName = (name: MemezEvents) =>
  `${process.env.EVENT_PACKAGE_ID}::memez_events_wrapper::Event<${process.env.EVENT_PACKAGE_ID}::memez_events::${name}>`;

export const isValidNetwork = (
  network: string | undefined,
): network is SuiNetwork => VALID_NETWORKS.includes(network as SuiNetwork);
