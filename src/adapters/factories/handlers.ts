import { projectApplicationRepository } from "@/src/adapters/db/sequelize/giverap/project-application.repository";
import { createUnifiedEventHandler } from "@/src/adapters/factories/event-handler-factory";
import { serverLogger } from "@/src/adapters/logging";
import { ContractEvents } from "@/src/core/domain/events";
import { verifyProjectApproved } from "@/src/core/usecases/verify-project-approved";
import * as Mappers from "@/src/ports/in/handlers";

const transferCoinBaseHandler = createUnifiedEventHandler(
	ContractEvents.TransferCoin,
	Mappers.mapTransferCoinEventToDomain,
);

const verifyProjectApprovedUseCase = verifyProjectApproved({
	projectRepository: projectApplicationRepository(),
	logger: serverLogger,
});

export const eventHandlers = {
	TransferCoinEvent: {
		...transferCoinBaseHandler,
		handler: async (data: any) => {
			serverLogger.info("[TransferCoinEvent] Received event.", {
				txDigest: data.txDigest,
			});

			const isApproved = await verifyProjectApprovedUseCase({
				note: data.note,
			});

			if (!isApproved) {
				serverLogger.info(
					"[TransferCoinEvent] Skipping event. Project approval check failed.",
					{
						txDigest: data.txDigest,
					},
				);
				return;
			}

			serverLogger.info("[TransferCoinEvent] Project approved. Persisting event.", {
				txDigest: data.txDigest,
			});

			await transferCoinBaseHandler.handler(data);
		},
	},
};

export type EventType = keyof typeof eventHandlers;
