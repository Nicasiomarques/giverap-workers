import { fetchCoinsRepository } from "@/src/adapters/db/memory/fetch-coins-repository";
import { fetchCoins } from "@/src/core/usecases";

export const makeFetchCoins = () => fetchCoins({ fetchCoinsRepository });
