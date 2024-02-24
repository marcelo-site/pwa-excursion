import { FieldType as ExcursionTypeForm } from "../components/form-excursion/validation";
import { ExcursionType } from "../type/ExcursionType";

export const ExcursionToForm = (dataExc: ExcursionTypeForm) => {
  const {
    is_moda_center,
    phone,
    is_phone_whatsapp,
    phone_2,
    is_phone_2_whatsapp,
  } = dataExc;
  const obj = {
    is_moda_center,
    phone,
    is_phone_whatsapp,
    phone_2,
    is_phone_2_whatsapp,
  };

  if (is_moda_center) {
    return {
      ...obj,
      address: {
        vaga: dataExc.vaga,
        setor: dataExc.setor,
      },
    };
  } else {
    const endereco = {
      road: dataExc.road,
      number: dataExc.number,
      bairro: dataExc.bairro,
    };
    if (!!dataExc.complement) {
      // @ts-ignore
      endereco.complement = address.complement;
    }
    return { ...obj, address: endereco };
  }
};

export const ExcursionToData = (data: ExcursionType) => {
  const {
    address,
    is_moda_center,
    is_phone_whatsapp,
    name,
    phone,
    routes,
    _id,
    is_phone_2_whatsapp,
    password,
    phone_2,
  } = data;

  return {
    is_moda_center,
    is_phone_whatsapp,
    name,
    phone,
    routes,
    _id,
    is_phone_2_whatsapp,
    password,
    phone_2,
    number: address.number,
    bairro: address.bairro,
    road: address.road,
    setor: address.setor,
    vaga: address.vaga,
    coplement: address.complement,
  };
};
