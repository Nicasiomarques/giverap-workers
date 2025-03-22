import express, { ErrorRequestHandler } from "express";
import swaggerUi from "swagger-ui-express";

import {
  makeGetAprApyController,
  makeGetEventsBySenderController,
} from "../../factories";
import { errorHandler } from "./middleware/error-handler";
import { swaggerSpec } from "./swagger";

/**
 * @swagger
 * tags:
 *   name: Exchange Rates
 *   description: API endpoints for managing exchange rates and yield calculations
 *
 * /exchange-rate/{lst}:
 *   get:
 *     tags: [Exchange Rates]
 *     summary: Get APR/APY exchange rate for a specific LST
 *     description: |
 *       Retrieves the current Annual Percentage Rate (APR) and Annual Percentage Yield (APY)
 *       for a given Liquid Staking Token (LST). This endpoint calculates real-time rates
 *       based on market conditions and staking parameters.
 *
 *       Use this endpoint to:
 *       - Get current staking yields
 *       - Compare different LST performance
 *       - Monitor rate changes over time
 *     parameters:
 *       - in: path
 *         name: lst
 *         required: true
 *         schema:
 *           type: string
 *         example: "0xb9671a4464279e45aa7a1264fabba1415a657ef24fa062c6a0d60d11bf04ee31::snow::SNOW"
 *         description: |
 *           The Liquid Staking Token identifier.
 *     responses:
 *       200:
 *         description: Successfully retrieved exchange rate data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               required:
 *                 - apr
 *                 - apy
 *               properties:
 *                 apr:
 *                   type: number
 *                   format: float
 *                   description: Annual Percentage Rate (APR) - The simple interest rate without compounding
 *                   example: 5.67
 *                   minimum: 0
 *                 apy:
 *                   type: number
 *                   format: float
 *                   description: Annual Percentage Yield (APY) - The effective annual rate considering compound interest
 *                   example: 5.84
 *                   minimum: 0
 *             example:
 *               apr: 5.67
 *               apy: 5.84
 *       400:
 *         description: Bad request - Invalid LST identifier or parameters
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *             example:
 *               message: "Invalid LST identifier. Supported values are: sui, eth"
 *               code: "INVALID_LST"
 *       500:
 *         description: Internal server error - Failed to fetch or calculate rates
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *             example:
 *               message: "Failed to fetch current exchange rates"
 *               code: "RATE_FETCH_ERROR"
 */

/**
 * @swagger
 * tags:
 *   name: Events
 *   description: API endpoints for fetching events based on sender
 *
 * /events/{sender}:
 *   get:
 *     tags: [Events]
 *     summary: Get events by sender
 *     description: |
 *       Retrieves events associated with a specific sender address, allowing filtering
 *       by event type and time range.
 *
 *       Use this endpoint to:
 *       - Monitor events related to a specific address
 *       - Filter events by type
 *       - Get event history within a specific time range
 *     parameters:
 *       - in: path
 *         name: sender
 *         required: true
 *         schema:
 *           type: string
 *         example: "0xc23ea8e493616b1510d9405ce05593f8bd1fb30f44f92303ab2c54f6c8680ecb"
 *         description: |
 *           The sender address related to the events.
 *       - in: query
 *         name: targetEvents
 *         required: false
 *         schema:
 *           type: array
 *           items:
 *             type: string
 *             enum:
 *               - add_node
 *               - burn_tuskr_stake_nft
 *               - burn_lst
 *               - finish_super_admin_transfer
 *               - mint
 *               - mint_after_votes_finished
 *               - new_admin
 *               - new_fee
 *               - new_lst
 *               - pause
 *               - remove_node
 *               - revoke_admin
 *               - staked_wal_added
 *               - staked_wal_removed
 *               - start_super_admin_transfer
 *               - sync_exchange_rate
 *               - transmute
 *               - unpause
 *         example: ["mint", "staked_wal_added"]
 *         description: |
 *           Filter results by event type. Only specified event types will be returned.
 *     responses:
 *       200:
 *         description: Successfully retrieved event data
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 required:
 *                   - event_type
 *                   - sender
 *                   - timestampMs
 *                 properties:
 *                   event_type:
 *                     type: string
 *                     example: "staked_wal_added"
 *                   sender:
 *                     type: string
 *                     example: "0xc23ea8e493616b1510d9405ce05593f8bd1fb30f44f92303ab2c54f6c8680ecb"
 *                   timestampMs:
 *                     type: string
 *                     example: "1740019064992"
 *       400:
 *         description: Bad request - Invalid parameters
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *             example:
 *               message: "Invalid event type specified"
 *               code: "INVALID_EVENT_TYPE"
 *       500:
 *         description: Internal server error - Failed to fetch event data
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *             example:
 *               message: "Failed to fetch event data"
 *               code: "EVENT_FETCH_ERROR"
 */

export const createExpressApp = () => {
  const app = express();

  app.use(express.json());

  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

  app.get("/exchange-rate/:lst", makeGetAprApyController());

  app.get("/events/:sender", makeGetEventsBySenderController());

  app.use(errorHandler as ErrorRequestHandler);

  return app;
};
