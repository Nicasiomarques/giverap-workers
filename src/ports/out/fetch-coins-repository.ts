import { Coin } from "@/src/core/domain/types";

export type FetchCoinsRepository = () => Promise<FetchCoinsRepository.Response>;

export namespace FetchCoinsRepository {
  export type Response = ReadonlyArray<Coin>;
}
