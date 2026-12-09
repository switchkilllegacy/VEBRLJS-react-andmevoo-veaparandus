import CourseCard from './CourseCard';

export default function CourseList({ courses }) {
  if (courses.length === 0)
    return <p className="empty">Ühtegi sobivat kursust ei leitud.</p>;

  return (
    <div className="course-grid">
      {courses.map((course) => (
        <CourseCard
          key={course.id}
          id={course.id}
          title={course.title}
          category={course.category}
          duration={course.duration}
          level={course.level}
        />
      ))}
    </div>
  );
}
