import cors from "cors";
import express, { ErrorRequestHandler } from "express";
import swaggerUi from "swagger-ui-express";

import { makeGetEventsBySenderController } from "../../factories";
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
 *   name: Sentio Metrics
 *   description: API endpoints for fetching metrics from Sentio
 *
 * /metrics:
 *   get:
 *     tags: [Sentio Metrics]
 *     summary: Get aggregated metrics from Sentio for all LSTs
 *     description: |
 *       Retrieves aggregated metrics from Sentio for all Liquid Staking Tokens (LSTs).
 *       This endpoint fetches a list of metrics for each LST, along with overall totals.
 *     responses:
 *       200:
 *         description: Successfully retrieved aggregated metrics data from Sentio
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               required:
 *                 - data
 *                 - totalUsers
 *                 - totalTvl
 *               properties:
 *                 data:
 *                   type: array
 *                   description: An array of metrics for each Liquid Staking Token
 *                   items:
 *                     type: object
 *                     required:
 *                       - lst
 *                       - total_fee
 *                       - total_protocol_fee
 *                       - total_users
 *                       - tvl
 *                     properties:
 *                       lst:
 *                         type: string
 *                         description: The Liquid Staking Token identifier
 *                         example: "b1b0650a8862e30e3f604fd6c5838bc25464b8d3d827fbd58af7cb9685b832bf::wwal::WWAL"
 *                       total_fee:
 *                         type: string
 *                         description: Total fees collected for this LST
 *                         example: "1000000"
 *                       total_protocol_fee:
 *                         type: string
 *                         description: Total protocol fees for this LST
 *                         example: "500000"
 *                       total_users:
 *                         type: number
 *                         description: Total number of users for this LST
 *                         example: 150
 *                       tvl:
 *                         type: number
 *                         description: Total Value Locked for this LST
 *                         example: 1000000
 *                 totalUsers:
 *                   type: number
 *                   description: The total number of unique users across all LSTs
 *                   example: 500
 *                 totalTvl:
 *                   type: number
 *                   description: The total value locked across all LSTs
 *                   example: 5000000
 *             example:
 *               data:
 *                 - lst: "b1b0650a8862e30e3f604fd6c5838bc25464b8d3d827fbd58af7cb9685b832bf::wwal::WWAL"
 *                   total_fee: "1000000"
 *                   total_protocol_fee: "500000"
 *                   total_users: 150
 *                   tvl: 1000000
 *                 - lst: "another::lst::TOKEN"
 *                   total_fee: "2000000"
 *                   total_protocol_fee: "1000000"
 *                   total_users: 350
 *                   tvl: 4000000
 *               totalUsers: 500
 *               totalTvl: 5000000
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
  app.use(cors());

  app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

  app.get("/exchange-rate/:lst", makeFetchAprFromSentioController());
  // app.get("/exchange-rate/:lst", makeGetAprApyController());

  app.get("/events/:sender", makeGetEventsBySenderController());

  app.get("/metrics", makeFetchMetricsFromSentioController());

  // app.get("/sentio/apr/:lst", makeFetchAprFromSentioController());

  app.use(errorHandler as ErrorRequestHandler);

  return app;
};
