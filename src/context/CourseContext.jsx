
// Name: Abdul Haseeb
// Registration Number: 2500613

import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
} from "react";

const CourseContext = createContext();

const initialState = {
  enrollments: [],
  addedCourses: [],
  deletedCourseIds: [],
};

function courseReducer(state, action) {
  switch (action.type) {
    case "ENROL":
      return {
        ...state,
        enrollments: [...state.enrollments, action.payload],
      };

    case "DROP":
      return {
        ...state,
        enrollments: state.enrollments.filter(
          (course) => course.id !== action.payload
        ),
      };

    case "ADD":
      return {
        ...state,
        addedCourses: [...state.addedCourses, action.payload],
      };

    case "DELETE":
      return {
        ...state,
        addedCourses: state.addedCourses.filter(
          (course) => course.id !== action.payload
        ),
        deletedCourseIds: state.deletedCourseIds.includes(action.payload)
          ? state.deletedCourseIds
          : [...state.deletedCourseIds, action.payload],
        enrollments: state.enrollments.filter(
          (course) => course.id !== action.payload
        ),
      };

    default:
      return state;
  }
}

function getSavedState() {
  try {
    const savedData = localStorage.getItem("coursePortalData");

    if (savedData) {
      return {
        ...initialState,
        ...JSON.parse(savedData),
      };
    }
  } catch (error) {
    console.error("Could not load course data:", error);
  }

  return initialState;
}

export function CourseProvider({ children }) {
  const [state, dispatch] = useReducer(
    courseReducer,
    undefined,
    getSavedState
  );

  useEffect(() => {
    localStorage.setItem("coursePortalData", JSON.stringify(state));
  }, [state]);

  const enrolCourse = useCallback(
    (course, allCourses) => {
      const alreadyEnrolled = state.enrollments.some(
        (item) => item.id === course.id
      );

      if (alreadyEnrolled) {
        return "You are already enrolled in this course.";
      }

      const totalCredits = state.enrollments.reduce(
        (total, item) => total + Number(item.credits),
        0
      );

      if (totalCredits + Number(course.credits) > 18) {
        return "You cannot enrol. Maximum credit limit is 18.";
      }

      dispatch({
        type: "ENROL",
        payload: course,
      });

      return "Successfully enrolled in the course!";
    },
    [state.enrollments]
  );

  const dropCourse = useCallback((courseId) => {
    dispatch({
      type: "DROP",
      payload: courseId,
    });
  }, []);

  const addCourse = useCallback((course) => {
    const newCourse = {
      ...course,
      id: `added-${Date.now()}`,
    };

    dispatch({
      type: "ADD",
      payload: newCourse,
    });
  }, []);

  const deleteCourse = useCallback((courseId) => {
    dispatch({
      type: "DELETE",
      payload: courseId,
    });
  }, []);

  const getAllCourses = useCallback(
    (baseCourses = []) => {
      const availableCourses = baseCourses.filter(
        (course) => !state.deletedCourseIds.includes(course.id)
      );

      return [...availableCourses, ...state.addedCourses];
    },
    [state.deletedCourseIds, state.addedCourses]
  );

  return (
    <CourseContext.Provider
      value={{
        enrollments: state.enrollments,
        addedCourses: state.addedCourses,
        enrolCourse,
        dropCourse,
        addCourse,
        deleteCourse,
        getAllCourses,
      }}
    >
      {children}
    </CourseContext.Provider>
  );
}

export function useCourses() {
  return useContext(CourseContext);
}
