import { createUnifiedEventHandler } from "@/src/adapters/factories/event-handler-factory";
import { ContractEvents } from "@/src/core/domain/events";
import * as Mappers from "@/src/ports/in/handlers";

export const eventHandlers = {
	TransferCoinEvent: createUnifiedEventHandler(
		ContractEvents.TransferCoin,
		Mappers.mapTransferCoinEventToDomain,
	),
};

export type EventType = keyof typeof eventHandlers;
