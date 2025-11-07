import { AvailableEvents } from "@/src/core/domain/events/available-events";

export interface SenderEventRepository {
  getEventsBySender: (args: {
    selectedColumns: string[];
    targetEvents?: AvailableEvents[];
    sender: string;
    page: number;
    limit: number;
  }) => Promise<{
    data: Array<{
      timestamp: string;
      typeEvent: string;
      sender: string;
      contract: string;
    }>;
    limit: number;
    page: number;
    totalItems: number;
  }>;
}

