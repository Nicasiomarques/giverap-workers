import { ModelStatic } from "sequelize";

import { TSUIEvent } from "@/src/core/domain/events/sui-event.contracts";

import { genericEventSave } from "../db/sequelize/generic-event-save";
import { SuiEvent } from "../sui-events/sui-events.types";

export const createEventHandler = <T extends TSUIEvent>(
  Model: ModelStatic<any>,
  mapper: (event: SuiEvent<any>) => T,
) => ({
  handler: genericEventSave(Model),
  payloadType: {} as T,
  mapper,
});
