import { projectApplicationRepository } from "@/src/adapters/db/sequelize/giverap/project-application.repository";
import { createUnifiedEventHandler } from "@/src/adapters/factories/event-handler-factory";
import { ContractEvents } from "@/src/core/domain/events";
import { TransferCoinEvent } from "@/src/core/domain/events/sui-event.contracts";
import { verifyProjectApproved } from "@/src/core/usecases/verify-project-approved";
import * as Mappers from "@/src/ports/in/handlers";
import { projectInfoRepository } from "../db/sequelize/repositories/project-info.repository";
import { WithUnique } from "@/src/shared/mapper-helpers";

const transferCoinBaseHandler = createUnifiedEventHandler(
	ContractEvents.TransferCoin,
	Mappers.mapTransferCoinEventToDomain,
);

const verifyProjectApprovedUseCase = verifyProjectApproved({
	projectRepository: projectApplicationRepository(),
	projectInfoRepository: projectInfoRepository(),
});

export const eventHandlers = {
	TransferCoinEvent: {
		...transferCoinBaseHandler,
		handler: async (event: WithUnique<TransferCoinEvent>) => {
      try {
        const parsedNote = JSON.parse(event.note);
        if (!parsedNote || !parsedNote.id) return;
        await transferCoinBaseHandler.handler(event);
        await verifyProjectApprovedUseCase({
          id: parsedNote.id,
          txDigest: event.txDigest,
          sender: event.sender,
          amount: event.amount,
          timestampMs: event.timestampMs,
          receiver: event.receiver,
        });
      } catch (error) {
        return;
      }
		},
	},
};

export type EventType = keyof typeof eventHandlers;
