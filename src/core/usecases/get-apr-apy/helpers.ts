import { GetLatestExchangeRatesByLst } from "@/src/ports/out/get-latest-exchange-rate";

import { SyncExchangeRate } from "../../domain/events/sui-event.contracts";

export namespace CalculateAprApy {
  export type Dependencies = {
    getLatestExchangeRates: GetLatestExchangeRatesByLst;
  };

  export type Args = { lst: string };

  export type Result = { apr: number; apy: number } | null;
}

export function calculateAPRAndAPY(
  events: SyncExchangeRate[],
): CalculateAprApy.Result {
  if (events.length < 2)
    throw new Error("At least two events are required to calculate returns");

  const firstEvent = events[events.length - 1];
  const lastEvent = events[0];

  const firstWalValue = BigInt(firstEvent.total_wal_value);
  const firstLstValue = BigInt(firstEvent.lst_value);
  const lastWalValue = BigInt(lastEvent.total_wal_value);
  const lastLstValue = BigInt(lastEvent.lst_value);

  // High precision factor for BigInt divisions
  const PRECISION = BigInt(10000000000);

  const firstExchangeRate = (firstWalValue * PRECISION) / firstLstValue;
  const lastExchangeRate = (lastWalValue * PRECISION) / lastLstValue;

  const growthRatePrecision =
    (lastExchangeRate * PRECISION) / firstExchangeRate - PRECISION;

  // Each epoch equals 2 days
  const daysElapsed = (lastEvent.wal_epoch - firstEvent.wal_epoch) * 2;

  if (daysElapsed <= 0) throw new Error("The time period must be positive");

  // Calculate APR = (growthRate / daysElapsed) * 365 * 100
  const aprPrecision =
    (growthRatePrecision * BigInt(365) * BigInt(100)) / BigInt(daysElapsed);
  const apr = Number(aprPrecision) / Number(PRECISION);

  // Calculate APY = ((1 + (apr / 100)) ^ 1) - 1) * 100
  // For compound interest: APY = ((1 + (APR / n)) ^ n - 1) * 100
  // Assuming daily compounding (n=365)
  const dailyRate = apr / 36500; // Daily rate = APR / (365 * 100)
  const apy = (Math.pow(1 + dailyRate, 365) - 1) * 100;

  return { apr, apy };
}
