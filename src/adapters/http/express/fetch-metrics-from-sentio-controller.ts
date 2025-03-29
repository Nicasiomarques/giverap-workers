import { NextFunction, Request, Response } from "express";

import { serverLogger } from "@/src/adapters/logging";
import { FetchMetricsFromSentio } from "@/src/ports/in/fetch-metrics-from-sentio";

type BuildFetchMetricsFromSentioController = (
  fetchMetricsFromSentio: FetchMetricsFromSentio,
) => (req: Request, res: Response, next: NextFunction) => Promise<void>;

export const fetchMetricsFromSentioController: BuildFetchMetricsFromSentioController =
  (fetchMetricsFromSentio) => async (req, res, next) => {
    try {
      const lst = req.params.lst as string;
      const result = await fetchMetricsFromSentio(lst);

      res.status(200).json(result);
    } catch (error) {
      serverLogger.error(`Error fetching metrics from Sentio`, error);
      next(error);
    }
  };
