import PageHeader from "../components/common/PageHeader";
import FirstComponent from "../components/learning/FirstComponent";
import MainGoal from "../components/learning/MainGoal";
import CourseGoal from "../components/learning/CourseGoal";
import CardBox from "../components/learning/cards/CardBox";
import { goals, cGoalsData } from "../data/ourData";

export default function ContentPage() {
  return (
    <>
      <PageHeader title="Conteúdos" />
      <section className="exercise">
        <h2>Primeiro componente</h2>
        <FirstComponent />
      </section>
      <section className="exercise">
        <h2>Objetivos de aprendizagem</h2>
        <MainGoal goal={goals[0]} />
        <MainGoal goal={goals[1]} />
        <MainGoal goal={goals[2]} />
      </section>
      <CourseGoal {...cGoalsData} />
      <section className="exercise">
        <h2>Conceitos fundamentais de React</h2>
        <CardBox />
      </section>
    </>
  );
}
