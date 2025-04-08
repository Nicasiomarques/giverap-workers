const API_KEY = process.env.SENTIO_API_KEY as string;

type SentioRequestProps = {
  url: string;
  lst: string;
};

export const sentioRequest = async <T = unknown>({
  url,
  lst,
}: SentioRequestProps): Promise<T> => {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "api-key": API_KEY,
    },
    body: JSON.stringify({
      lst,
    }),
  });

  const payload = (await response.json()) as T;
  return payload;
};
