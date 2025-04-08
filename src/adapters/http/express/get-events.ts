import { NextFunction, Request, Response } from "express";
import { z } from "zod";

import { NotFoundError } from "@/src/adapters/errors/api-errors";
import { AvailableEvents } from "@/src/core/domain/events/available-events";
import { GetEventsBySender } from "@/src/ports/in/get-activities-by-sender";

import { serverLogger } from "../../logging";

const requestSchema = z.object({
  targetEvents: z
    .string()
    .optional()
    .transform((val) =>
      val?.split(",").map((event) => event.trim() as AvailableEvents),
    ),
  page: z.coerce.number().optional(),
  limit: z.coerce.number().optional(),
});

type BuildGetEventsBySenderController = (
  getEventsBySender: GetEventsBySender.UseCase,
) => (req: Request, res: Response, next: NextFunction) => Promise<void>;

export const getEventsBySenderController: BuildGetEventsBySenderController =
  (getEventsBySender) =>
  async (req: Request, res: Response, next: NextFunction) => {
    const { targetEvents, limit, page } = requestSchema.parse(req.query);
    const sender = req.params.sender;

    try {
      serverLogger.info(`[GET] /events/${sender}?targetEvents=${targetEvents}`);

      const result = await getEventsBySender({
        targetEvents: targetEvents || [],
        sender,
        page,
        limit,
      });

      if (!result) throw new NotFoundError(`Events for sender: ${sender}`);
      res.json(result);
    } catch (error) {
      serverLogger.error(
        `Error processing events request for sender: ${sender}`,
        error,
      );
      next(error);
    }
  };
