import { _env } from "@/src/config/_env";

const url = `${_env.SENTIO_API_BASE_URL}/metrics`;

type Response = {
  syncSqlResponse: {
    result: {
      rows: Array<{
        lst: string;
        total_fee: string;
        totalProcol_fee: string;
        total_users: number;
        tvl: string;
      }>;
    };
  };
};

export const fetchMetrics = async () => {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "api-key": _env.SENTIO_API_KEY,
    },
    body: JSON.stringify({}),
  });

  console.log({ error: 'something is wrong' })

  if (!response.ok) {
    throw new Error("Error while fetching metrics");
  }

  const payload: Response = await response.json();
  return payload.syncSqlResponse.result.rows;
};
