import styles from "./edit.module.css";

import { EditProfile } from "../EditProfile";
import { EditRoutesPage } from "../EditRoutes";
import { useState } from "react";

export const Edit = () => {
  const [step, setStep] = useState(1);

  return (
    <div className={styles.container}>
      <div className={styles.tab}>
        <button
          type="button"
          className={step === 1 ? styles.active : ""}
          onClick={() => setStep(1)}
        >
          Perfil
        </button>
        <button
          type="button"
          className={step === 2 ? styles.active : ""}
          onClick={() => setStep(2)}
        >
          Rotas
        </button>
      </div>
      {step === 1 ? <EditProfile /> : <EditRoutesPage />}
    </div>
  );
};
