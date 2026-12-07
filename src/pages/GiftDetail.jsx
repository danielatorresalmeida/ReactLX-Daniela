
import { Link, useParams } from "react-router-dom";
import PageHeader from "../components/common/PageHeader";
import { CHRISTMAS_GIFTS } from "../data/christmasGifts";

export default function GiftDetail() {
  const { name } = useParams();

  if (!Array.isArray(CHRISTMAS_GIFTS)) {
    return <p>Erro ao carregar as prendas.</p>;
  }

  // Procurar a prenda pelo nome recebido na rota.
  const gift = CHRISTMAS_GIFTS.find(
    (gift) => gift.name === name
  );

  if (!gift) {
    return <p>Produto não encontrado.</p>;
  }

  return (
    <>
      <PageHeader title={gift.name} />

      <section className="exercise">
        <p>Responsável: {gift.responsible}</p>
        <p>Destinatário: {gift.recipient}</p>
        <p>Preço: {gift.price} €</p>
        <p>Loja: {gift.store}</p>

        <Link to="/christmas-gifts">
          Voltar às prendas
        </Link>
      </section>
    </>
  );
}
