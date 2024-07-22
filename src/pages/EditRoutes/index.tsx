import styles from "./editroutes.module.css";

import { useEffect, useState } from "react";
import { FormRoutes } from "../../components/form/form-routes/FormRoutes";
import { ListRoutes } from "../../components/render-list-routes/ListRoutes";
import { RoutesType } from "../../type/RoutesType";
import { useExcursion } from "../../hooks/useExcursion";

const user = {
  name: "Francisco",
};

export const EditRoutesPage = () => {
  const { routes, excursionData } = useExcursion();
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
      const filter = excursionData.filter((item) => {
        return item.name.toLowerCase() === user.name.toLowerCase();
      });

      if (filter.length > 0) {
        setRoutesProfile(() => filter[0].routes);
      }
    }
  }, [excursionData]);

  useEffect(() => {
    if (routesProfile !== null) {
      setRoutesProfile(() => [...routesProfile, routes[routes.length - 1]]);
    }
  }, [routes, routesProfile]);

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
