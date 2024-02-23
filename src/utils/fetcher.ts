export const fetcher = async (url: string) => {
  console.log(url);
  const res = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!res.ok) return null;

  const data = await res.json();
  return data;
};

export const fetcherData = async (
  url: string,
  method: string,
  data: string
) => {
  const res = await fetch(url, {
    method,
    headers: {
      "Content-Type": "application/json",
    },
    body: data,
  });
  if (!res.ok) return null;

  const json = await res.json();
  return json;
};
