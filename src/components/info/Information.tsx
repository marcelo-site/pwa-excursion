import styles from "./Information.module.css";
import { IoWarningOutline } from "react-icons/io5";
import { FaInfoCircle } from "react-icons/fa";

interface InformationProps {
  msg: string;
  danger: boolean;
  hide: () => void;
}

export default function Information(props: InformationProps) {
  const danger = props.danger;
  return (
    <div
      className={`flex ${styles.container} ${
        danger ? styles.danger : styles.info
      }`}
    >
      <span className={styles.exit} onClick={props.hide}>
        X
      </span>
      <div
        className={`flex ${styles.icon} ${
          danger ? styles.danger : styles.info
        }`}
      >
        {danger ? <IoWarningOutline /> : <FaInfoCircle />}
      </div>
      <div className={styles.message}>
        <p>{props.msg}</p>
      </div>
    </div>
  );
}
