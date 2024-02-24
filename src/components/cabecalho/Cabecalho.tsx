import styles from "./Cabecalho.module.css";

import { useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { AuthContext } from "../../contexts/AuthContexts";
import { MdHome } from "react-icons/md";
import { IoMdPerson } from "react-icons/io";
import { BsPersonVcard } from "react-icons/bs";
import { TbLogout } from "react-icons/tb";
import { MdDocumentScanner } from "react-icons/md";
import { ExcursionContext } from "../../contexts/ExcursionContext";

export default function Cabecalho() {
  const { pathname } = useLocation();
  const { handleAutenticated, user, autenticated } = useContext(AuthContext);
  const { excursionData } = useContext(ExcursionContext);

  const even = (element: any) => element.name === user?.name;

  const create = excursionData.some(even);
  // console.log(create);

  const logout = () => handleAutenticated(false);

  return (
    <>
      <div className={`${styles.top} flex`}>Excurssões</div>
      <header>
        <nav className={`${styles.container} flex`}>
          <ul className="flex">
            <li className={`${pathname === "/" ? styles.active : ""}`}>
              <Link className="flex" to="/">
                <MdHome />
                Home
              </Link>
            </li>
            {!autenticated && (
              <li
                className={`${
                  pathname.includes("/login") ||
                  pathname.includes("/register-user")
                    ? styles.active
                    : ""
                }`}
              >
                <Link className="flex" to="/login">
                  <IoMdPerson />
                  Login
                </Link>
              </li>
            )}

            {!create && (
              <li
                className={pathname.includes("register") ? styles.active : ""}
              >
                <Link className="flex" to="/register">
                  <MdDocumentScanner />
                  Cadastrar
                </Link>
              </li>
            )}

            {autenticated && (
              <>
                <li
                  className={pathname.includes("/perfil") ? styles.active : ""}
                >
                  {create && (
                    <Link to="/perfil" className="flex">
                      <BsPersonVcard />
                      Perfil
                    </Link>
                  )}
                </li>
                <li className={styles.logout}>
                  <button className="flex" type="button" onClick={logout}>
                    <TbLogout />
                    Sair
                  </button>
                </li>
              </>
            )}
          </ul>
        </nav>
      </header>
    </>
  );
}
