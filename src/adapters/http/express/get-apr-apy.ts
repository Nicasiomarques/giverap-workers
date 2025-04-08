import { NextFunction, Request, Response } from "express";
import { z } from "zod";

import { NotFoundError } from "@/src/adapters/errors/api-errors";
import { CalculateAprApy } from "@/src/core/usecases/get-apr-apy/helpers";

import { serverLogger } from "../../logging";

const requestSchema = z.object({ lst: z.string() });

export const getAprApyController =
  (calculateAprApy: (lst: string) => Promise<CalculateAprApy.Result>) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      serverLogger.info(`Fetching exchange rate for LST: ${req.params.lst}`);

      const { lst } = requestSchema.parse(req.params);
      const result = await calculateAprApy(lst);

      if (!result)
        throw new NotFoundError(`Exchange rate data for LST: ${lst}`);

      serverLogger.info(
        `Successfully retrieved exchange rate for LST: ${lst}`,
        result,
      );
      res.json(result);
    } catch (error) {
      serverLogger.error(
        `Error processing exchange rate request for LST: ${req.params.lst}`,
        error,
      );
      next(error);
    }
  };
