import styles from "./RegisterExcursion.module.css";
import { useState, useContext } from "react";
import Information from "../../components/info/Information";
import { FormExcursion } from "../../components/form-excursion/FormExcursion";
import { FormRoutes } from "../../components/form/form-routes/FormRoutes";
import { ListRoutes } from "../../components/render-list-routes/ListRoutes";
import IconsTwo from "../../components/icon-two/IconsTwo";

import { ExcursionContext } from "../../contexts/ExcursionContext";
import { AuthContext } from "../../contexts/AuthContexts";
import { Link } from "react-router-dom";

export function RegisterExcursion() {
  const { routes, removeRoute } = useContext(ExcursionContext);
  const { autenticated } = useContext(AuthContext);
  const [step, setStep] = useState(1);
  const [info, setInfo] = useState({ show: false, msg: "", danger: true });

  const handleInfo = (msg: string) => {
    setInfo((prev) => ({ ...prev, show: true, msg }));
  };

  return (
    <div className={`${styles.container} flex`}>
      {autenticated ? (
        <div>
          <h2>Cadastre sua Excurssão/Transportadora</h2>

          <p style={{ fontSize: "0.9em" }}>
            Disponível para excursões/tranportadora com rota em santa cruz do
            capibaribe.
          </p>
          {info.show && (
            <Information
              msg={info.msg}
              hide={() => setInfo((prev) => ({ ...prev, show: false }))}
              danger={info.danger}
            />
          )}
          <IconsTwo step={step} handleStep={(n) => setStep(n)} />
          <div>
            {/* {step === 1 ? ( */}
            {step === 1 ? (
              <FormExcursion handleEstep={setStep} />
            ) : (
              <>
                <FormRoutes />

                <div className={`${styles.container_list}`}>
                  {routes.length > 0 ? (
                    <ListRoutes
                      routes={routes}
                      removeRoute={(i) => removeRoute(i)}
                    />
                  ) : (
                    <div style={{ padding: 20 }}>
                      Adicione rotas escolhendo uma uf(estado), escolha uma das
                      cidades do campo ao lado, depois clique botão {' "+"'},
                      repita a operação quantas vezes for nescessária.
                    </div>
                  )}
                </div>
              </>
            )}

            {step === 2 && (
              <div className={`${styles.start} flex`}>
                <button
                  className="button"
                  type="button"
                  onClick={() => setStep(1)}
                >
                  &lt; Voltar
                </button>
                <input className="button" type="submit" value="Cadastrar" />
              </div>
            )}
          </div>
        </div>
      ) : (
        <div>
          Antes de Cadastrar uma excursão/transportadora{" "}
          <Link to="/login">Cadastre um usuário aqui</Link>
        </div>
      )}
    </div>
  );
}
