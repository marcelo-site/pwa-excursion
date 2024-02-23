import styles from "./Contact.module.css";

import { Link } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";

interface ContactProps {
  phone: string;
  textUrl: string;
  style?: string;
}

export default function Contact({ phone, textUrl, style }: ContactProps) {
  return (
    <div className={`${styles.contact} ${style}`}>
      <div>
        <span className="b-500">Contato: </span>
        {phone.split("").map((item: string, i: number) => {
          if (i === 0) return "(" + item;
          else if (i === 1) return item + ") ";
          else if (i === 6) return item + "-";
          else return item;
        })}
      </div>
      <Link
        to={`https://wa.me/55${phone}?text=${textUrl}`}
        target="_blank"
        className="button"
      >
        Conversar <FaWhatsapp />
      </Link>
    </div>
  );
}
