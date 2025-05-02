import { WwRepository } from "@/src/ports/out/ww-repository";

import { getConnection } from "../db/sequelize";
import { getMetricsRepository } from "../db/sequelize/repositories/get-metrics-repository";
import { getTotalUsersRepository } from "../db/sequelize/repositories/get-total-users-repository";
import { wwGateway } from "../gateways";

export const makeWwGateway = () => wwGateway;

export const makeWwRepo = (): WwRepository => {
  const connection = getConnection();
  const metricsRepo = getMetricsRepository(connection);
  const totalUsersRepo = getTotalUsersRepository(connection);

  return {
    getMetrics: () => metricsRepo(),
    getTotalUsers: () => totalUsersRepo(),
  };
};
