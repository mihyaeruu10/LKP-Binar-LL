import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, BookOpen, Layers, CheckSquare, LogOut, Menu, X, Shield, ChevronLeft } from 'lucide-react';

export default function AdminLayout({ children }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogout = () => {
        if (window.confirm('Apakah anda yakin ingin keluar dari Admin Panel?')) {
            localStorage.removeItem('adminLoggedIn');
            navigate('/admin/login');
        }
    };

    const navItems = [
        { path: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { path: '/admin/courses', icon: BookOpen, label: 'Materi' },
        // { path: '/admin/modules', icon: Layers, label: 'Modul' }, // Can be nested in courses
        // { path: '/admin/quiz', icon: CheckSquare, label: 'Quiz' },   // Can be nested in courses
    ];

    return (
        <div className="min-h-screen bg-gray-100 font-sans flex text-gray-900">
            {/* Sidebar Desktop */}
            <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-gray-900 text-white transform transition-transform duration-300 ease-in-out md:translate-x-0 md:static ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="flex items-center justify-between h-16 px-6 bg-gray-800 border-b border-gray-700">
                    <Link to="/" className="flex items-center space-x-2">
                        <Shield className="h-6 w-6 text-blue-500" />
                        <span className="text-lg font-bold">Admin Panel</span>
                    </Link>
                    <button onClick={() => setIsSidebarOpen(false)} className="md:hidden text-gray-400 hover:text-white">
                        <X className="h-6 w-6" />
                    </button>
                </div>

                <nav className="p-4 space-y-2">
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            onClick={() => setIsSidebarOpen(false)}
                            className={`flex items-center px-4 py-3 rounded-lg transition-colors ${location.pathname.startsWith(item.path)
                                    ? 'bg-blue-600 text-white'
                                    : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                                }`}
                        >
                            <item.icon className="h-5 w-5 mr-3" />
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className="absolute bottom-0 w-full p-4 border-t border-gray-800">
                    <button
                        onClick={handleLogout}
                        className="flex items-center px-4 py-3 w-full text-gray-400 hover:text-red-400 hover:bg-gray-800 rounded-lg transition-colors"
                    >
                        <LogOut className="h-5 w-5 mr-3" />
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                {/* Mobile Header */}
                <header className="md:hidden bg-white shadow-sm h-16 flex items-center px-4 border-b border-gray-200">
                    <button onClick={() => setIsSidebarOpen(true)} className="text-gray-500 hover:text-gray-900">
                        <Menu className="h-6 w-6" />
                    </button>
                    <span className="ml-4 font-bold text-gray-900">Admin Panel</span>
                </header>

                <main className="flex-1 overflow-y-auto p-4 md:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
