import { FetchAprFromSentio } from "@/src/ports/in/fetch-apr-from-sentio";
import { WwGateway } from "@/src/ports/out/ww-gateway";

type Deps = {
  readonly wwGateway: Pick<WwGateway, "getAprFromSentio">;
};

type BuildFetchAprFromSentio = (deps: Deps) => FetchAprFromSentio;

export const fetchAprFromSentio: BuildFetchAprFromSentio =
  ({ wwGateway }) =>
  async (lst) => {
    return await wwGateway.getAprFromSentio(lst);
  };
