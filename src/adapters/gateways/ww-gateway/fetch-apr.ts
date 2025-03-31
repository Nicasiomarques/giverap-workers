import { sentioRequest } from "../utils/sentio-request";

const SENTIO_APR_URL = process.env.SENTIO_APR_URL as string;

type Props = {
  lst: string;
};

type Response = {
  syncSqlResponse: {
    result: {
      rows: Array<{
        lst: string;
        apr: string;
      }>;
    };
  };
};

export const fetchApr = async ({ lst }: Props) => {
  return await sentioRequest<Response>({ url: SENTIO_APR_URL, lst });
};
