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
  async (lst) => {
    const cacheKey = `apr:${lst}`;
    const twoWeeksInSeconds = 14 * 24 * 60 * 60;

    return withCache(
      cacheKey,
      () => wwGateway.getAprFromSentio(lst),
      twoWeeksInSeconds,
    );
  };
