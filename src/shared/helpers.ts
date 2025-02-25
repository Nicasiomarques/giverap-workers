import { serverLogger } from "@/src/adapters/logging";

export const polling = (
  name: string,
  callback: () => Promise<void>,
  interval: number,
) => {
  let running = false;

  const intervalId = setInterval(async () => {
    serverLogger.info(`Polling ${name}...`);
    if (running) {
      serverLogger.info(`You have ${name} being polling already!`);
      return;
    }

    try {
      running = true;
      await callback();
    } catch (error) {
      serverLogger.error(`Error on polling ${name} ${JSON.stringify(error)}`);
      if (error instanceof Error) {
        serverLogger.error("[startWorker]: ", error.stack);
      }
      throw error;
    } finally {
      running = false;
    }
  }, interval);

  return () => clearInterval(intervalId);
};
