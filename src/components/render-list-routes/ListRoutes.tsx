import styles from "./ListRoutes.module.css";

import { FaRegTrashAlt } from "react-icons/fa";

interface ListRoutesProps {
  routes: { id?: string | number; state: string; city: string }[];
  removeRoute?: (data: number) => void;
}

export function ListRoutes({ routes, removeRoute }: ListRoutesProps) {
  return (
    <div className={styles.container}>
      <div className="list_routes">
        {routes.map((route, i) => (
          <div
            key={route.city + i}
            className={removeRoute ? styles.remove : ""}
          >
            <div>
              <span className="b-600">Estado: </span> {route.state}
            </div>
            <div>
              <span className="b-600">Cidade: </span>
              <span className="uper">{route.city}</span>
            </div>

            {removeRoute && (
              <div className="remove" onClick={() => removeRoute(i)}>
                <FaRegTrashAlt />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
