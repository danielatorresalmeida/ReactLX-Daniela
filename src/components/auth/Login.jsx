
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ButtonComponent from "../common/ButtonComponent";

export default function Login() {
  const [myName, setName] = useState();
  const navigate = useNavigate();

  function hello(name) {
    setName(name);
    alert(`Hello ${name}`);
  }

  function handleSubmit(event) {
    event.preventDefault();
    navigate("/dashboard");
  }

  return (
    <form className="login-panel mx-auto" onSubmit={handleSubmit}>
      <div className="row g-3 text-start mb-3">
        <div className="col-12 col-sm-6">
          <label className="form-label" htmlFor="email">
            Email
          </label>
          <input
            className="form-control"
            id="email"
            type="email"
            autoComplete="email"
          />
        </div>

        <div className="col-12 col-sm-6">
          <label className="form-label" htmlFor="password">
            Password
          </label>
          <input
            className="form-control"
            id="password"
            type="password"
            autoComplete="current-password"
          />
        </div>
      </div>

      <div className="d-flex justify-content-center gap-2">
        <ButtonComponent
          isActive={myName === "Daniela"}
          functionForClick={() => hello("Daniela")}
        >
          Login
        </ButtonComponent>

        <button type="submit" className="btn btn-primary">
          Entrar
        </button>
      </div>
    </form>
  );
}
