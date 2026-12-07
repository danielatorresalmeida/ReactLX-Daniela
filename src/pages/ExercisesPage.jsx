
import { useState } from "react";
import heroImg from "../assets/hero.png";
import reactLogo from "../assets/react.svg";
import viteLogo from "../assets/vite.svg";

import PageHeader from "../components/common/PageHeader";
import Discount from "../components/exercises/Discount";
import Delete from "../components/exercises/Delete";

export default function ExercisesPage() {
  const [count, setCount] = useState(0);

  return (
    <>
      <PageHeader title="Exercícios" />

      <div className="row g-3">
        <div className="col-12 col-md-6">
          <section className="exercise h-100">
            <h2>Aplicar desconto</h2>
            <Discount />
          </section>
        </div>

        <div className="col-12 col-md-6">
          <section className="exercise h-100">
            <h2>Aviso de eliminação</h2>
            <Delete />
          </section>
        </div>
      </div>

      <section id="center">
        <div className="hero">
          <img
            src={heroImg}
            className="base"
            width="170"
            height="179"
            alt=""
          />
          <img
            src={reactLogo}
            className="framework"
            alt="React logo"
          />
          <img
            src={viteLogo}
            className="vite"
            alt="Vite logo"
          />
        </div>

        <h2>Vamos começar React em SD</h2>

        <button
          type="button"
          className="counter"
          onClick={() => setCount((prev) => prev + 1)}
        >
          Count is {count}
        </button>
      </section>
    </>
  );
}
