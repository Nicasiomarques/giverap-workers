import { ModelStatic } from "sequelize";

import { TContractEvent } from "@/src/core/domain/events/sui-event.contracts";

import { genericEventSave } from "../db/sequelize/generic-event-save";
import { EventModel } from "../db/sequelize/models/event.model";
import { SuiEvent } from "../sui-events/sui-events.types";

export const createEventHandler = <T extends TContractEvent>(
	Model: ModelStatic<any>,
	mapper: (event: SuiEvent<any>) => T,
) => ({
	handler: genericEventSave(Model),
	payloadType: {} as T,
	mapper,
});

export const createUnifiedEventHandler = <T extends TContractEvent>(
	eventName: string,
	mapper: (event: SuiEvent<any>) => T,
) => ({
	handler: async (data: any) => {
		await EventModel.create(
			{
				eventSeq: data.eventSeq,
				txDigest: data.txDigest,
				sender: data.sender,
				timestampMs: String(data.timestampMs),
				type: data.type,
				event: eventName,
				bcs: data.bcs,
				data,
			},
			{ ignoreDuplicates: true },
		);
	},
	payloadType: {} as T,
	mapper,
});
