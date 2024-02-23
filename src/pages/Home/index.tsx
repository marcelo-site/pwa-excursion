import styles from "./home.module.css";
import banner from "../../trucck.jpg";

import { useContext, useEffect, useState } from "react";
import { FaBusAlt } from "react-icons/fa";
import { getCep } from "../../utils/getcep";

import Select from "../../components/form/Select";
import Input from "../../components/form/Input";
import Information from "../../components/info/Information";
import { ListRoutes } from "../../components/render-list-routes/ListRoutes";
import Address from "../../components/address/Address";
import Contact from "../../components/contact/Contact";

import { maxShowData, opt } from "./constants";
import { statesSigla } from "../../utils/constants";
import { handleCitys } from "../../utils/handleCitys";

import { ExcursionType } from "../../type/ExcursionType";

import { ExcursionContext } from "../../contexts/ExcursionContext";
import { Card } from "../../components/Card";

interface ShowDataType {
  dataMax: ExcursionType[] | [];
  dataAll: ExcursionType[] | [];
}

const showDataInit = {
  dataMax: [],
  dataAll: [],
};

export default function Home() {
  const [mode, setMode] = useState(1);
  const [search, setSearch] = useState("");
  const [cep, setCep] = useState("");
  const [route, setRoute] = useState({ state: "", city: "" });
  const [optCity, setOptCity] = useState<{ value: string; text: string }[]>([]);
  const [page, setPage] = useState(1);
  const [info, setInfo] = useState({ show: false, msg: "", danger: true });
  const [showData, setShowData] = useState<ShowDataType>(showDataInit);

  const limitPerPage = 2;

  const { excursionData, getExcursion } = useContext(ExcursionContext);

  const showInfo = (msg: string, show = true) => {
    setInfo((prev) => ({ ...prev, msg: msg, show: show }));
  };

  useEffect(() => {
    if (search.length > 2) {
      const timer = setTimeout(async () => {
        const match = excursionData.filter((el) => {
          return el.name
            .toLocaleLowerCase()
            .includes(search.toLocaleLowerCase());
        });

        if (match.length === 0) {
          setShowData(showDataInit);
          return;
        }
        setShowData(maxShowData(match, page, limitPerPage));
      }, 500);
      return () => clearTimeout(timer);
    } else if (search.length === 0) {
      setShowData(maxShowData(excursionData, page, limitPerPage));
    }
  }, [search]);

  const handleCep = async (data: string) => {
    setCep(data);
    const n = data.replace(/\D/g, "");
    if (n.length >= 8) {
      const { uf, localidade } = await getCep(n);
      setRoute(() => ({ state: uf, city: localidade }));
    }
  };

  useEffect(() => {
    (async () => {
      const { state, city } = route;
      if (state !== "" && city !== "") {
        const match = excursionData.filter((el) => {
          const match = el.routes.filter((item) => {
            const matchCity =
              item.city.toLocaleLowerCase() === city.toLocaleLowerCase();
            const matchState =
              item.state.toLocaleLowerCase() === state.toLocaleLowerCase();

            if (matchCity && matchState) {
              return el;
            }
          });

          if (match && match.length) {
            return el;
          }
        });

        if (match.length === 0) {
          setShowData(showDataInit);
          return;
        }
        setShowData(maxShowData(match, page, limitPerPage));
      }
    })();
  }, [route]);

  async function handleOptCitysRoutes(uf: string) {
    setRoute(() => ({ city: "", state: uf }));
    const citys = await handleCitys(uf);
    if (citys) setOptCity(citys);
  }

  useEffect(() => {
    if (!excursionData || !excursionData.length) {
      (async () => await getExcursion())();
    }
  }, []);

  useEffect(() => {
    if (showData.dataAll.length > 0) {
      setShowData(maxShowData(showData.dataAll, page, limitPerPage));
    } else {
      setShowData(maxShowData(excursionData, page, limitPerPage));
    }
  }, [page, excursionData]);

  useEffect(() => {
    setSearch(() => "");
    setCep(() => "");
    setRoute(() => ({ state: "", city: "" }));
  }, [mode]);

  return (
    <div className={styles.container}>
      {info.show && (
        <Information
          msg={info.msg}
          hide={() => setInfo((prev) => ({ ...prev, show: false }))}
          danger={info.danger}
        />
      )}

      <div>
        <div
          className={styles.top}
          style={{ backgroundImage: `url(${banner})` }}
        >
          <div className={`flex`}>
            <h2>
              Excurssões <br /> Santa Cruz do Capibaribe
            </h2>

            <div className={styles.search}>
              <Select
                name="select"
                options={opt}
                label="Filtrar por "
                handleChange={(e) => setMode(+e.target.value)}
              />
              <div>
                <div>
                  {mode === 1 && (
                    <Input
                      label="Nome da excurssão"
                      placeholder="Insira o nome da excurssão que deseja"
                      handleChange={(e) => setSearch(() => e.target.value)}
                      value={search}
                    />
                  )}
                  {mode === 2 && (
                    <Input
                      label="Cep"
                      placeholder="Digite um cep para consulta de excurssões disponíveis"
                      handleChange={(e) => handleCep(e.target.value)}
                      value={cep}
                    />
                  )}
                  {mode === 3 && (
                    <div className={styles.select}>
                      <Select
                        options={statesSigla}
                        name="state"
                        label="Estado"
                        value={route.state}
                        textSelect="UF"
                        handleChange={(e) =>
                          handleOptCitysRoutes(e.target.value)
                        }
                      />
                      <Select
                        options={optCity}
                        name="city"
                        label="Cidade"
                        value={route.city}
                        textSelect="Selecione uma cidade após o UF"
                        handleChange={(e) =>
                          setRoute((prev) => ({
                            ...prev,
                            city: e.target.value,
                          }))
                        }
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={`${styles.list} interface flex-column`}>
        {showData.dataAll.length > 0 ? (
          <>
            {showData.dataMax.map((item, i) => (
              <Card data={item} index={i} key={item._id} />
            ))}
          </>
        ) : (
          <div style={{ fontWeight: 500 }}>
            Sem resultados para essa pesquisa.
          </div>
        )}
      </div>
      <hr />
      <div className="flex">
        {showData.dataMax.length < showData.dataAll.length && (
          <button
            className="button"
            type="button"
            onClick={() => setPage((prev) => prev + 1)}
          >
            Ver Mais
          </button>
        )}
      </div>
    </div>
  );
}
