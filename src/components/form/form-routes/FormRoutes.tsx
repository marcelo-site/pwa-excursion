"use client";

import styles from "./FormRoutes.module.css";

import { useState, useContext, useEffect } from "react";
import { CityTypeOption, handleCitys } from "../../../utils/handleCitys";
import { ExcursionContext } from "../../../contexts/ExcursionContext";

import Select from "../Select";
import { statesSigla } from "../../../utils/constants";
import Input from "../Input";

export function FormRoutes() {
  const [optCityRoutes, setOptCityRoutes] = useState<CityTypeOption[]>([]);
  const [route, setRoute] = useState({ state: "", city: "" });
  const [filter, setFilter] = useState([] as CityTypeOption[]);
  const [open, setOpen] = useState(true);
  const { handleRoutes } = useContext(ExcursionContext);

  function handleRoute() {
    if (route.city !== "" && route.state !== "") {
      handleRoutes(route);
      setRoute({ city: "", state: route.state });
    }
  }

  useEffect(() => {
    if (route.city.length > 3 || filter.length > 0) {
      setFilter(() =>
        optCityRoutes.filter((el) => {
          return el.value
            .toLocaleLowerCase()
            .includes(route.city.toLowerCase());
        })
      );

      if (filter.length === 1) {
        const test = filter[0].value.toLowerCase() === route.city.toLowerCase();
        if (test) setOpen(false);
      }

      if (route.city.length === 4) {
        setOpen(true);
      }
      // if (!open) {
      //   setOpen(true);
      // }
    }
  }, [route.city]);

  async function handleOptCitysRoutes(uf: string) {
    const citys = await handleCitys(uf);

    if (citys) {
      setOptCityRoutes(citys);
      // setRoute((prev) => ({
      //   state: prev.state,
      //   city: citys[0].value.toLowerCase(),
      // }));
    }
  }

  console.log(filter);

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
        <div className={styles.dropDow}>
          <div>
            <Input
              handleChange={(e) =>
                setRoute((prev) => ({ ...prev, city: e.target.value }))
              }
              value={route.city}
              name=""
              label="Cidade"
            />
            {/* <label htmlFor="">Cidade</label>
            <input
              type="text"
              id=""
              placeholder="Escolha uma cidade após UF"
              readOnly={route.state === "" ? true : false}
              onChange={(e) =>
                setRoute((prev) => ({ ...prev, city: e.target.value }))
              }
            /> */}
            {open && filter.length > 0 && (
              <div className={styles.containerList}>
                {/* <div>Cidadde Boa</div>
                <div>Cidadde Boa</div>
                <div>Cidadde Boa</div>
                <div>Cidadde Boa</div>
                <div>Cidadde Boa</div>
                <div>Cidadde Boa</div> */}
                {filter.map((el) => (
                  <div
                    onClick={() => {
                      setRoute((prev) => ({ ...prev, city: el.value }));
                      setOpen(false);
                    }}
                  >
                    {el.text}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        {/* <Select
          options={optCityRoutes}
          name="rota-state"
          label="Cidade"
          value={route?.city}
          textSelect={
            !optCityRoutes.length ? "Escolha uma cidade após UF" : undefined
          }
          handleChange={(e) =>
            setRoute((prev) => ({ ...prev, city: e.target.value }))
          }
        /> */}

        <div className={`${styles.button} button`} onClick={handleRoute}>
          +
        </div>
      </div>
    </div>
  );
}
