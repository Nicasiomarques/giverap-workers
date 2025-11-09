import { projectApplicationRepository } from "@/src/adapters/db/sequelize/giverap/project-application.repository";
import { createUnifiedEventHandler } from "@/src/adapters/factories/event-handler-factory";
import { ContractEvents } from "@/src/core/domain/events";
import { TransferCoinEvent } from "@/src/core/domain/events/sui-event.contracts";
import { verifyProjectApproved } from "@/src/core/usecases/verify-project-approved";
import * as Mappers from "@/src/ports/in/handlers";

const transferCoinBaseHandler = createUnifiedEventHandler(
	ContractEvents.TransferCoin,
	Mappers.mapTransferCoinEventToDomain,
);

const verifyProjectApprovedUseCase = verifyProjectApproved({
	projectRepository: projectApplicationRepository(),
});

export const eventHandlers = {
	TransferCoinEvent: {
		...transferCoinBaseHandler,
		handler: async (data: TransferCoinEvent) => {
      try {
        const parsedNote = JSON.parse(data.note);
       
        if (!parsedNote || !parsedNote.id) return;
       
        await transferCoinBaseHandler.handler(data);
        await verifyProjectApprovedUseCase(parsedNote as { id: number });
      } catch (error) {
        return;
      }
		},
	},
};

export type EventType = keyof typeof eventHandlers;
