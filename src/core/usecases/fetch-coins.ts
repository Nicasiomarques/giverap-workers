import { FetchCoins } from "@/src/ports/in";
import { FetchCoinsRepository } from "@/src/ports/out";

type Dependencies = {
  fetchCoinsRepository: FetchCoinsRepository;
};

type BuildFetchCoins = (dependencies: Dependencies) => FetchCoins;

export const fetchCoins: BuildFetchCoins =
  ({ fetchCoinsRepository }) =>
  async () =>
    await fetchCoinsRepository();
