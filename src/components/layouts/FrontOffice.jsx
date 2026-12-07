import { Link, Outlet } from "react-router-dom";

export default function FrontOffice() {
  return (
    <>
      <nav className="nav justify-content-center border-bottom pb-3">
        <Link className="nav-link" to="/">Início</Link>
        <Link className="nav-link" to="/content">Conteúdos</Link>
        <Link className="nav-link" to="/exercises">Exercícios</Link>
        <Link className="nav-link" to="/contacts">Contactos</Link>
        <Link className="nav-link" to="/user/Daniela">Utilizador</Link>
        <Link className="nav-link" to="/login">Login</Link>
      </nav>

      <Outlet />

      <footer className="border-top py-3 mt-auto small">
        Daniela Torres Almeida | CESAE Digital
      </footer>
    </>
  );
}
