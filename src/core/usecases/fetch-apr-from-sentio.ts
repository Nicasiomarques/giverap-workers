import { FetchAprFromSentio } from "@/src/ports/in/fetch-apr-from-sentio";
import { CacheRepository } from "@/src/ports/out/cache-repository";
import { WwGateway } from "@/src/ports/out/ww-gateway";

type Deps = {
  readonly wwGateway: Pick<WwGateway, "getAprFromSentio">;
  readonly cacheRepo: Pick<CacheRepository, 'save' | 'read'>
};

type BuildFetchAprFromSentio = (deps: Deps) => FetchAprFromSentio;

export const fetchAprFromSentio: BuildFetchAprFromSentio =
  ({ wwGateway, cacheRepo }) =>
  async (lst) => {
    const cacheKey = `apr:${lst}`;
    const cachedData = await cacheRepo.read<{ lst: string; apr: string }>(cacheKey);

    if (cachedData) {
      return cachedData;
    }

    const result = await wwGateway.getAprFromSentio(lst);

    const twoWeeksInSeconds = 14 * 24 * 60 * 60; // 14 days * 24 hours * 60 minutes * 60 seconds
    await cacheRepo.save(cacheKey, result, twoWeeksInSeconds);

    return result;
  };
