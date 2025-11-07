import { serverLogger } from "@/src/adapters/logging";
import { GetLatestExchangeRatesByLst } from "@/src/ports/out/get-latest-exchange-rate";

import { EventModel } from "../models/event.model";
import { AvailableEvents } from "@/src/core/domain/events/available-events";
import { Op } from "sequelize";

export const getLatestExchangeRates: GetLatestExchangeRatesByLst = async (
	lst: string,
) => {
	const latestRates = await EventModel.findAll({
		order: [["createdAt", "DESC"]],
		where: {
			event: AvailableEvents.SYNC_EXCHANGE_RATE,
			data: { [Op.contains]: { lst } },
		},
		limit: 2,
	});

	if (!latestRates.length) return null;

	const rates = latestRates.map((row) => {
		const data = row.getDataValue("data") as any;
		return {
			lst: data.lst,
			wal_epoch: data.wal_epoch,
			total_wal_value: data.total_wal_value,
			lst_value: data.lst_value,
		};
	});

	serverLogger.info(`[getLatestExchangeRates] rates: ${JSON.stringify(rates)}`);

	return rates;
};
