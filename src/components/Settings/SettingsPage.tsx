"use client";
import React from 'react';
import { Loader2 } from 'lucide-react';
import { api } from '../../api/api';

const SettingsPage: React.FC = () => {
    const [fullName, setFullName] = React.useState('Admin');
    const [password, setPassword] = React.useState('');
    const [isLoading, setIsLoading] = React.useState(false);
    const [message, setMessage] = React.useState('');

    const handleProfileUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);
        setMessage('');
        try {
            const response = await api.updateProfile({ fullName, password });
            setMessage(response.message);
            setPassword('');
        } catch {
            setMessage('Failed to update profile.');
        } finally {
            setIsLoading(false);
            setTimeout(() => setMessage(''), 3000);
        }
    };

    return (
        <div className="space-y-8 max-w-4xl mx-auto">
            <div className="bg-black p-8 rounded-xl border border-gray-800">
                <h3 className="text-xl font-bold mb-6">Profile Settings</h3>
                <form onSubmit={handleProfileUpdate} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="text-sm text-gray-400">Full Name</label>
                            <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} className="mt-2 w-full bg-[#1a1a1a] border border-gray-700 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-fuchsia-500" />
                        </div>
                        <div>
                            <label className="text-sm text-gray-400">Email Address</label>
                            <input type="email" value="admin@webvius.com" className="mt-2 w-full bg-[#1a1a1a] border border-gray-700 rounded-lg py-2 px-4 text-gray-500 cursor-not-allowed" readOnly />
                        </div>
                    </div>
                    <div>
                        <label className="text-sm text-gray-400">New Password</label>
                        <input type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-2 w-full bg-[#1a1a1a] border border-gray-700 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-fuchsia-500" />
                        <p className="text-xs text-gray-500 mt-1">Leave blank to keep current password.</p>
                    </div>
                    <div className="flex justify-end items-center pt-2 gap-4">
                        {message && <p className="text-sm text-green-500">{message}</p>}
                        <button type="submit" className="px-6 py-2 rounded-lg bg-fuchsia-500 text-white font-semibold hover:bg-fuchsia-600 transition-colors flex items-center justify-center w-36" disabled={isLoading}>
                            {isLoading ? <Loader2 className="animate-spin" /> : 'Update Profile'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default SettingsPage;
