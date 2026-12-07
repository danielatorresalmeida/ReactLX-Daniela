import { Link } from "react-router-dom";

export default function Homepage() {
  return (
    <main className="py-4">
      <h1>As minhas funcionalidades</h1>

      <div className="list-group mt-4">
        <Link to="/courses" className="list-group-item list-group-item-action">
          Cursos
        </Link>

        <Link to="/shopping-list" className="list-group-item list-group-item-action">
          Lista de compras
        </Link>

        <Link to="/christmas-gifts" className="list-group-item list-group-item-action">
          Prendas de Natal
        </Link>
      </div>
    </main>
  );
}
