import { _env } from "@/src/config/_env";

const url =  `${_env.SENTIO_API_BASE_URL}/total-users?version=0&cache_policy.ttl_secs=0&cache_policy.refresh_ttl_secs=0&size=0`

type Response = {
  syncSqlResponse: {
    result: {
      rows: Array<{
        total_users: number
      }>
    }
  }
}

export const getTotalUsersFromSentio = async () => {
  const response = await fetch(
    url, 
    {
    method: "POST",
    headers: {  
      "Content-Type": "application/json",
      "api-key": _env.SENTIO_API_KEY,
    },
    body: JSON.stringify({})
  });

  if (!response.ok) {
    throw new Error('Error while fetching metrics')
  }

  const payload = await response.json()
  return (payload as Response).syncSqlResponse.result.rows[0].total_users
}