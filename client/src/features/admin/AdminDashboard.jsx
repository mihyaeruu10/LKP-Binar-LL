import React from 'react';
import AdminLayout from '../../layouts/AdminLayout';
import { useCourses } from '../../context/CourseContext';
import { BookOpen, Layers, CheckSquare, Users } from 'lucide-react';

export default function AdminDashboard() {
    const { courses } = useCourses();

    // Calculate stats
    const totalCourses = courses.length;
    const totalModules = courses.reduce((acc, course) => acc + (course.modules?.length || 0), 0);
    const totalQuizzes = courses.filter(c => c.quiz).length;

    const stats = [
        { label: 'Total Materi', value: totalCourses, icon: BookOpen, color: 'text-blue-600', bg: 'bg-blue-100' },
        { label: 'Total Modul', value: totalModules, icon: Layers, color: 'text-purple-600', bg: 'bg-purple-100' },
        { label: 'Total Quiz', value: totalQuizzes, icon: CheckSquare, color: 'text-green-600', bg: 'bg-green-100' },
        { label: 'Total Siswa', value: '12 (Mock)', icon: Users, color: 'text-orange-600', bg: 'bg-orange-100' },
    ];

    return (
        <AdminLayout>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
                <p className="text-gray-500">Ringkasan aktivitas dan konten pembelajaran.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, index) => (
                    <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex items-center">
                        <div className={`p-3 rounded-lg ${stat.bg} mr-4`}>
                            <stat.icon className={`h-6 w-6 ${stat.color}`} />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Recent Activity or Quick Actions could go here */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-4">Materi Terbaru</h2>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead>
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Judul</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kategori</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Modul</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {courses.slice(0, 5).map((course) => (
                                <tr key={course.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{course.title}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{course.category}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{course.modules?.length || 0}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                            Published
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AdminLayout>
    );
}
