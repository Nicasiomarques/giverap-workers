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

const paymentConfig = {
  testnet: {
    ProxyPayment: '0x60aa32b9d459d43146666dcadf1045ce01833e8df9ba4150a0b919fe455d732f',
    coins: {
      SUI: '0x2::sui::SUI',
      USDC: '0xa1ec7fc00a6f40db9693ad1415d0c193ad3906494428cf252621037bd7117e29::usdc::USDC',
    },
  },
  mainnet: {
    ProxyPayment: '0x73cd76168d3cca0f502849ab026c7678cfe51f51dea5d64c87f844c71924fab0',
    coins: {
      SUI: '0x2::sui::SUI',
      USDC: '0xdba34672e30cb065b1f93e3ab55318768fd6fef66c15942c9f7cb846e2f900e7::usdc::USDC',
    },
  },
};

const makeTypeEvent = (network: SuiNetwork, coinType: string) => {
  return `${paymentConfig[network].ProxyPayment}::transfer::TransferCoinEvent<${coinType}>`;
};

export const targetPaymentEvents = 
  Object.values(paymentConfig[process.env.SUI_NETWORK as SuiNetwork].coins).map(coinType => makeTypeEvent(process.env.SUI_NETWORK as SuiNetwork, coinType))

export const getEventTypesByName = (name: ContractEvents): string[] => {
  switch (name) {
    case ContractEvents.TransferCoin:
      return targetPaymentEvents;
    default:
      return [];
  }
};

export const isValidNetwork = (
  network: string | undefined,
): network is SuiNetwork => VALID_NETWORKS.includes(network as SuiNetwork);
