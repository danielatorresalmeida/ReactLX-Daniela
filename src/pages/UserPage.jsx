import { useParams } from "react-router-dom";
import PageHeader from "../components/common/PageHeader";

export default function UserPage() {
  const { name } = useParams();

  return (
    <>
      <PageHeader title="Utilizador" />

      <section className="exercise">
        <h2>O meu user é o: {name}</h2>
      </section>
    </>
  );
}