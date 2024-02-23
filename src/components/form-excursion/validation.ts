import * as yup from "yup";

export const schema = yup.object().shape({
  // name: yup.string().required("nome é obrigatório!"),
  // password: yup.string().required("nome é obrigatório!"),
  is_moda_center: yup.boolean().default(true),
  vaga: yup
    .string()
    .when("is_moda_center", (is_moda_center, field) =>
      is_moda_center ? field.required("Vaga é obrigatório!") : field
    ),
  setor: yup
    .string()
    .when("is_moda_center", (is_moda_center, field) =>
      is_moda_center ? field.required("Setor é obrigatório!") : field
    ),
  road: yup
    .string()
    .when("is_moda_center", (is_moda_center, field) =>
      !is_moda_center ? field.required("Rua é obrigatório!") : field
    ),
  number: yup
    .string()
    .when("is_moda_center", (is_moda_center, field) =>
      !is_moda_center ? field.required("Número é obrigatório!") : field
    ),
  bairro: yup
    .string()
    .when("is_moda_center", (is_moda_center, field) =>
      !is_moda_center ? field.required("Bairro  é obrigatório!") : field
    ),
  complement: yup.string(),
  phone: yup.string().required("Número de telefone é obrigatorio"),
  is_phone_whatsapp: yup.boolean(),
  phone_2: yup.string(),
  is_phone_2_whatsapp: yup.boolean(),
});

export type FieldType = yup.InferType<typeof schema>;
