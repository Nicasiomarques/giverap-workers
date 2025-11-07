import { DataTypes, Model, Sequelize } from "sequelize";

import { baseEventProps } from "../base-props";

export type PersistedEvent = {
	event: string;
	bcs: string;
	data: unknown;
} & typeof baseEventProps;

export class EventModel extends Model {}

export const initEventModel = async (sequelize: Sequelize) => {
	EventModel.init(
		{
			...baseEventProps,
			event: {
				type: DataTypes.STRING,
				allowNull: false,
			},
			bcs: {
				type: DataTypes.TEXT,
				allowNull: false,
			},
			data: {
				type: DataTypes.JSONB,
				allowNull: false,
			},
		},
		{
			sequelize,
			tableName: "events",
		},
	);
};
