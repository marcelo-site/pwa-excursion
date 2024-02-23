import styles from "./Cabecalho.module.css";

import { useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { AuthContext } from "../../contexts/AuthContexts";

export default function Cabecalho() {
  const { pathname } = useLocation();
  const { handleAutenticated, user } = useContext(AuthContext);

  const logout = () => handleAutenticated(false);

  return (
    <header>
      <nav className={`${styles.container} flex`}>
        <ul className="flex">
          <li className={pathname === "/" ? styles.active : ""}>
            <Link to="/">Home</Link>
          </li>
          <li
            className={
              pathname.includes("/login") || pathname.includes("/register-user")
                ? styles.active
                : ""
            }
          >
            <Link to="/login">Login</Link>
          </li>

          {user ? (
            <>
              <li
                className={pathname.includes("excursion") ? styles.active : ""}
              >
                <Link to={`/excursion/${user.excursion_id}`}>Perfil</Link>
              </li>
              <li className={styles.logout}>
                <button type="button" onClick={logout}>
                  Sair
                </button>
              </li>
            </>
          ) : (
            <li className={pathname.includes("register") ? styles.active : ""}>
              <Link to="/register">Cadastrar</Link>
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
}
