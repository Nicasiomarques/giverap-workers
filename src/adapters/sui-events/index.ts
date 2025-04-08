import { makeSuiInitWorker } from "../factories";
import { serverLogger } from "../logging";
import { suiEventHandlers } from "./sui-event-handlers";

export const initSuiEventListener = async () => {
  try {
    const worker = makeSuiInitWorker();
    await new Promise((res) => setTimeout(res, 1000));
    suiEventHandlers.map(({ name, handler }) =>
      worker.addSubscription(name, handler),
    );
    serverLogger.info(`Worker initialized with subscriptions.`);

    process.on("SIGINT", () => {
      serverLogger.info("Shutting down event worker...");
      worker.stopAllSubscriptions();
      process.exit(0);
    });
    serverLogger.info("Event worker initialized and running.");
  } catch (error) {
    if (error instanceof Error) {
      serverLogger.error("[initSuiEventListener]: ", error.stack);
    }
    serverLogger.error("Failed to initialize event worker:", error);
    throw error;
  }
};
