import type {
  EventId,
  SuiClient,
  SuiEvent as MystenSuiEvent,
  SuiEventFilter,
} from "@mysten/sui/client";

import { BlizzardEvents } from "@/src/core/domain/events";

export type SuiEvent<T = unknown> = T & {
  metadata: MystenSuiEvent;
};

export type SuiNetwork = "testnet" | "mainnet";
export const VALID_NETWORKS: readonly SuiNetwork[] = [
  "testnet",
  "mainnet",
] as const;

export type SuiEventHandler<T> = (event: T) => Promise<void>;

export type Unsubscribe = () => void;

export interface GetEvents {
  (
    callback: (events: Array<MystenSuiEvent>) => Promise<void>,
    options: {
      limit?: number;
      client: SuiClient;
      name: BlizzardEvents;
      cursor: EventId | null;
      filter?: SuiEventFilter;
    },
  ): Promise<EventId | null>;
}

export { BlizzardEvents, EventId };
