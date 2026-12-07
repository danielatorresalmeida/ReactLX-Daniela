import { Link } from "react-router-dom";

export default function CourseCard({ name, title }) {
  return (
    <li className="list-group-item">
      <Link to={`/course-detail/${name}`}>
        {title}
      </Link>
    </li>
  );
}