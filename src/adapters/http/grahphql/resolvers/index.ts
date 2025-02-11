import { makeFetchCoins } from "@/src/adapters/factories";

export default {
  Query: {
    coins: makeFetchCoins(),
  },
};
