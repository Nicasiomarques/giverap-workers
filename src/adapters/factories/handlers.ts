import { projectApplicationRepository } from "@/src/adapters/db/sequelize/giverap/project-application.repository";
import { loyaltyProgramRepository } from "@/src/adapters/db/sequelize/repositories/loyalty-program.repository";
import { projectInfoRepository } from "@/src/adapters/db/sequelize/repositories/project-info.repository";
import { createUnifiedEventHandler } from "@/src/adapters/factories/event-handler-factory";
import { ContractEvents } from "@/src/core/domain/events/contract-events";
import { TransferCoinEvent } from "@/src/core/domain/events/sui-event.contracts";
import { buildOnProjectApproved } from "@/src/core/usecases/on-project-approved";
import { verifyProjectApproved } from "@/src/core/usecases/verify-project-approved";
import * as Mappers from "@/src/ports/in/handlers";
import { WithUnique } from "@/src/shared/mapper-helpers";

const transferCoinBaseHandler = createUnifiedEventHandler(
	ContractEvents.TransferCoin,
	Mappers.mapTransferCoinEventToDomain,
);

const verifyProjectApprovedUseCase = (() => {
	return verifyProjectApproved({
		projectRepository: projectApplicationRepository(),
		onProjectApproved: buildOnProjectApproved({
			projectInfoRepository: projectInfoRepository(),
			loyaltyProgramRepository: loyaltyProgramRepository(),
		}),
	});
})();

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
			} catch (_error) {
				return;
			}
		},
	},
};

export type EventType = keyof typeof eventHandlers;
