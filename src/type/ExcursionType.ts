import { RoutesType } from "./RoutesType";

export interface ExcursionType {
  _id?: string;
  name: string;
  password?: string;
  is_moda_center: boolean;
  address: {
    setor?: string;
    vaga?: string;
    road?: string;
    number?: string;
    bairro?: string;
    complement?: string;
  };
  routes: RoutesType[];
  phone: string;
  is_phone_whatsapp: boolean;
  phone_2?: string;
  is_phone_2_whatsapp?: boolean;
}
export interface ExcursionEditType {
  _id?: string;
  name: string;
  password?: string;
  is_moda_center: boolean;
  address: {
    setor?: string;
    vaga?: string;
    road?: string;
    number?: string;
    bairro?: string;
    complement?: string;
  };
  phone: string;
  is_phone_whatsapp: boolean;
  phone_2?: string;
  is_phone_2_whatsapp?: boolean;
}
