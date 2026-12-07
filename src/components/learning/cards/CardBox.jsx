import ComponentCard from "./ComponentCard";
import { CORE_CONCEPTS } from "../../../data/coreConcepts";

export default function CardBox() {
  return (
    <div className="row g-3">
      {CORE_CONCEPTS.map((item) => (
        <ComponentCard
          className="col-12 col-sm-6 col-lg-3"
          {...item}
          key={item.title}
        />
      ))}
    </div>
  );
}