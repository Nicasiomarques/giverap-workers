import { AvailableEvents } from "@/src/core/domain/events/available-events";

export namespace GetEventsBySender {
  export type Args = {
    sender: string;
    targetEvents: AvailableEvents[];
    page?: number;
    limit?: number;
  };

  export type Response = {
    timestamp: string;
    typeEvent: string;
    contract: string;
    sender: string;
  };

  export type UseCase = (args: Args) => Promise<{
    data: Response[];
    page: number;
    limit: number;
  }>;
}
