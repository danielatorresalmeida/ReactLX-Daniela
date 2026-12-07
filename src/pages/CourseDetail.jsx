import { useParams } from "react-router-dom";

export default function CourseDetail() {
  // Parâmetro necessário para identificar o curso.
  let { name } = useParams();

  console.log(name);

  return (
    <>
      <p>Nome do Curso:</p>
      <p>Regime:</p>
      <p>Conteúdo:</p>
    </>
  );
}