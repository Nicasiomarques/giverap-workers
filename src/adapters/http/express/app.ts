import cors from "cors";
import express, { ErrorRequestHandler } from "express";
import promMid from "express-prometheus-middleware";
import swaggerUi from "swagger-ui-express";

import { makeGetEventsBySenderController } from "../../factories";
import { errorHandler } from "./middleware/error-handler";
import { swaggerSpec } from "./swagger";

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

  app.use(
    promMid({
      metricsPath: "/prom-metrics",
      collectDefaultMetrics: true,
      requestDurationBuckets: [0.1, 0.5, 1, 1.5],
      requestLengthBuckets: [512, 1024, 5120, 10240, 51200, 102400],
      responseLengthBuckets: [512, 1024, 5120, 10240, 51200, 102400],
      /**
       * Uncomenting the `authenticate` callback will make the `metricsPath` route
       * require authentication. This authentication callback can make a simple
       * basic auth test, or even query a remote server to validate access.
       * To access /metrics you could do:
       * curl -X GET user:password@localhost:9091/metrics
       */
      // authenticate: req => req.headers.authorization === 'Basic dXNlcjpwYXNzd29yZA==',
      /**
       * Uncommenting the `extraMasks` config will use the list of regexes to
       * reformat URL path names and replace the values found with a placeholder value
       */
      // extraMasks: [/..:..:..:..:..:../],
      /**
       * The prefix option will cause all metrics to have the given prefix.
       * E.g.: `app_prefix_http_requests_total`
       */
      // prefix: 'app_prefix_',
      /**
       * Can add custom labels with customLabels and transformLabels options
       */
      // customLabels: ['contentType'],
      // transformLabels(labels, req) {
      //   // eslint-disable-next-line no-param-reassign
      //   labels.contentType = req.headers['content-type'];
      // },
    }),
  );

  app.use("/health", (__, res) => {
    res.status(200).json({
      status: "ok",
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    });
  });

  app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

  app.get("/events/:sender", makeGetEventsBySenderController());

  app.use(errorHandler as ErrorRequestHandler);

  return app;
};
