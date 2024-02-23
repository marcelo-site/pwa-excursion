export interface ExcursionType {
  name: string;
  password: string;
  is_moda_center: boolean;
  address: {
    setor?: string;
    vaga?: string;
    road?: string;
    number?: string;
    bairro?: string;
    complement?: string;
  };

  routes: { state: string; city: string }[];
  phone: string;
  is_phone_whatsapp: boolean;
  phone_2?: string;
  is_phone_2_whatsapp?: boolean;
}

export const excursionInit = {
  name: "",
  password: "",
  is_moda_center: true,
  address: {
    setor: "",
    vaga: "",
    road: "",
    number: "",
    bairro: "",
    complement: "",
  },
  routes: [],
  phone: "",
  is_phone_whatsapp: true,
  phone_2: "",
  is_phone_2_whatsapp: true,
};
