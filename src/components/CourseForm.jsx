
// Name: Abdul Haseeb
// Registration Number: 2500613

import { useState, useRef } from "react";
import Button from "./Button";
import Card from "./Card";

function CourseForm({ onAddCourse }) {
  const [title, setTitle] = useState("");
  const [code, setCode] = useState("");
  const [credits, setCredits] = useState("3");
  const [instructorName, setInstructorName] = useState("");
  const [instructorEmail, setInstructorEmail] = useState("");

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const titleRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!title.trim()) {
      newErrors.title = "Course title is required.";
    }

    if (!/^CS-\d{3}$/.test(code.trim())) {
      newErrors.code = "Enter course code like CS-301.";
    }

    if (
      !Number.isInteger(Number(credits)) ||
      Number(credits) < 1 ||
      Number(credits) > 4
    ) {
      newErrors.credits = "Credits must be between 1 and 4.";
    }

    if (!instructorName.trim()) {
      newErrors.instructorName = "Instructor name is required.";
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(instructorEmail.trim())
    ) {
      newErrors.instructorEmail = "Enter a valid instructor email.";
    }

    setErrors(newErrors);
    setSuccess("");

    if (Object.keys(newErrors).length > 0) {
      if (newErrors.title) {
        titleRef.current.focus();
      }
      return;
    }

    const newCourse = {
      title: title.trim(),
      code: code.trim().toUpperCase(),
      credits: Number(credits),
      instructor: {
        name: instructorName.trim(),
        email: instructorEmail.trim(),
      },
    };

    onAddCourse(newCourse);

    setTitle("");
    setCode("");
    setCredits("3");
    setInstructorName("");
    setInstructorEmail("");
    setErrors({});
    setSuccess("Course added successfully!");

    titleRef.current.focus();
  };

  return (
    <Card className="course-form-card">
      <form onSubmit={handleSubmit} className="course-form">
        <label>Course Title</label>
        <input
          ref={titleRef}
          type="text"
          placeholder="Enter course title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        {errors.title && (
          <p className="error-message">{errors.title}</p>
        )}

        <label>Course Code</label>
        <input
          type="text"
          placeholder="Example: CS-301"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
        {errors.code && (
          <p className="error-message">{errors.code}</p>
        )}

        <label>Credits</label>
        <select
          value={credits}
          onChange={(e) => setCredits(e.target.value)}
        >
          <option value="1">1 Credit</option>
          <option value="2">2 Credits</option>
          <option value="3">3 Credits</option>
          <option value="4">4 Credits</option>
        </select>
        {errors.credits && (
          <p className="error-message">{errors.credits}</p>
        )}

        <label>Instructor Name</label>
        <input
          type="text"
          placeholder="Enter instructor name"
          value={instructorName}
          onChange={(e) => setInstructorName(e.target.value)}
        />
        {errors.instructorName && (
          <p className="error-message">{errors.instructorName}</p>
        )}

        <label>Instructor Email</label>
        <input
          type="text"
          placeholder="Enter instructor email"
          value={instructorEmail}
          onChange={(e) => setInstructorEmail(e.target.value)}
        />
        {errors.instructorEmail && (
          <p className="error-message">{errors.instructorEmail}</p>
        )}

        {success && (
          <p className="success-message">{success}</p>
        )}

        <Button type="submit" block>
          Add Course
        </Button>
      </form>
    </Card>
  );
}

export default CourseForm;
