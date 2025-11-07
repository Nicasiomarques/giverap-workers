import { GetEventsBySender } from "@/src/ports/in/get-activities-by-sender";
import { SenderEventRepository } from "@/src/ports/out/sender-event-repository";

type Deps = {
  readonly getEventsBySender: SenderEventRepository["getEventsBySender"];
};

type BuildGetEventsBySender = (deps: Deps) => GetEventsBySender.UseCase;

export const getEventsBySenderUseCase: BuildGetEventsBySender =
  ({ getEventsBySender }) =>
  async ({ targetEvents, sender, page = 1, limit = 15 }: Parameters<GetEventsBySender.UseCase>[0]) => {
    const result = await getEventsBySender({
      selectedColumns: ["sender", '"timestampMs"'],
      targetEvents,
      sender,
      page,
      limit,
    });

    return result;
  };
