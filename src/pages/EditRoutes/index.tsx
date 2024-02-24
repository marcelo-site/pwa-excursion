import styles from "./editroutes.module.css";

import { useContext, useEffect, useState } from "react";
import { FormRoutes } from "../../components/form/form-routes/FormRoutes";
import { ListRoutes } from "../../components/render-list-routes/ListRoutes";
import { ExcursionContext } from "../../contexts/ExcursionContext";
import { RoutesType } from "../../type/RoutesType";

const user = {
  name: "Francisco",
};

export const EditRoutesPage = () => {
  const { routes, excursionData, getExcursion } = useContext(ExcursionContext);
  const [routesProfile, setRoutesProfile] = useState<RoutesType[] | null>(null);

  const removeRoute = (index: number) => {
    if (routesProfile) {
      const arr = [...routesProfile];
      arr.splice(index, 1);
      setRoutesProfile(arr);
    }
  };

  useEffect(() => {
    if (excursionData.length === 0) {
      (async () => await getExcursion())();
    }
    const filter = excursionData.filter((item) => {
      return item.name.toLowerCase() === user.name.toLowerCase();
    });

    if (filter.length > 0) {
      setRoutesProfile(() => filter[0].routes);
    }
  }, [excursionData]);

  useEffect(() => {
    if (routesProfile !== null) {
      setRoutesProfile(() => [...routesProfile, routes[routes.length - 1]]);
    }
  }, [routes]);

  return (
    <div className="form_control">
      <FormRoutes />
      <>
        {routesProfile && routesProfile.length > 0 ? (
          <ListRoutes
            routes={routesProfile}
            removeRoute={(i) => removeRoute(i)}
          />
        ) : (
          <div style={{ padding: 20 }}>
            Adicione rotas escolhendo uma uf(estado), escolha uma das cidades do
            campo ao lado, depois clique botão {' "+"'}, repita a operação
            quantas vezes for nescessária.
          </div>
        )}
      </>
      <div className={styles.button}>
        <button className="button">Editar</button>
      </div>
    </div>
  );
};
