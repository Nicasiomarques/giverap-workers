import { WwGateway } from "@/src/ports/out/ww-gateway";

const url = process.env.SENTIO_METRICS_URL as string;
const apiKey = process.env.SENTIO_API_KEY as string;

type Props = {
  lst: string;
};

type Response = {
  syncSqlResponse: {
    result: {
      rows: Array<{
        lst: string;
        total_fee: string;
        totalProcol_fee: string;
        total_users: number;
        tvl: number;
      }>;
    };
  };
};

const fetchMetrics = async ({ lst }: Props) => {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "api-key": apiKey,
    },
    body: JSON.stringify({
      lst,
    }),
  });

  const payload = (await response.json()) as Response;
  return payload;
};

export const wwGateway: WwGateway = {
  async getMetrics(lst) {
    const result = await fetchMetrics({ lst });
    return result.syncSqlResponse.result.rows?.[0];
  },
};
