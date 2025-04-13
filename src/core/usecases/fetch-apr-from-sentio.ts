import { FetchAprFromSentio } from "@/src/ports/in/fetch-apr-from-sentio";
import { WwGateway } from "@/src/ports/out/ww-gateway";

import { WithCache } from "./with-cache";
import { serverLogger } from "@/src/adapters/logging";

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

    const fetchData = async () => {
      try {
        const data = await wwGateway.getAprFromSentio(lst)
        return data
      } catch (error) {
        serverLogger.error(error)
        throw new LstNotFoundError()
      }
    }

    return withCache(
      cacheKey,
      () => fetchData(),
      twoWeeksInSeconds,
    );
  };


export class LstNotFoundError extends Error {
  constructor() {
    super()
    this.name = 'LstNotFoundError'
  }
}