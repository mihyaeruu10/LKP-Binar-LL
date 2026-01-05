import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useCourses } from '../../context/CourseContext';
import MainLayout from '../../layouts/MainLayout';
import { BookOpen, PlayCircle, Award, ChevronLeft, Lock } from 'lucide-react';

export default function CourseDetail() {
    const { courseId } = useParams();
    const navigate = useNavigate();
    const { getCourse } = useCourses();
    const course = getCourse(courseId);

    if (!course) {
        return <MainLayout><div className="p-8 text-center">Materi tidak ditemukan</div></MainLayout>;
    }

    return (
        <MainLayout>
            <div className="bg-blue-600 text-white py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Link to="/courses" className="inline-flex items-center text-blue-100 hover:text-white mb-6">
                        <ChevronLeft className="h-5 w-5 mr-1" /> Kembali ke Materi
                    </Link>
                    <h1 className="text-3xl font-bold mb-4">{course.title}</h1>
                    <p className="text-blue-100 text-lg max-w-2xl">{course.description}</p>
                    <div className="mt-8 flex items-center space-x-4">
                        <span className="bg-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                            {course.category}
                        </span>
                        <span className="flex items-center text-sm font-medium">
                            <BookOpen className="h-4 w-4 mr-1" /> {course.totalModules} Modul
                        </span>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                        <h2 className="text-xl font-bold text-gray-900 mb-6">Daftar Modul</h2>
                        <div className="space-y-4">
                            {course.modules && course.modules.length > 0 ? (
                                course.modules.map((module, index) => (
                                    <Link
                                        key={module.id}
                                        to={`/courses/${course.id}/learn/${module.id}`}
                                        className="block bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow group"
                                    >
                                        <div className="flex items-center">
                                            <div className="flex-shrink-0 bg-blue-50 text-blue-600 h-10 w-10 rounded-full flex items-center justify-center font-bold mr-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                                {index + 1}
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="text-lg font-medium text-gray-900 group-hover:text-blue-600">{module.title}</h3>
                                                <p className="text-sm text-gray-500">{module.description}</p>
                                            </div>
                                            <PlayCircle className="h-5 w-5 text-gray-400 group-hover:text-blue-600" />
                                        </div>
                                    </Link>
                                ))
                            ) : (
                                <div className="text-center p-8 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                                    <p className="text-gray-500">Materi modul belum tersedia.</p>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="space-y-6">
                        {/* Action Card */}
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                            <div className="mb-6">
                                <div className="flex justify-between text-sm font-medium mb-1">
                                    <span>Progress Belajar</span>
                                    <span>{course.progress}%</span>
                                </div>
                                <div className="w-full bg-gray-100 rounded-full h-2">
                                    <div className="bg-green-500 h-2 rounded-full" style={{ width: `${course.progress}%` }}></div>
                                </div>
                            </div>
                            <Link
                                to={course.modules && course.modules.length > 0 ? `/courses/${course.id}/learn/${course.modules[0].id}` : '#'}
                                className={`w-full flex items-center justify-center px-4 py-3 rounded-lg text-white font-medium mb-3 ${course.modules && course.modules.length > 0 ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-400 cursor-not-allowed'}`}
                            >
                                {course.progress > 0 ? 'Lanjutkan Belajar' : 'Mulai Belajar'}
                            </Link>
                            {course.quiz ? (
                                <Link
                                    to={`/courses/${course.id}/quiz`}
                                    className="w-full flex items-center justify-center px-4 py-3 border border-blue-600 text-blue-600 rounded-lg font-medium hover:bg-blue-50"
                                >
                                    <Award className="h-5 w-5 mr-2" />
                                    Kerjakan Quiz
                                </Link>
                            ) : (
                                <button disabled className="w-full flex items-center justify-center px-4 py-3 border border-gray-200 text-gray-400 rounded-lg font-medium cursor-not-allowed">
                                    <Lock className="h-5 w-5 mr-2" />
                                    Quiz Belum Tersedia
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
