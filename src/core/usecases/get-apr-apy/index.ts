import { serverLogger } from "@/src/adapters/logging";

import { CalculateAprApy, calculateAprApy } from "./helpers";

export const calculateAprApyUseCase =
  ({ getLatestExchangeRates }: CalculateAprApy.Dependencies) =>
  async (lst: string): Promise<CalculateAprApy.Result> => {
    try {
      const latestRates = await getLatestExchangeRates(lst);

      if (!latestRates) {
        serverLogger.warn(`No exchange rate found for LST: ${lst}`);
        return null;
      }

      const [last, prev] = latestRates;
      return calculateAprApy(last, prev) as any;
    } catch (error) {
      serverLogger.error(
        "[CalculateAprApyUseCase]: Error calculating APR/APY:",
        error,
      );
      return null;
    }
  };
