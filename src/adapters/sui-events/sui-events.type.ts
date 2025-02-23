import type {
  EventId,
  SuiClient,
  SuiEvent as MystenSuiEvent,
  SuiEventFilter,
} from "@mysten/sui/client";

import { MemezEvents } from "@/src/core/domain/events";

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
      cursor?: EventId;
      name: MemezEvents;
      client: SuiClient;
      filter?: SuiEventFilter;
    },
  ): Promise<EventId>;
}

export { EventId, MemezEvents };
