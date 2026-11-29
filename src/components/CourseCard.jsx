
// Name: Abdul Haseeb
// Registration Number: 2500613

import { memo } from "react";
import Card from "./Card";
import Button from "./Button";

function CourseCard({ course, onEnroll, isEnrolled, role }) {
  return (
    <Card className="course-card">
      <h2>{course.title}</h2>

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

      {role === "student" && (
        <Button
          disabled={isEnrolled}
          onClick={() => onEnroll(course)}
        >
          {isEnrolled ? "Already Enrolled" : "Enrol"}
        </Button>
      )}
    </Card>
  );
}

export default memo(CourseCard);
