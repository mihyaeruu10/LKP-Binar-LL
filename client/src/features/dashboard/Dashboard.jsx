import React from 'react';
import { Link } from 'react-router-dom';
import MainLayout from '../../layouts/MainLayout';
import { useAuth } from '../../context/AuthContext';
import { useCourses } from '../../context/CourseContext';
import { BookOpen, Clock, Award, TrendingUp, ChevronRight, Terminal, Network, Code, Shield, Cpu, PlayCircle } from 'lucide-react';

export default function Dashboard() {
    const { user } = useAuth();
    const { courses, categories } = useCourses();

    // Mock Data for "Continue Learning" (Last accessed)
    const lastAccessedCourse = courses.find(c => c.id === 'linux-1');

    // Mock Data for Stats
    const stats = [
        { label: 'Materi Diikuti', value: '3', icon: BookOpen, color: 'text-blue-600', bg: 'bg-blue-100' },
        { label: 'Jam Belajar', value: '12.5', icon: Clock, color: 'text-green-600', bg: 'bg-green-100' },
        { label: 'Sertifikat', value: '0', icon: Award, color: 'text-purple-600', bg: 'bg-purple-100' },
        { label: 'Avg. Score', value: '85%', icon: TrendingUp, color: 'text-orange-600', bg: 'bg-orange-100' },
    ];

    const getCategoryIcon = (cat) => {
        switch (cat) {
            case 'Linux': return <Terminal className="h-6 w-6" />;
            case 'Networking': return <Network className="h-6 w-6" />;
            case 'Programming': return <Code className="h-6 w-6" />;
            case 'Cyber Security': return <Shield className="h-6 w-6" />;
            default: return <Cpu className="h-6 w-6" />;
        }
    };

    const getCategoryColor = (cat) => {
        switch (cat) {
            case 'Linux': return 'bg-orange-100 text-orange-600';
            case 'Networking': return 'bg-blue-100 text-blue-600';
            case 'Programming': return 'bg-purple-100 text-purple-600';
            case 'Cyber Security': return 'bg-red-100 text-red-600';
            default: return 'bg-gray-100 text-gray-600';
        }
    }

    return (
        <MainLayout>
            <div className="min-h-screen bg-gray-50 pb-12">
                {/* Welcome Section */}
                <div className="bg-white shadow-sm border-b border-gray-200">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900">Halo, {user?.username || 'Student'}! 👋</h1>
                                <p className="mt-1 text-gray-500">Siap untuk mempelajari hal baru hari ini?</p>
                            </div>
                            <div className="mt-4 md:mt-0">
                                <Link to="/courses" className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
                                    Jelajahi Materi
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {stats.map((stat, index) => (
                            <div key={index} className="bg-white overflow-hidden shadow-sm rounded-xl p-5 border border-gray-100">
                                <div className="flex items-center">
                                    <div className={`flex-shrink-0 p-3 rounded-lg ${stat.bg}`}>
                                        <stat.icon className={`h-6 w-6 ${stat.color}`} />
                                    </div>
                                    <div className="ml-4">
                                        <p className="text-sm font-medium text-gray-500 truncate">{stat.label}</p>
                                        <p className="text-xl font-semibold text-gray-900">{stat.value}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Left Column (Main Content) */}
                        <div className="lg:col-span-2 space-y-8">

                            {/* Continue Learning */}
                            <section>
                                <div className="flex items-center justify-between mb-4">
                                    <h2 className="text-lg font-bold text-gray-900">Lanjutkan Belajar</h2>
                                </div>
                                {lastAccessedCourse && (
                                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col sm:flex-row sm:items-center gap-6 hover:shadow-md transition-shadow">
                                        <Link to={`/courses/${lastAccessedCourse.id}`} className="flex-shrink-0 p-4 bg-orange-100 rounded-lg text-orange-600">
                                            <Terminal className="h-8 w-8" />
                                        </Link>
                                        <div className="flex-1">
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="text-xs font-semibold px-2 py-1 bg-gray-100 rounded-full text-gray-600">
                                                    {lastAccessedCourse.category}
                                                </span>
                                                <span className="text-xs text-gray-500">{lastAccessedCourse.totalModules} Modul</span>
                                            </div>
                                            <h3 className="text-lg font-bold text-gray-900 mb-1">{lastAccessedCourse.title}</h3>
                                            <p className="text-sm text-gray-500 mb-4">Modul 3: File System Permissions</p>

                                            <div className="w-full bg-gray-100 rounded-full h-2 mb-2">
                                                <div
                                                    className="bg-blue-600 h-2 rounded-full"
                                                    style={{ width: `${lastAccessedCourse.progress}%` }}
                                                ></div>
                                            </div>
                                            <div className="flex justify-end">
                                                <span className="text-xs text-gray-500 font-medium">{lastAccessedCourse.progress}% Selesai</span>
                                            </div>
                                        </div>
                                        <div>
                                            <Link to={`/courses/${lastAccessedCourse.id}/learn/mod-3`} className="w-full sm:w-auto flex items-center justify-center px-4 py-2 border border-blue-600 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-50 transition-colors">
                                                <PlayCircle className="h-4 w-4 mr-2" />
                                                Lanjutkan
                                            </Link>
                                        </div>
                                    </div>
                                )}
                            </section>

                            {/* Popular Courses */}
                            <section>
                                <div className="flex items-center justify-between mb-4">
                                    <h2 className="text-lg font-bold text-gray-900">Materi Populer</h2>
                                    <Link to="/courses" className="text-sm font-medium text-blue-600 hover:text-blue-500">
                                        Lihat Semua
                                    </Link>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {courses.slice(0, 4).map((course) => ( // Show first 4
                                        <Link to={`/courses/${course.id}`} key={course.id} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all cursor-pointer group">
                                            <div className="flex items-start justify-between mb-2">
                                                <span className={`text-xs font-medium px-2 py-1 rounded-md ${getCategoryColor(course.category)}`}>
                                                    {course.category}
                                                </span>
                                            </div>
                                            <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-1">{course.title}</h3>
                                            <p className="text-xs text-gray-500 mt-1 line-clamp-2">{course.description}</p>
                                            <div className="mt-4 flex items-center justify-between">
                                                <span className="text-xs text-gray-500">{course.totalModules} Modul</span>
                                                <ChevronRight className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </section>

                        </div>

                        {/* Right Column (Sidebar) */}
                        <div className="space-y-8">

                            {/* Categories */}
                            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                                <h3 className="text-lg font-bold text-gray-900 mb-4">Kategori</h3>
                                <div className="space-y-3">
                                    {categories.map((cat, idx) => (
                                        <Link to="/courses" key={idx} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors group">
                                            <div className="flex items-center">
                                                <div className={`p-2 rounded-md mr-3 ${getCategoryColor(cat)} bg-opacity-20`}>
                                                    {getCategoryIcon(cat)}
                                                </div>
                                                <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">{cat}</span>
                                            </div>
                                            <ChevronRight className="h-4 w-4 text-gray-300 group-hover:text-gray-500" />
                                        </Link>
                                    ))}
                                </div>
                            </div>

                            {/* Announcement / Promo */}
                            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl shadow-lg p-6 text-white text-center">
                                <h3 className="text-lg font-bold mb-2">Upgrade Skill Kamu!</h3>
                                <p className="text-blue-100 text-sm mb-4">Akses semua materi premium dan dapatkan sertifikat internasional.</p>
                                <button className="w-full py-2 bg-white text-blue-600 font-bold rounded-lg text-sm hover:bg-gray-100 transition-colors">
                                    Lihat Paket Pro
                                </button>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
