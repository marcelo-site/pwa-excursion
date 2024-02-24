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
  message: string;
}

export const siginRequest = async (
  param: SiginType
): Promise<UserToken | null> => {
  const { pathEnd, name, password } = param;

  const res = await fetch(`${baseUrl}/user/${pathEnd}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name, password }),
  });
  if (!res) return null;

  const json = await res.json();

  const { data } = json;
  return {
    token: data.token,
    excursion_id: data.excursion_id,
    name: data.name,
    message: data.message,
  };
};

interface GetTokenType {
  msg: string;
  token: string;
  name: string;
}

export const getToken = async (token: string): Promise<GetTokenType | null> => {
  if (!token) return null;
  const res = await fetch(`${baseUrl}/user/token`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) return null;

  const data = await res.json();
  return data;
};
