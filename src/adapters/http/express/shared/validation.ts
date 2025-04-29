import { isValidNamedType } from "@mysten/sui/utils";
import { z } from "zod";

export const lstParamSchema = z.preprocess(
  (lst) =>
    typeof lst === "string" && !lst.startsWith("0x") ? `0x${lst}` : lst,
  z.string().refine(isValidNamedType, {
    message:
      "Invalid LST format. Expected format: 0x<64-hex-chars>::ModuleName::TokenName",
  }),
);
