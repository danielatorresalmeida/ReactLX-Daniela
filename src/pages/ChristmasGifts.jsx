import { useState } from "react";
import ButtonComponent from "../components/common/ButtonComponent";
import PageHeader from "../components/common/PageHeader";
import GiftItem from "../components/christmas/GiftItem";
import { CHRISTMAS_GIFTS } from "../data/christmasGifts";

export default function ChristmasGifts() {
  const [responsible, setResponsible] = useState();

  // Inicialmente, nenhuma lista é apresentada.
  let content = <p>Seleciona um responsável.</p>;

  if (!Array.isArray(CHRISTMAS_GIFTS)) {
    content = <p>Erro ao carregar as prendas.</p>;
  } else if (responsible) {
    const gifts = CHRISTMAS_GIFTS.filter(
      (gift) => gift.responsible === responsible
    );

    content = gifts.length === 0 ? (
      <p>Não existem prendas atribuídas a {responsible}.</p>
    ) : (
      <ul className="list-group text-start">
        {gifts.map((gift) => (
          <GiftItem key={gift.id} {...gift} />
        ))}
      </ul>
    );
  }

  return (
    <>
      <PageHeader title="Prendas de Natal" />

      <section className="exercise">
        <div className="d-flex justify-content-center gap-2 mb-4">
          <ButtonComponent
            isActive={responsible === "Daniela"}
            functionForClick={() => setResponsible("Daniela")}
          >
            Daniela
          </ButtonComponent>

          <ButtonComponent
            isActive={responsible === "João Pedro"}
            functionForClick={() => setResponsible("João Pedro")}
          >
            João Pedro
          </ButtonComponent>
        </div>

        {content}
      </section>
    </>
  );
}
