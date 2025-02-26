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

    running = true;

    try {
      await callback();
    } catch (e) {
      serverLogger.error(`Error on polling ${name}`);
      serverLogger.error(e);
    } finally {
      running = false;
    }
  }, interval);

  return () => clearInterval(intervalId);
};
