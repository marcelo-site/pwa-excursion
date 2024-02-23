import styles from "./Buttons.module.css";

interface ButtonsProps {
  checkActive: boolean;
  check: string | "";
  handleClick: (check: string, data: boolean) => void;
}
export function ButtonsTrueFalse({
  checkActive,
  handleClick,
  check,
}: ButtonsProps) {
  return (
    <div className={styles.buttons}>
      <button
        className={checkActive === true ? styles.active : ""}
        type="button"
        onClick={() => handleClick(check, true)}
      >
        Sim
      </button>
      <button
        className={checkActive === false ? styles.active : ""}
        type="button"
        onClick={() => handleClick(check, false)}
      >
        Não
      </button>
    </div>
  );
}
