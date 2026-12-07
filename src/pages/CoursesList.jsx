import { COURSES } from "../data/coursesData";
import CourseCard from "../components/courses/CourseCard";
import PageHeader from "../components/common/PageHeader";

export default function CoursesList() {
  return (
    <>
      <PageHeader title="Lista de cursos" />

      <ul className="list-group">
        {COURSES.map((course) => (
          <CourseCard key={course.name} {...course} />
        ))}
      </ul>
    </>
  );
}