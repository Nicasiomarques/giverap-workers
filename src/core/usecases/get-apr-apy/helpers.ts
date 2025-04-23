import { GetLatestExchangeRatesByLst } from "@/src/ports/out/get-latest-exchange-rate";

import { SyncExchangeRate } from "../../domain/events/sui-event.contracts";

export namespace CalculateAprApy {
  export type Dependencies = {
    getLatestExchangeRates: GetLatestExchangeRatesByLst;
  };

  export type Args = { lst: string };

  export type Result = { apr: number; apy: number } | null;
}

const DAYS_PER_EPOCH = 14;
const DAYS_IN_YEAR = 365;

export function calculateAprApy(
  previous: SyncExchangeRate,
  current: SyncExchangeRate,
) {
  const walValPrevious = BigInt(previous.total_wal_value);
  const walValCurrent = BigInt(current.total_wal_value);
  const lstValuePrevious = BigInt(previous.lst_value);
  const lstValueCurrent = BigInt(current.lst_value);
  const deltaEpochs = current.wal_epoch - previous.wal_epoch;

  const valuePrevious = Number(lstValuePrevious) / Number(walValPrevious);
  const valueCurrent = Number(lstValueCurrent) / Number(walValCurrent);

  const gain = Number(valuePrevious - valueCurrent) / Number(valuePrevious);
  const daysElapsed = deltaEpochs * DAYS_PER_EPOCH;
  const apr = gain * (DAYS_IN_YEAR / daysElapsed);

  const compoundingPeriods = DAYS_IN_YEAR / daysElapsed;
  const apy = Math.pow(1 + apr / compoundingPeriods, compoundingPeriods) - 1;

  return {
    apr: apr * 100,
    apy,
  };
}
