import "./CourseGoal.css";
import ButtonComponent from "../common/ButtonComponent";
import { useState } from "react";
import { EXAMPLES } from "../../data/coreConcepts";

export default function CourseGoal({
  title = "Software Engineering",
  description,
}) {
  const [myCourse, setMyCourse] = useState();

  function handleClick(message) {
    setMyCourse(message);
  }

  // Diapositivo 16: conteúdo condicional guardado numa variável.
  let tabContent = <p>Selecciona uma opção:</p>;

  if (myCourse) {
    tabContent = (
      <div>
        <p>{EXAMPLES[myCourse].title}</p>
        <p>{EXAMPLES[myCourse].description}</p>
        <pre className="example-code">
          <code>{EXAMPLES[myCourse].code}</code>
        </pre>
      </div>
    );
  }

  return (
    <div className="course-goal">
      <h2>{title}</h2>
      <p>{description}</p>
      <menu>
        <ButtonComponent
          isActive={myCourse === "jsx"}
          functionForClick={() => handleClick("jsx")}
        >
          JSX
        </ButtonComponent>
        <ButtonComponent
          isActive={myCourse === "props"}
          functionForClick={() => handleClick("props")}
        >
          Props
        </ButtonComponent>
        <ButtonComponent
          isActive={myCourse === "state"}
          functionForClick={() => handleClick("state")}
        >
          State
        </ButtonComponent>
      </menu>
      <div>{tabContent}</div>
    </div>
  );
}
