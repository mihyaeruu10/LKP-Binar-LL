import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCourses } from '../../context/CourseContext';
import { Search, Book, Clock, ChevronRight, Terminal, Network, Code, Shield, Cpu, ExternalLink } from 'lucide-react';
import MainLayout from '../../layouts/MainLayout';

export default function CourseList() {
    const { courses, categories } = useCourses();
    const [activeCategory, setActiveCategory] = useState('Linux');
    const [searchTerm, setSearchTerm] = useState('');

    const filteredCourses = courses.filter(course =>
        course.category === activeCategory &&
        course.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getIcon = (imageType) => {
        switch (imageType) {
            case 'terminal': return <Terminal className="h-6 w-6 text-white" />;
            case 'network': return <Network className="h-6 w-6 text-white" />;
            case 'code': return <Code className="h-6 w-6 text-white" />;
            case 'shield': return <Shield className="h-6 w-6 text-white" />;
            case 'cpu': return <Cpu className="h-6 w-6 text-white" />;
            default: return <Book className="h-6 w-6 text-white" />;
        }
    };

    const getCategoryColor = (cat) => {
        switch (cat) {
            case 'Linux': return 'bg-orange-500';
            case 'Networking': return 'bg-blue-500';
            case 'Programming': return 'bg-purple-500';
            case 'Cyber Security': return 'bg-red-600';
            default: return 'bg-gray-500';
        }
    }

    return (
        <MainLayout>
            <div className="min-h-screen bg-gray-50 pb-12">

                {/* Header Section */}
                <div className="bg-white shadow-sm border-b border-gray-200">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                        <h1 className="text-3xl font-bold text-gray-900">Pilih Bidang Pembelajaran</h1>
                        <p className="mt-2 text-gray-600 text-lg">Pilih bidang untuk melihat materi pembelajaran komputer.</p>

                        {/* Search Bar */}
                        <div className="mt-6 max-w-lg relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="text"
                                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                placeholder="Cari materi..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

                    {/* Filter Categories - Mobile Horizontal Scroll */}
                    <div className="flex overflow-x-auto pb-4 gap-2 no-scrollbar mb-6">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`whitespace-nowrap px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-200 border ${activeCategory === cat
                                    ? 'bg-blue-600 text-white border-blue-600 shadow-md transform scale-105'
                                    : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Active Category Info */}
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center text-sm text-gray-500">
                            <span className={`inline-block w-2 h-2 rounded-full mr-2 ${activeCategory === 'Linux' ? 'bg-orange-500' : 'bg-blue-600'}`}></span>
                            Kategori: <span className="font-semibold text-gray-900 ml-1">{activeCategory}</span>
                            <span className="mx-2">•</span>
                            Materi akan diperbarui sesuai pilihan
                        </div>
                        <button className="hidden sm:flex items-center text-sm font-medium text-blue-600 hover:text-blue-500">
                            Lihat semua materi <ExternalLink className="ml-1 h-4 w-4" />
                        </button>
                    </div>

                    {/* Course Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredCourses.length > 0 ? (
                            filteredCourses.map((course) => (
                                <Link to={`/courses/${course.id}`} key={course.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 group cursor-pointer">
                                    <div className="p-6">
                                        <div className="flex justify-between items-start mb-4">
                                            <div className={`p-3 rounded-lg ${getCategoryColor(course.category)} shadow-lg shadow-gray-200 group-hover:scale-110 transition-transform duration-300`}>
                                                {getIcon(course.image)}
                                            </div>
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                                                {course.totalModules} Modul
                                            </span>
                                        </div>
                                        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                                            {course.title}
                                        </h3>
                                        <p className="text-gray-500 text-sm mb-6 line-clamp-2">
                                            {course.description}
                                        </p>

                                        {/* Progress Bar */}
                                        {course.progress > 0 && (
                                            <div className="mb-4">
                                                <div className="flex justify-between text-xs text-gray-500 mb-1">
                                                    <span>Progress</span>
                                                    <span>{course.progress}%</span>
                                                </div>
                                                <div className="w-full bg-gray-100 rounded-full h-1.5">
                                                    <div
                                                        className="bg-green-500 h-1.5 rounded-full transition-all duration-500"
                                                        style={{ width: `${course.progress}%` }}
                                                    ></div>
                                                </div>
                                            </div>
                                        )}

                                        <div className="w-full mt-2 flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-gray-900 hover:bg-gray-800 transition-colors">
                                            Mulai Belajar
                                            <ChevronRight className="ml-1 h-4 w-4" />
                                        </div>
                                    </div>
                                </Link>
                            ))
                        ) : (
                            <div className="col-span-full text-center py-12">
                                <div className="mx-auto h-12 w-12 text-gray-400">
                                    <Book />
                                </div>
                                <h3 className="mt-2 text-sm font-medium text-gray-900">Belum ada materi</h3>
                                <p className="mt-1 text-sm text-gray-500">Materi untuk kategori ini akan segera hadir.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
