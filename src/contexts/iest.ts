// const handleSubmit = async (e: ChangeEvent<HTMLFormElement>) => {
//   e.preventDefault();
//   if (excursion.is_moda_center && excursion.address.setor === "0") {
//     return handleInfo("Escolha um setor!");
//   }
//   if (excursion.routes.length === 0) {
//     setInfo((prev) => ({ ...prev, show: true, msg: "Dados incompletos!" }));
//     return;
//   }
//   const url = process.env.NEXT_PUBLIC_API + "/register";

//   const {
//     name,
//     password,
//     is_moda_center,
//     address,
//     routes,
//     phone,
//     is_phone_whatsapp,
//     phone_2,
//     is_phone_2_whatsapp,
//   } = excursion;
//   const obj = {
//     name,
//     password,
//     is_moda_center,
//     routes,
//     phone,
//     is_phone_whatsapp,
//     phone_2,
//     is_phone_2_whatsapp,
//   };
//   let data = {};
//   if (is_moda_center) {
//     data = {
//       ...obj,
//       address: {
//         vaga: address.vaga,
//         setor: address.setor,
//       },
//     };
//   } else {
//     const endereco = {
//       road: address.road,
//       number: address.number,
//       bairro: address.bairro,
//     };
//     if (!!address.complement) {
//       //@ts-ignore
//       endereco.complement = address.complement;
//     }
//     data = { ...obj, address: endereco };
//   }

//   const res = await fetch(url, {
//     method: "POST",
//     headers: {
//       "Content-type": "application/json",
//     },
//     body: JSON.stringify(data),
//   });
//   const json = await res.json();
//   console.log(json);
// };
export const a = "";
