import { normalizeStructTag } from "@mysten/sui/utils";

import { LstNotFoundError } from "@/src/adapters/errors/api-errors";
import { serverLogger } from "@/src/adapters/logging";
import { FetchAprFromSentio } from "@/src/ports/in/fetch-apr-from-sentio";
import { WwGateway } from "@/src/ports/out/ww-gateway";

import { WithCache } from "./with-cache";

type Deps = {
  readonly wwGateway: Pick<WwGateway, "getAprFromSentio">;
  readonly withCache: WithCache;
};

type BuildFetchAprFromSentio = (deps: Deps) => FetchAprFromSentio;

export const fetchAprFromSentio: BuildFetchAprFromSentio =
  ({ wwGateway, withCache }) =>
  async (lst: string) => {
    const cacheKey = `apr:${lst}`;
    const twoWeeksInSeconds = 14 * 24 * 60 * 60;
    const lstUnNormalized = lst.slice(2);

    const fetchData = async () => {
      try {
        const data = await wwGateway.getAprFromSentio(lstUnNormalized);
        if (!data) throw new LstNotFoundError();
        return {
          ...data,
          lst: normalizeStructTag(data.lst),
        };
      } catch (error) {
        serverLogger.error("==>+=>==>==> ERROR", error);
        throw new LstNotFoundError();
      }
    };

    return withCache(cacheKey, () => fetchData(), twoWeeksInSeconds);
  };
