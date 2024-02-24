import styles from "./login.module.css";

import { ChangeEvent, useState, useContext } from "react";
import { Navigate } from "react-router-dom";

import { ContainerForm } from "../../components/form/ContainerForm";
import Input from "../../components/form/Input";
import { AuthContext } from "../../contexts/AuthContexts";
import { ExcursionContext } from "../../contexts/ExcursionContext";
import { ExcursionToForm } from "../../utils/normalize";

export default function Login() {
  const [profile, setProfile] = useState({ name: "", password: "" });
  const [signin, setSignin] = useState(true);
  const { hanldleUser, user, autenticated } = useContext(AuthContext);
  const { handleExcursion, excursionData } = useContext(ExcursionContext);

  const handleSubmit = async (e: ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { name, password } = profile;
    if (!!name && !!password) {
      await hanldleUser({
        pathEnd: signin ? "login" : "register",
        name,
        password,
      });

      if (user) {
        const profile = excursionData.filter(
          (excursion) => excursion.name === user.name
        );
        handleExcursion(ExcursionToForm(profile[0]));
      }
    } else {
    }
  };

  return !autenticated ? (
    <div className={styles.container}>
      <ContainerForm
        handleSubmit={handleSubmit}
        texBtn={signin ? "Login" : "Cadastrar"}
      >
        <h3>{signin ? "Faça Login" : "Cadastre-se"}</h3>
        <Input
          label="Nome da Excursão"
          handleChange={(e) =>
            setProfile((prev) => ({ ...prev, name: e.target.value }))
          }
          name="name"
          value={profile.name}
        />
        <Input
          label="Senha"
          handleChange={(e) =>
            setProfile((prev) => ({ ...prev, password: e.target.value }))
          }
          type="password"
          name="pasword"
          value={profile.password}
        />

        <div>
          <p>
            Ainda não tem uma conta?{" "}
            <button
              type="button"
              onClick={() => setSignin((prev) => !prev)}
              className={styles.button}
            >
              Clique Aqui.
            </button>
          </p>
        </div>
      </ContainerForm>
    </div>
  ) : (
    <Navigate to="/" replace={true} />
  );
}
