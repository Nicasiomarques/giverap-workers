import coinsDb from "@/src/adapters/db/memory/coins-db";
import { FetchCoinsRepository } from "@/src/ports/out";

export const fetchCoinsRepository: FetchCoinsRepository = async () => coinsDb;
