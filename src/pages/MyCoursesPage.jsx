
// Name: Abdul Haseeb
// Registration Number: 2500613

import { useMemo } from "react";
import Card from "../components/Card";
import Button from "../components/Button";
import { useCourses } from "../context/CourseContext";

function MyCoursesPage() {
  const { enrollments, dropCourse } = useCourses();

  const totalCredits = useMemo(() => {
    return enrollments.reduce((total, course) => {
      return total + Number(course.credits);
    }, 0);
  }, [enrollments]);

  return (
    <div className="page-container">
      <h1>My Courses</h1>

      <Card>
        <h2>Total Enrolled Courses: {enrollments.length}</h2>
        <h2>Total Credits: {totalCredits} / 18</h2>
      </Card>

      {enrollments.length === 0 ? (
        <p>You have not enrolled in any course yet.</p>
      ) : (
        <div className="courses-grid">
          {enrollments.map((course) => (
            <Card key={course.id}>
              <h2>{course.title}</h2>
              <p><strong>Course Code:</strong> {course.code}</p>
              <p><strong>Credits:</strong> {course.credits}</p>
              <p>
                <strong>Instructor:</strong> {course.instructor.name}
              </p>
              <p>
                <strong>Email:</strong> {course.instructor.email}
              </p>

              <Button
                variant="danger"
                onClick={() => dropCourse(course.id)}
              >
                Drop Course
              </Button>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyCoursesPage;
