import PageHeader from "../components/common/PageHeader";
import Card from "../components/contacts/Card";
import { userData } from "../data/ourData";

export default function ContactsPage() {
  return (
    <>
      <PageHeader title="Contactos" />
      <section className="row g-3" aria-label="Contactos do curso">
        <div className="col-12 col-md-4"><Card {...userData} age={30} /></div>
        <div className="col-12 col-md-4"><Card firstName="Bruno" title="Coordenador" /></div>
        <div className="col-12 col-md-4"><Card firstName="António" title="Formador" /></div>
      </section>
    </>
  );
}
