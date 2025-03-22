import { QueryTypes, Sequelize } from "sequelize";

import { AvailableEvents } from "@/src/core/domain/events/available-events";
import { GetEventsBySender } from "@/src/ports/in/get-activities-by-sender";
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
  (sequelize) =>
  async (args): Promise<GetEventsBySender.Response[]> => {
    const eventsToQuery = args.targetEvents?.length
      ? args.targetEvents
      : Object.values(AvailableEvents);

    const subqueries = eventsToQuery.map(
      (event) =>
        `SELECT '${event}' as event_type, ${args.selectedColumns.join(",")} FROM "${event}"`,
    );

    const unionQuery = subqueries.join(" UNION ALL ");

    const query = `
    SELECT * FROM (${unionQuery}) AS combined_events
    WHERE sender = :sender
    ORDER BY "timestampMs" ASC
  `;

    const results = await sequelize?.query<QueryResult>(query, {
      type: QueryTypes.SELECT,
      replacements: { sender: args.sender },
    });

    return (
      results?.map((event) => ({
        timestamp: event.timestampMs,
        typeEvent: event.event_type,
        sender: event.sender,
        contract: `Sui ${process.env.SUI_NETWORK}`,
      })) || []
    );
  };
