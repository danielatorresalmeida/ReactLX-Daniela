import { Link } from "react-router-dom";

export default function GiftItem({ name, recipient }) {
  return (
    <li className="list-group-item d-flex justify-content-between gap-2">
      <Link to={`/christmas-gifts/${name}`}>{name}</Link>
      <span>Para: {recipient}</span>
    </li>
  );
}