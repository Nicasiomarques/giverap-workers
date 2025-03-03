import express, { ErrorRequestHandler } from "express";
import swaggerUi from "swagger-ui-express";

import { makeGetAprApyController } from "../../factories";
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

export const createExpressApp = () => {
  const app = express();

  app.use(express.json());

  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

  app.get("/exchange-rate/:lst", makeGetAprApyController());

  app.use(errorHandler as ErrorRequestHandler);

  return app;
};
