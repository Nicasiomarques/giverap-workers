import { serverLogger } from "@/src/adapters/logging";
import { GetLatestExchangeRatesByLst } from "@/src/ports/out/get-latest-exchange-rate";

import { SyncExchangeRateModel } from "../models";

export const getLatestExchangeRates: GetLatestExchangeRatesByLst = async (
  lst: string,
) => {
  const latestRates = await SyncExchangeRateModel.findAll({
    order: [["createdAt", "DESC"]],
    where: { lst },
    limit: 2,
  });

  if (!latestRates.length) return null;

  const rates = latestRates.map((rate) => ({
    lst: rate.getDataValue("lst"),
    wal_epoch: rate.getDataValue("wal_epoch"),
    total_wal_value: rate.getDataValue("total_wal_value"),
    lst_value: rate.getDataValue("lst_value"),
  }));

  serverLogger.info(`[getLatestExchangeRates] rates: ${JSON.stringify(rates)}`);

  return rates;
};
