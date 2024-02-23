import { ExcursionType } from "../../type/ExcursionType";
import { getCep } from "../../utils/getcep";

export const opt = [
  {
    value: 0,
    text: "Nenhum Filtro",
  },
  {
    value: 1,
    text: "Nome da Excurssão",
  },
  {
    value: 2,
    text: "Cep",
  },

  {
    value: 3,
    text: "Cidade",
  },
];

const msg = "Olá, encontrei seu contato na internet.";

export const textUrl = encodeURIComponent(msg);

export const maxShowData = (
  data: ExcursionType[],
  page: number,
  limitPerPage: number
) => {
  const value = data.filter((el, i) => {
    if (i < limitPerPage * page) return el;
  });

  return {
    dataMax: value,
    dataAll: data,
  };
};

// export const handleCep = async (data: string) => {
//   // setCep(data);
//   const n = data.replace(/\D/g, "");
//   if (n.length >= 8) {
//     const { uf, localidade } = await getCep(n);
//     return { state: uf, city: localidade };
//   }
// };
