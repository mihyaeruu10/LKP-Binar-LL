import React from 'react';
import AdminLayout from '../../layouts/AdminLayout';

export default function AdminModules() {
    return (
        <AdminLayout>
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900">Manajemen Modul</h1>
                <p className="text-gray-500">Kelola modul untuk setiap materi.</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm text-center">
                <p className="text-gray-500">Fitur ini akan segera hadir. Saat ini anda bisa mengedit modul melalui Mock Data.</p>
            </div>
        </AdminLayout>
    )
}
