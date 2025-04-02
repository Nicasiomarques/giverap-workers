import { NextFunction, Request, Response } from "express";

import { serverLogger } from "@/src/adapters/logging";
import { FetchAprFromSentio } from "@/src/ports/in/fetch-apr-from-sentio";

type BuildFetchAprFromSentioController = (
  fetchAprFromSentio: FetchAprFromSentio,
) => (req: Request, res: Response, next: NextFunction) => Promise<void>;

export const fetchAprFromSentioController: BuildFetchAprFromSentioController =
  (fetchAprFromSentio) => async (req, res, next) => {
    try {
      const lst = req.params.lst as string;
      const result = await fetchAprFromSentio(lst);

      res.status(200).json(result);
    } catch (error) {
      serverLogger.error(`Error fetching apr from Sentio`, error);
      next(error);
    }
  };
