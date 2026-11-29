
// Name: Abdul Haseeb
// Registration Number: 2500613

import { useFetch } from "../hooks/useFetch";
import CourseForm from "../components/CourseForm";
import Card from "../components/Card";
import Button from "../components/Button";
import { useCourses } from "../context/CourseContext";

function ManagePage() {
  const { data, loading, error } = useFetch("/courses.json");

  const { getAllCourses, addCourse, deleteCourse } = useCourses();

  const courses = getAllCourses(data);

  const handleAddCourse = (course) => {
    addCourse(course);
  };

  const handleDeleteCourse = (courseId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this course?"
    );

    if (confirmDelete) {
      deleteCourse(courseId);
    }
  };

  if (loading) {
    return <h2>Loading courses...</h2>;
  }

  if (error) {
    return <h2>Error loading courses: {error}</h2>;
  }

  return (
    <div className="page-container">
      <h1>Admin Manage Courses</h1>

      <section>
        <h2>Add New Course</h2>
        <CourseForm onAddCourse={handleAddCourse} />
      </section>

      <section>
        <h2>All Courses ({courses.length})</h2>

        {courses.length === 0 ? (
          <p>No courses available.</p>
        ) : (
          <div className="courses-grid">
            {courses.map((course) => (
              <Card key={course.id}>
                <h3>{course.title}</h3>

                <p>
                  <strong>Course Code:</strong> {course.code}
                </p>

                <p>
                  <strong>Credits:</strong> {course.credits}
                </p>

                <p>
                  <strong>Instructor:</strong> {course.instructor.name}
                </p>

                <p>
                  <strong>Email:</strong> {course.instructor.email}
                </p>

                <Button
                  variant="danger"
                  onClick={() => handleDeleteCourse(course.id)}
                >
                  Delete Course
                </Button>
              </Card>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default ManagePage;
