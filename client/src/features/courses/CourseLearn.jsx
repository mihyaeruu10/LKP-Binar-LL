import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useCourses } from '../../context/CourseContext';
import MainLayout from '../../layouts/MainLayout';
import { ChevronLeft, ChevronRight, CheckCircle, Play } from 'lucide-react';

export default function CourseLearn() {
    const { courseId, moduleId } = useParams();
    const navigate = useNavigate();
    const { getCourse } = useCourses();

    const course = getCourse(courseId);
    const moduleIndex = course?.modules?.findIndex(m => m.id === moduleId);
    const module = course?.modules?.[moduleIndex];

    if (!course || !module) {
        return <MainLayout><div className="p-8 text-center">Modul tidak ditemukan</div></MainLayout>;
    }

    const nextModule = course.modules[moduleIndex + 1];
    const prevModule = course.modules[moduleIndex - 1];

    return (
        <MainLayout>
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="mb-6">
                    <Link to={`/courses/${courseId}`} className="text-sm text-gray-500 hover:text-blue-600 flex items-center mb-2">
                        <ChevronLeft className="h-4 w-4 mr-1" /> Kembali ke Detail Materi
                    </Link>
                    <h1 className="text-2xl font-bold text-gray-900">{module.title}</h1>
                    <p className="text-gray-500">{course.title}</p>
                </div>

                {/* Video Player */}
                <div className="bg-black rounded-xl overflow-hidden shadow-lg aspect-video mb-8">
                    <iframe
                        width="100%"
                        height="100%"
                        src={module.videoUrl}
                        title={module.title}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    ></iframe>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 prose max-w-none">
                            <div dangerouslySetInnerHTML={{ __html: module.content }}></div>
                        </div>

                        {/* Navigation Buttons */}
                        <div className="flex justify-between items-center mt-8">
                            {prevModule ? (
                                <Link
                                    to={`/courses/${courseId}/learn/${prevModule.id}`}
                                    className="flex items-center px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                                >
                                    <ChevronLeft className="h-5 w-5 mr-2" />
                                    Sebelumnya
                                </Link>
                            ) : (
                                <div></div> // Spacer
                            )}

                            {nextModule ? (
                                <Link
                                    to={`/courses/${courseId}/learn/${nextModule.id}`}
                                    className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                                >
                                    Selanjutnya
                                    <ChevronRight className="h-5 w-5 ml-2" />
                                </Link>
                            ) : (
                                <Link
                                    to={`/courses/${courseId}/quiz`}
                                    className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                                >
                                    Selesaikan & Quiz
                                    <CheckCircle className="h-5 w-5 ml-2" />
                                </Link>
                            )}
                        </div>
                    </div>

                    {/* Sidebar Module List */}
                    <div className="hidden lg:block">
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                            <div className="p-4 bg-gray-50 border-b border-gray-200 font-bold text-gray-800">
                                Daftar Modul
                            </div>
                            <div className="divide-y divide-gray-100">
                                {course.modules.map((m, idx) => (
                                    <Link
                                        key={m.id}
                                        to={`/courses/${courseId}/learn/${m.id}`}
                                        className={`block p-4 hover:bg-gray-50 transition-colors ${m.id === moduleId ? 'bg-blue-50 border-l-4 border-blue-600' : ''}`}
                                    >
                                        <div className="flex items-center">
                                            <div className={`flex-shrink-0 h-6 w-6 rounded-full flex items-center justify-center text-xs mr-3 ${m.id === moduleId ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'}`}>
                                                {idx + 1}
                                            </div>
                                            <div>
                                                <p className={`text-sm font-medium ${m.id === moduleId ? 'text-blue-700' : 'text-gray-900'}`}>{m.title}</p>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
