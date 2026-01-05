import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, Target, Users, ArrowRight, User, LogOut, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function LandingPage() {
    const { user, logout } = useAuth();

    return (
        <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
            {/* Navbar */}
            <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md shadow-sm z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center">
                            <BookOpen className="h-8 w-8 text-blue-600" />
                            <span className="ml-2 text-xl font-bold tracking-tight text-gray-900">LazyLearning</span>
                        </div>
                        <div className="flex items-center space-x-4">
                            {user ? (
                                <>
                                    <div className="flex items-center space-x-2 text-gray-700">
                                        <User className="h-5 w-5 text-gray-500" />
                                        <span className="font-medium text-sm hidden sm:block">{user.username}</span>
                                    </div>
                                    <Link to="/dashboard" className="p-2 text-gray-600 hover:text-blue-600" title="Dashboard">
                                        <LayoutDashboard className="h-5 w-5" />
                                    </Link>
                                    <button onClick={logout} className="p-2 text-gray-600 hover:text-red-600" title="Keluar">
                                        <LogOut className="h-5 w-5" />
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link to="/login" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
                                        Masuk
                                    </Link>
                                    <Link to="/register" className="px-4 py-2 rounded-full bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20">
                                        Daftar
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <div className="pt-24 pb-16 sm:pt-32 sm:pb-24 lg:pb-32 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                    <div className="lg:grid lg:grid-cols-12 lg:gap-8">
                        <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left">
                            <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-sm font-semibold mb-6">
                                <span className="flex h-2 w-2 bg-blue-600 rounded-full mr-2"></span>
                                Platform Belajar Masa Depan
                            </div>
                            <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl">
                                <span className="block">Belajar Jadi Lebih</span>
                                <span className="block text-blue-600">Mudah & Menyenangkan</span>
                            </h1>
                            <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                                LazyLearning adalah platform LMS modern yang dirancang untuk membantumu belajar di mana saja dan kapan saja. Akses materi, video, dan kuis dengan mudah.
                            </p>
                            <div className="mt-8 sm:max-w-lg sm:mx-auto sm:text-center lg:text-left lg:mx-0">
                                <Link to="/register" className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-blue-600 hover:bg-blue-700 md:text-lg md:px-10 transition-transform active:scale-95">
                                    Mulai Belajar
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Link>
                            </div>
                        </div>
                        {/* Hero Image / Placeholder */}
                        <div className="mt-12 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-6 lg:flex lg:items-center">
                            <div className="relative mx-auto w-full rounded-2xl shadow-xl lg:max-w-md overflow-hidden bg-white p-2">
                                {/* Decorative mock interface */}
                                <div className="bg-gray-100 aspect-[4/3] rounded-lg flex items-center justify-center text-gray-400">
                                    [Ilustrasi Belajar / 3D Asset]
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* About & Vision/Mission */}
            <div className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-base text-blue-600 font-semibold tracking-wide uppercase">Tentang Kami</h2>
                        <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                            Visi & Misi LazyLearning
                        </p>
                        <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
                            Berkomitmen untuk mencerdaskan kehidupan bangsa melalui teknologi pendidikan yang inklusif.
                        </p>
                    </div>

                    <div className="mt-16">
                        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                            <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow">
                                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 text-blue-600">
                                    <Target className="h-6 w-6" />
                                </div>
                                <h3 className="text-lg font-medium text-gray-900">Visi</h3>
                                <p className="mt-2 text-base text-gray-500">
                                    Menjadi platform edukasi nomor satu yang dapat diakses oleh seluruh lapisan masyarakat Indonesia.
                                </p>
                            </div>

                            <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow">
                                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4 text-green-600">
                                    <BookOpen className="h-6 w-6" />
                                </div>
                                <h3 className="text-lg font-medium text-gray-900">Misi</h3>
                                <p className="mt-2 text-base text-gray-500">
                                    Menyediakan konten pembelajaran berkualitas yang interaktif, mudah dipahami, dan relevan dengan kurikulum.
                                </p>
                            </div>

                            <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow">
                                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4 text-purple-600">
                                    <Users className="h-6 w-6" />
                                </div>
                                <h3 className="text-lg font-medium text-gray-900">Tujuan</h3>
                                <p className="mt-2 text-base text-gray-500">
                                    Membantu siswa memahami materi pelajaran dengan cara yang menyenangkan dan tidak membosankan.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="bg-gray-50 border-t border-gray-200">
                <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                    <p className="text-gray-400 text-sm">© 2025 LazyLearning. All rights reserved.</p>
                    <div className="flex space-x-6 text-gray-400">
                        <span>Made with ❤️ for Education</span>
                    </div>
                </div>
            </footer>
        </div>
    );
}
