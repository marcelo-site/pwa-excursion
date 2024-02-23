import { fetcher, fetcherData } from "./fetcher";

const baseUrl = `${process.env.REACT_APP_API}`;

interface SiginType {
  name: string;
  password: string;
  pathEnd: string;
}

interface UserToken {
  token: string;
  excursion_id: string;
  name: string;
  msg: string;
}

export const siginRequest = async (
  param: SiginType
): Promise<UserToken | null> => {
  const { pathEnd, name, password } = param;

  const body = JSON.stringify({ name, password });

  const json = await fetcherData(`${baseUrl}/user/${pathEnd}`, "POST", body);
  if (!json) return null;

  const { data } = json;
  return {
    token: data.token,
    excursion_id: data.excursion_id,
    name: data.name,
    msg: data.msg,
  };
};

interface GetTokenType {
  msg: string;
  token: string;
  name: string;
}

export const getToken = async (token: string): Promise<GetTokenType | null> => {
  if (!token) return null;

  const tokenData = await fetcher(`${baseUrl}/user/token`);
  const res = await fetch(`${baseUrl}/user/token`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) return null;
  // return res;
  const data = await res.json();
  return data;
  // if (!tokenData) return null;

  // return {
  //   msg: "Você está autenticado!",
  //   token: tokenData.token,
  //   name: tokenData.name,
  // };
};
