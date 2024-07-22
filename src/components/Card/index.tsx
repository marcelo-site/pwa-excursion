import styles from "./card.module.css";

import { ListRoutes } from "../render-list-routes/ListRoutes";
import { ExcursionType } from "../../type/ExcursionType";
import { FaBusAlt } from "react-icons/fa";
import Contact from "../contact/Contact";
import Address from "../address/Address";

interface CardProps {
  data: ExcursionType;
  index: number;
}

export const Card = ({ data, index }: CardProps) => {
  return (
    <div
      className={`${styles.container} ${index !== 0 ? styles.animate : ""} "animateCard"`}
    >
      <h3 className={styles.name_excurssion}>
        {data.name} <FaBusAlt />
      </h3>
      <Contact phone={data.phone} textUrl="" style={styles.contact} />

      <div className={styles.addres}>
        <Address is_moda_center={data.is_moda_center} address={data.address} />
      </div>

      <h4
        onClick={(e) => {
          const el = document.querySelectorAll("[data-routes]");
          el[index].classList.toggle("none");
          const title = document.querySelectorAll(
            "." + styles.container + " h4"
          );
          title[index].classList.toggle(styles.active);
        }}
        className={styles.inactive}
      >
        Rotas
      </h4>
      <div data-routes className="routes none">
        <ListRoutes routes={data.routes} />
      </div>
    </div>
  );
};
