"use client";
import React from 'react';
import { Loader2 } from 'lucide-react';
import { api } from '../../api/api';

interface LoginPageProps { onLogin: () => void; }

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
    const [email, setEmail] = React.useState('admin@webvius.com');
    const [password, setPassword] = React.useState('password');
    const [error, setError] = React.useState('');
    const [isLoading, setIsLoading] = React.useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        try {
            await api.login(email, password);
            onLogin();
        } catch (err: any) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="relative flex items-center justify-center min-h-screen bg-[#111111] text-white font-sans overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top,_rgba(168,85,247,0.05)_0%,_rgba(17,17,17,0)_70%)]"></div>
            <div className="relative w-full max-w-md p-8 space-y-8 bg-[linear-gradient(180deg,_rgba(255,255,255,0.06)_0%,_rgba(255,255,255,0))] rounded-xl border border-gray-800">
                <div className="text-center">
                    <h1 className="text-3xl font-bold text-white mb-2">Webvius</h1>
                    <p className="text-gray-400">Admin Panel Login</p>
                </div>
                <form className="space-y-6" onSubmit={handleSubmit}>
                    <div>
                        <label className="text-sm font-medium text-gray-400">Email Address</label>
                        <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="mt-2 w-full bg-[#1a1a1a] border border-gray-700 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-fuchsia-500" required />
                    </div>
                    <div>
                        <label className="text-sm font-medium text-gray-400">Password</label>
                        <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="mt-2 w-full bg-[#1a1a1a] border border-gray-700 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-fuchsia-500" required />
                    </div>
                    {error && <p className="text-sm text-red-500 text-center">{error}</p>}
                    <button type="submit" className="w-full px-6 py-3 rounded-lg bg-fuchsia-500 text-white font-semibold hover:bg-fuchsia-600 transition-colors flex items-center justify-center" disabled={isLoading}>
                        {isLoading ? <Loader2 className="animate-spin" /> : 'Login'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default LoginPage;
