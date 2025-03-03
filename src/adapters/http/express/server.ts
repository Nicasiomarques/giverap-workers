import { serverLogger } from "@/src/adapters/logging";

import { createExpressApp } from "./app";

const DEFAULT_PORT = 3000;

export const startServer = async () => {
  const app = createExpressApp();
  const port = process.env.PORT || DEFAULT_PORT;

  app.listen(port, () => {
    serverLogger.info(`Server is running on port ${port}`);
  });

  return app;
};
