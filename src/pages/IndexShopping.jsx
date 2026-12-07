import PageHeader from "../components/common/PageHeader";
import ShoppingList from "../components/shopping/ShoppingList";

export default function IndexShopping() {
  return (
    <>
      <PageHeader title="Lista de Compras" />
      <section className="exercise"><ShoppingList /></section>
    </>
  );
}
