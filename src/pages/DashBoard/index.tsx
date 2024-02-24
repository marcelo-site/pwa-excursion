import { Link, Outlet } from "react-router-dom";
import Cabecalho from "../../components/cabecalho/Cabecalho";

export const DashBoard = () => {
  return (
    <div>
      <Cabecalho />
      <main>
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
