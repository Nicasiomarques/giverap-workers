import { NextFunction, Request, Response } from "express";

import { NotFoundError } from "@/src/adapters/errors/api-errors";
import { lstParamSchema } from "@/src/adapters/http/express/shared/validation";
import { CalculateAprApy } from "@/src/core/usecases/get-apr-apy/helpers";

import { serverLogger } from "../../logging";

export const getAprApyController =
  (calculateAprApy: (lst: string) => Promise<CalculateAprApy.Result>) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const lst = lstParamSchema.parse(req.params.lst);
      const result = await calculateAprApy(lst);

      if (!result)
        throw new NotFoundError(`Exchange rate data for LST: ${lst}`);

      res.json(result);
    } catch (error) {
      serverLogger.error(
        `Error processing exchange rate request for LST: ${req.params.lst}`,
        error,
      );
      next(error);
    }
  };
