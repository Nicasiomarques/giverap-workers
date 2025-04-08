import { serverLogger } from "@/src/adapters/logging";

import { calculateAPRAndAPY, CalculateAprApy } from "./helpers";

export const calculateAprApyUseCase =
  ({ getLatestExchangeRates }: CalculateAprApy.Dependencies) =>
  async (lst: string): Promise<CalculateAprApy.Result> => {
    try {
      const latestRates = await getLatestExchangeRates(lst);
      if (!latestRates) {
        serverLogger.warn(`No exchange rate found for LST: ${lst}`);
        return null;
      }

      return calculateAPRAndAPY(latestRates);
    } catch (error) {
      serverLogger.error(
        "[CalculateAprApyUseCase]: Error calculating APR/APY:",
        error,
      );
      return null;
    }
  };
