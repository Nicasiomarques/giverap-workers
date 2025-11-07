import { Sequelize } from "sequelize";

import { serverLogger } from "@/src/adapters/logging";

import { initEventModel } from "./models/event.model";
import { initStateModel } from "./models/state.model";

const DATABASE_URL = process.env.DATABASE_URL;
export let sequelize: Sequelize | null = null;

export const initSequelizeDatabase = async () => {
	if (sequelize) return sequelize;

	if (!DATABASE_URL) throw new Error("No Database Url set");

	serverLogger.info("Initializing Sequelize instance...");
	sequelize = new Sequelize(DATABASE_URL, {
		dialect: "postgres",
		logging: false,
		pool: {
			max: 10,
			min: 0,
			idle: 10000,
		},
	});

	try {
		await sequelize.authenticate();

		await initStateModel(sequelize);
		await initEventModel(sequelize);
		await sequelize.sync({ alter: true });
		serverLogger.info("Database connection has been established successfully.");
	} catch (error) {
		serverLogger.error("Unable to connect to the database:", error);
		throw error;
	}
	return sequelize;
};

export const getConnection = () => {
	if (!sequelize) initSequelizeDatabase();

	return sequelize;
};

export const closeSequelizeConnection = async () => {
	if (!sequelize) return;

	try {
		await sequelize.close();
		serverLogger.info("Sequelize connection closed successfully.");
	} catch (error) {
		if (error instanceof Error) {
			serverLogger.error("[closeSequelizeConnection]: ", error.stack);
		}
		serverLogger.error("Error while closing Sequelize connection:", error);
		throw error;
	}
};
