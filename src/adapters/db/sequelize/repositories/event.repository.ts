import { QueryTypes, Sequelize } from "sequelize";

import { AvailableEvents } from "@/src/core/domain/events/available-events";
import { SenderEventRepository } from "@/src/ports/out/sender-event-repository";

type QueryResult = {
	timestampMs: string;
	event: string;
	sender: string;
};

type buildGetEventsBySender = (
	sequelize: Sequelize | null,
) => SenderEventRepository["getEventsBySender"];

export const getEventsBySenderRepository: buildGetEventsBySender =
	(sequelize) => async (args: Parameters<SenderEventRepository["getEventsBySender"]>[0]) => {
		const eventsToQuery = args.targetEvents?.length
			? args.targetEvents
			: (Object.values(AvailableEvents) as string[]);

		const offset = (args.page - 1) * args.limit;

		const whereEventsClause = eventsToQuery.length
			? `AND event = ANY(:events)`
			: "";

		const selectedColumns = args.selectedColumns.join(",");

		const dataQuery = `
      SELECT ${selectedColumns}, event, "timestampMs"
      FROM events
      WHERE sender = :sender
      ${whereEventsClause}
      ORDER BY "timestampMs" ASC
      LIMIT :limit OFFSET :offset
    `;

		const countQuery = `
      SELECT COUNT(*) as total
      FROM events
      WHERE sender = :sender
      ${whereEventsClause}
    `;

		const [results, countResult] = await Promise.all([
			sequelize?.query<QueryResult>(dataQuery, {
				type: QueryTypes.SELECT,
				replacements: {
					sender: args.sender,
					limit: args.limit,
					offset: offset,
					events: eventsToQuery,
				},
			}),
			sequelize?.query<{ total: number }>(countQuery, {
				type: QueryTypes.SELECT,
				replacements: { sender: args.sender, events: eventsToQuery },
			}),
		]);

		const totalItems = countResult?.[0]?.total || 0;

		return {
			data:
				results?.map((event) => ({
					timestamp: event.timestampMs,
					typeEvent: event.event,
					sender: event.sender,
					contract: `Sui ${process.env.SUI_NETWORK}`,
				})) || [],
			limit: args.limit,
			page: args.page,
			totalItems,
		};
	};
