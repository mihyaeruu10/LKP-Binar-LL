import React, { createContext, useContext, useState, useEffect } from 'react';
import { coursesData as initialCourses, categories } from '../features/courses/data/courses';

const CourseContext = createContext();

export function useCourses() {
    return useContext(CourseContext);
}

export function CourseProvider({ children }) {
    const [courses, setCourses] = useState(() => {
        const savedCourses = localStorage.getItem('lazyLearning_courses');
        return savedCourses ? JSON.parse(savedCourses) : initialCourses;
    });

    const [allCategories] = useState(categories);

    useEffect(() => {
        localStorage.setItem('lazyLearning_courses', JSON.stringify(courses));
    }, [courses]);

    const addCourse = (newCourse) => {
        setCourses([...courses, { ...newCourse, id: Date.now().toString(), modules: [], quiz: null }]);
    };

    const updateCourse = (id, updatedData) => {
        setCourses(courses.map(course => course.id === id ? { ...course, ...updatedData } : course));
    };

    const deleteCourse = (id) => {
        setCourses(courses.filter(course => course.id !== id));
    };

    const addModule = (courseId, module) => {
        setCourses(courses.map(course => {
            if (course.id === courseId) {
                const currentModules = course.modules || [];
                return { ...course, modules: [...currentModules, { ...module, id: Date.now().toString() }] };
            }
            return course;
        }));
    };

    const updateModule = (courseId, moduleId, updatedModule) => {
        setCourses(courses.map(course => {
            if (course.id === courseId) {
                return {
                    ...course,
                    modules: course.modules.map(mod => mod.id === moduleId ? { ...mod, ...updatedModule } : mod)
                };
            }
            return course;
        }));
    };

    const deleteModule = (courseId, moduleId) => {
        setCourses(courses.map(course => {
            if (course.id === courseId) {
                return {
                    ...course,
                    modules: course.modules.filter(mod => mod.id !== moduleId)
                }
            }
            return course;
        }))
    }

    const updateQuiz = (courseId, quizData) => {
        setCourses(courses.map(course => {
            if (course.id === courseId) {
                return { ...course, quiz: quizData };
            }
            return course;
        }));
    };

    const getCourse = (id) => courses.find(c => c.id === id);

    const value = {
        courses,
        categories: allCategories,
        addCourse,
        updateCourse,
        deleteCourse,
        addModule,
        updateModule,
        deleteModule,
        updateQuiz,
        getCourse
    };

    return (
        <CourseContext.Provider value={value}>
            {children}
        </CourseContext.Provider>
    );
}
