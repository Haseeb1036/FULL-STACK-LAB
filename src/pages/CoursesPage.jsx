
// Name: Abdul Haseeb
// Registration Number: 2500613

import { useState, useMemo, useCallback } from "react";
import { useFetch } from "../hooks/useFetch";
import CourseCard from "../components/CourseCard";
import { useCourses } from "../context/CourseContext";

function CoursesPage({ user }) {
  const { data, loading, error } = useFetch("/courses.json");

  const { enrollments, enrolCourse, getAllCourses } = useCourses();

  const [search, setSearch] = useState("");
  const [creditsFilter, setCreditsFilter] = useState("all");
  const [message, setMessage] = useState("");

  const allCourses = useMemo(
    () => getAllCourses(data),
    [getAllCourses, data]
  );

  const filteredCourses = useMemo(() => {
    return allCourses.filter((course) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        course.title.toLowerCase().includes(searchText) ||
        course.code.toLowerCase().includes(searchText);

      const matchesCredits =
        creditsFilter === "all" ||
        Number(course.credits) === Number(creditsFilter);

      return matchesSearch && matchesCredits;
    });
  }, [allCourses, search, creditsFilter]);

  const handleEnroll = useCallback(
    (course) => {
      const result = enrolCourse(course, allCourses);
      setMessage(result);
    },
    [enrolCourse, allCourses]
  );

  if (loading) {
    return <h2 className="page-container">Loading courses...</h2>;
  }

  if (error) {
    return <h2 className="page-container">Error: {error}</h2>;
  }

  return (
    <div className="page-container">
      <h1>Available Courses</h1>

      <input
        className="search-bar"
        type="text"
        placeholder="Search course title or code..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        className="search-bar"
        value={creditsFilter}
        onChange={(e) => setCreditsFilter(e.target.value)}
      >
        <option value="all">All Credits</option>
        <option value="1">1 Credit</option>
        <option value="2">2 Credits</option>
        <option value="3">3 Credits</option>
        <option value="4">4 Credits</option>
      </select>

      {message && <p className="success-message">{message}</p>}

      <p>Showing {filteredCourses.length} courses</p>

      <div className="courses-grid">
        {filteredCourses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            role={user.role}
            onEnroll={handleEnroll}
            isEnrolled={enrollments.some(
              (item) => item.id === course.id
            )}
          />
        ))}
      </div>

      {filteredCourses.length === 0 && <p>No courses found.</p>}
    </div>
  );
}

export default CoursesPage;
