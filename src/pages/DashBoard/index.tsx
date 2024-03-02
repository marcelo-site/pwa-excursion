import { Link, Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import Cabecalho from "../../components/cabecalho/Cabecalho";

import styles from "./dashboard.module.css";

export const DashBoard = () => {
  const [prompt, setPrompt] = useState<any>(null);
  useEffect(() => {
    window.addEventListener("beforeinstallprompt", (e: any) => {
      setPrompt(e);
    });
  }, []);

  const install = () => {
    prompt.prompt();
    prompt.userChoice.then((choiceResult: string) => {
      if (choiceResult === "accepted") {
        console.log("app instalado!");
      } else {
        console.log("app não instalado!");
      }
    });
  };

  return (
    <div>
      <Cabecalho />
      <main>
        {prompt && (
          <div className={`${styles.install}`}>
            <button className="button" onClick={install}>
              Instalar App
            </button>
          </div>
        )}
        <div>
          <Outlet />
        </div>
      </main>
      <footer className="flex">
        <div>
          Feito por{" "}
          <Link to="#" target="_blank">
            Marcelo
          </Link>{" "}
          |{" "}
        </div>
        <span style={{ fontStyle: "italic" }}>copyright &copy;</span> todos os
        direitos reservados ao autor.
      </footer>
    </div>
  );
};
