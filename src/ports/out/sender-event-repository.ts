import { AvailableEvents } from "@/src/core/domain/events/available-events";

import { GetEventsBySender } from "../in/get-activities-by-sender";

type SenderEventRepositoryArgs = {
  targetEvents: AvailableEvents[];
  sender: string;
  selectedColumns: string[];
  page: number;
  limit: number;
};

export type SenderEventRepository = {
  getEventsBySender: (args: SenderEventRepositoryArgs) => Promise<{
    data: GetEventsBySender.Response[];
    page: number;
    limit: number;
    totalItems: number;
  }>;
};
