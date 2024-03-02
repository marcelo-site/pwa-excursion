import styles from "./FormRoutes.module.css";

import { useState, useContext, useEffect } from "react";

import { CityTypeOption, handleCitys } from "../../../utils/handleCitys";
import { ExcursionContext } from "../../../contexts/ExcursionContext";
import Select from "../Select";
import { statesSigla } from "../../../utils/constants";
import { Combobox } from "../ComboBox";

export function FormRoutes() {
  const [optCityRoutes, setOptCityRoutes] = useState<CityTypeOption[]>([]);
  const [route, setRoute] = useState({ state: "", city: "" });

  const { handleRoutes } = useContext(ExcursionContext);

  function handleRoute() {
    if (route.city !== "" && route.state !== "") {
      handleRoutes(route);
      setRoute({ city: "", state: route.state });
    }
  }

  async function handleOptCitysRoutes(uf: string) {
    const citys = await handleCitys(uf);

    if (citys) setOptCityRoutes(citys);
  }

  return (
    <div className={styles.container}>
      <h3>Rotas da sua excurssão</h3>
      <div className={styles.routes}>
        <Select
          options={statesSigla}
          name="rota-state"
          label="Estado"
          value={route?.state}
          textSelect="UF"
          handleChange={(e) => {
            handleOptCitysRoutes(e.target.value);
            setRoute((prev) => ({ ...prev, state: e.target.value }));
          }}
        />
        <Combobox
          handleValue={(data) => setRoute((prev) => ({ ...prev, city: data }))}
          input=""
          value={optCityRoutes}
          label="Cidede"
        />

        <div className={`${styles.button} button`} onClick={handleRoute}>
          +
        </div>
      </div>
    </div>
  );
}
