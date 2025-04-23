import { z } from "zod";

export const lstParamSchema = z
  .string()
  .regex(/^0x[a-fA-F0-9]{64}::[a-zA-Z_][a-zA-Z0-9_]*::[a-zA-Z0-9_]+$/, {
    message: "Invalid LST format",
  });
