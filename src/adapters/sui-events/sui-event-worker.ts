import { serverLogger } from "@/src/adapters/logging";

import { BlizzardEvents } from "./sui-events.types";
import { SuiEvent, SuiEventHandler } from "./sui-events.types";

export const createSuiEventWorker = (suiEventListener: { subscribe: any }) => {
  const activeSubscriptions = new Map<string, () => void>();

  const addSubscription = async <T>(
    eventName: BlizzardEvents,
    handler: SuiEventHandler<SuiEvent<T>>,
  ): Promise<void> => {
    if (activeSubscriptions.has(eventName)) {
      serverLogger.warn(`Subscription ${eventName} already exists.`);
      return;
    }

    const unsubscribe = suiEventListener.subscribe(eventName, handler);
    activeSubscriptions.set(eventName, unsubscribe);
    serverLogger.info(`Subscription ${eventName} added successfully.`);
  };

  const stopAllSubscriptions = (): void => {
    for (const [eventName, unsubscribe] of activeSubscriptions) {
      unsubscribe();
      serverLogger.info(`Stopped subscription ${eventName}.`);
    }

    activeSubscriptions.clear();
    serverLogger.info(`All subscriptions stopped.`);
  };

  return {
    addSubscription,
    stopAllSubscriptions,
  };
};
