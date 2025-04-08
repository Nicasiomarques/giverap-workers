import { SuiEvent as MystenSuiEvent } from "@mysten/sui/client";

import {
  BlizzardEvents,
  SuiEvent,
  SuiNetwork,
  VALID_NETWORKS,
} from "./sui-events.types";

export const intoSuiEvent = <T>({
  parsedJson,
  ...metadata
}: MystenSuiEvent): SuiEvent<T> =>
  ({ metadata, ...(parsedJson as object) }) as SuiEvent<T>;

export const getEventTypeByName = (name: BlizzardEvents) =>
  `${process.env.EVENT_PACKAGE_ID}::${process.env.EVENT_WRAPPER_MODULE}::${process.env.EVENT_WRAPPER_STRUCT}<${process.env.EVENT_PACKAGE_ID}::${process.env.EVENT_MODULE}::${name}>`;

export const isValidNetwork = (
  network: string | undefined,
): network is SuiNetwork => VALID_NETWORKS.includes(network as SuiNetwork);
