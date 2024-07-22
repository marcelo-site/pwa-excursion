import { ExcursionType } from "../../type/ExcursionType";

export const opt = [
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
    if (i < limitPerPage * page) return true;
    return false;
  });

  return {
    dataMax: value,
    dataAll: data,
  };
};

export const showDataInit = {
  dataMax: [],
  dataAll: [],
};
