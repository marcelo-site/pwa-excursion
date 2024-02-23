export const getCep = async (cep: string) => {
  const url = `https://viacep.com.br/ws/${cep}/json/`;
  const res = await fetch(url, {
    headers: {
      "Content-type": "application/json",
    },
  });
  const data = res.json();
  return data;
};
