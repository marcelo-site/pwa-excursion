export interface CityTypeOption {
  value: string;
  text: string;
}

async function handleCitys(uf: string): Promise<CityTypeOption[] | null> {
  const url = `https://servicodados.ibge.gov.br/api/v1/localidades/estados/${uf}/municipios`;
  const data = await fetch(url);
  if (!data.ok) return null;
  const municipios = await data.json();
  const optCitys = municipios.map((item: { nome: any }) => {
    return {
      value: item.nome.toLowerCase(),
      text: item.nome,
    };
  });
  return optCitys;
}

export { handleCitys };
