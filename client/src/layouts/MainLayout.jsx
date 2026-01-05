import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, User, LogOut, LayoutDashboard, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

export default function MainLayout({ children }) {
    const { user, logout } = useAuth();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <div className="min-h-screen bg-gray-50 font-sans">
            <nav className="fixed top-0 w-full bg-white border-b border-gray-200 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center">
                            <Link to={user ? "/dashboard" : "/"} className="flex items-center">
                                <BookOpen className="h-8 w-8 text-blue-600" />
                                <span className="ml-2 text-xl font-bold text-gray-900">LazyLearning</span>
                            </Link>
                        </div>

                        {/* Desktop Menu */}
                        <div className="hidden sm:flex items-center space-x-4">
                            {user ? (
                                <>
                                    <span className="text-sm font-medium text-gray-700">Halo, {user.username}</span>
                                    <Link to="/dashboard" className="p-2 text-gray-500 hover:text-blue-600 rounded-md">
                                        <LayoutDashboard className="h-5 w-5" />
                                    </Link>
                                    <button onClick={logout} className="p-2 text-gray-500 hover:text-red-600 rounded-md">
                                        <LogOut className="h-5 w-5" />
                                    </button>
                                </>
                            ) : (
                                <Link to="/login" className="px-4 py-2 rounded-md bg-blue-600 text-white font-medium hover:bg-blue-700">
                                    Masuk
                                </Link>
                            )}
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="sm:hidden flex items-center">
                            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-500 hover:text-gray-700">
                                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="sm:hidden bg-white border-t border-gray-100">
                        <div className="pt-2 pb-3 space-y-1 px-4">
                            {user ? (
                                <>
                                    <div className="block px-3 py-2 text-base font-medium text-gray-700">
                                        {user.username}
                                    </div>
                                    <Link to="/dashboard" className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:bg-gray-50 hover:text-blue-600">
                                        Dashboard
                                    </Link>
                                    <button onClick={logout} className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-red-600 hover:bg-red-50">
                                        Keluar
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link to="/login" className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:bg-gray-50">
                                        Masuk
                                    </Link>
                                    <Link to="/register" className="block px-3 py-2 rounded-md text-base font-medium text-blue-600 hover:bg-blue-50">
                                        Daftar
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </nav>

            <main className="pt-16">
                {children}
            </main>
        </div>
    );
}
