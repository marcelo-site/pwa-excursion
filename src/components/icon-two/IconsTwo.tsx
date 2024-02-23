import styles from "./IconsTwo.module.css";

import { FiChevronsRight } from "react-icons/fi";
import { BsTruck } from "react-icons/bs";
import { IoTrailSign } from "react-icons/io5";

interface iconsTwoProps {
  step: number;
  handleStep: (data: number) => void;
}

export default function IconsTwo({ step, handleStep }: iconsTwoProps) {
  return (
    <div className={`flex ${styles.icons}`}>
      <div
        onClick={() => handleStep(1)}
        className={`flex-column ${step === 1 && styles.active}`}
      >
        <BsTruck />
        <p>Indentificação</p>
      </div>
      <div>
        <FiChevronsRight />
      </div>
      <div
        onClick={() => handleStep(2)}
        className={`flex-column ${step === 2 && styles.active}`}
      >
        <IoTrailSign />
        <p>Suas Rotas</p>
      </div>
    </div>
  );
}
