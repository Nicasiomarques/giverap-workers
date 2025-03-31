import { QueryTypes, Sequelize } from "sequelize";

import { AvailableEvents } from "@/src/core/domain/events/available-events";
import { SenderEventRepository } from "@/src/ports/out/sender-event-repository";

type QueryResult = {
  timestampMs: string;
  event_type: string;
  sender: string;
};

type buildGetEventsBySender = (
  sequelize: Sequelize | null,
) => SenderEventRepository["getEventsBySender"];

export const getEventsBySenderRepository: buildGetEventsBySender =
  (sequelize) => async (args) => {
    const eventsToQuery = args.targetEvents?.length
      ? args.targetEvents
      : Object.values(AvailableEvents);

    const subqueries = eventsToQuery.map(
      (event) =>
        `SELECT '${event}' as event_type, ${args.selectedColumns.join(",")} FROM "${event}"`,
    );

    const unionQuery = subqueries.join(" UNION ALL ");

    const offset = (args.page - 1) * args.limit;

    const dataQuery = `
      SELECT * FROM (${unionQuery}) AS combined_events
      WHERE sender = :sender
      ORDER BY "timestampMs" ASC
      LIMIT :limit OFFSET :offset
    `;

    const countQuery = `
      SELECT COUNT(*) as total FROM (${unionQuery}) AS combined_events
      WHERE sender = :sender
    `;

    const [results, countResult] = await Promise.all([
      sequelize?.query<QueryResult>(dataQuery, {
        type: QueryTypes.SELECT,
        replacements: {
          sender: args.sender,
          limit: args.limit,
          offset: offset,
        },
      }),
      sequelize?.query<{ total: number }>(countQuery, {
        type: QueryTypes.SELECT,
        replacements: { sender: args.sender },
      }),
    ]);

    const totalItems = countResult?.[0]?.total || 0;

    return {
      data:
        results?.map((event) => ({
          timestamp: event.timestampMs,
          typeEvent: event.event_type,
          sender: event.sender,
          contract: `Sui ${process.env.SUI_NETWORK}`,
        })) || [],
      limit: args.limit,
      page: args.page,
      totalItems,
    };
  };
