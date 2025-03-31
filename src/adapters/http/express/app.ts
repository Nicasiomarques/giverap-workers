import express, { ErrorRequestHandler } from "express";
import swaggerUi from "swagger-ui-express";

import {
  makeGetAprApyController,
  makeGetEventsBySenderController,
} from "../../factories";
import {
  makeFetchAprFromSentioController,
  makeFetchMetricsFromSentioController,
} from "../../factories/controllers";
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
 *   - name: Sentio APR
 *     description: API endpoints for fetching APR from Sentio
 *
 * /sentio/apr/{lst}:
 *   get:
 *     tags: [Sentio APR]
 *     summary: Get APR from Sentio for a specific LST
 *     description: |
 *       Retrieves APR (Annual Percentage Rate) from Sentio for a given Liquid Staking Token (LST).
 *       This endpoint fetches the APR based on the provided LST identifier.
 *     parameters:
 *       - in: path
 *         name: lst
 *         required: true
 *         schema:
 *           type: string
 *           example: "b1b0650a8862e30e3f604fd6c5838bc25464b8d3d827fbd58af7cb9685b832bf::wwal::WWAL"
 *         description: The Liquid Staking Token identifier.
 *     responses:
 *       200:
 *         description: Successfully retrieved APR data from Sentio
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               required:
 *                 - lst
 *                 - apr
 *               properties:
 *                 lst:
 *                   type: string
 *                   description: The Liquid Staking Token identifier.
 *                   example: "b1b0650a8862e30e3f604fd6c5838bc25464b8d3d827fbd58af7cb9685b832bf::wwal::WWAL"
 *                 apr:
 *                   type: string
 *                   description: Annual Percentage Rate (APR).
 *                   example: "5.25"
 *             example:
 *               lst: "b1b0650a8862e30e3f604fd6c5838bc25464b8d3d827fbd58af7cb9685b832bf::wwal::WWAL"
 *               apr: "5.25"
 *       400:
 *         description: Bad request - Invalid LST identifier or parameters
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *             example:
 *               message: "Invalid LST identifier."
 *               code: "INVALID_LST"
 *       500:
 *         description: Internal server error - Failed to fetch APR from Sentio
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *             example:
 *               message: "Failed to fetch APR from Sentio."
 *               code: "SENTIO_APR_FETCH_ERROR"
 */

/**
 * @swagger
 * tags:
 *   name: Sentio Metrics
 *   description: API endpoints for fetching metrics from Sentio
 *
 * /sentio/metrics/{lst}:
 *   get:
 *     tags: [Sentio Metrics]
 *     summary: Get metrics from Sentio for a specific LST
 *     description: |
 *       Retrieves metrics from Sentio for a given Liquid Staking Token (LST).
 *       This endpoint fetches metrics based on the provided LST identifier.
 *     parameters:
 *       - in: path
 *         name: lst
 *         required: true
 *         schema:
 *           type: string
 *           example: "b1b0650a8862e30e3f604fd6c5838bc25464b8d3d827fbd58af7cb9685b832bf::wwal::WWAL"
 *         description: The Liquid Staking Token identifier.
 *     responses:
 *       200:
 *         description: Successfully retrieved metrics data from Sentio
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               required:
 *                 - lst
 *                 - total_fee
 *                 - totalProcol_fee
 *                 - total_users
 *                 - tvl
 *               properties:
 *                 lst:
 *                   type: string
 *                   description: The Liquid Staking Token identifier
 *                   example: "b1b0650a8862e30e3f604fd6c5838bc25464b8d3d827fbd58af7cb9685b832bf::wwal::WWAL"
 *                 total_fee:
 *                   type: string
 *                   description: Total fees collected
 *                   example: "1000000"
 *                 totalProcol_fee:
 *                   type: string
 *                   description: Total protocol fees
 *                   example: "500000"
 *                 total_users:
 *                   type: number
 *                   description: Total number of users
 *                   example: 150
 *                 tvl:
 *                   type: number
 *                   description: Total Value Locked
 *                   example: 1000000
 *             example:
 *               lst: "b1b0650a8862e30e3f604fd6c5838bc25464b8d3d827fbd58af7cb9685b832bf::wwal::WWAL"
 *               total_fee: "1000000"
 *               totalProcol_fee: "500000"
 *               total_users: 150
 *               tvl: 1000000
 *       400:
 *         description: Bad request - Invalid LST identifier or parameters
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *             example:
 *               message: "Invalid LST identifier."
 *               code: "INVALID_LST"
 *       500:
 *         description: Internal server error - Failed to fetch metrics from Sentio
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *             example:
 *               message: "Failed to fetch metrics from Sentio."
 *               code: "SENTIO_FETCH_ERROR"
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

  app.get("/sentio/metrics/:lst", makeFetchMetricsFromSentioController());

  app.get("/sentio/apr/:lst", makeFetchAprFromSentioController());

  app.use(errorHandler as ErrorRequestHandler);

  return app;
};
