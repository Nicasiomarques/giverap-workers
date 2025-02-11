import { Coin } from "@/src/core/domain/types";

export type FetchCoins = () => Promise<FetchCoins.Response>;

export namespace FetchCoins {
  export type Response = ReadonlyArray<Coin>;
}
