"use client";
import React from 'react';
import { LayoutDashboard, Users, Gem, Settings, LogOut } from 'lucide-react';

interface SidebarProps {
    active: string;
    setActive: React.Dispatch<React.SetStateAction<string>>;
    onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ active, setActive, onLogout }) => {
    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard' },
        { icon: Users, label: 'Membership' },
        { icon: Gem, label: 'Features' },
        { icon: Settings, label: 'Settings' },
    ];

    return (
        <div className="w-64 bg-black p-6 flex flex-col justify-between h-screen fixed z-10">
            <div>
                <h1 className="text-2xl font-bold text-white mb-12">Webvius</h1>
                <nav className="flex flex-col gap-4">
                    {navItems.map(item => (
                        <button key={item.label} onClick={() => setActive(item.label)} className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-200 ${active === item.label ? 'bg-fuchsia-500 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
                            <item.icon size={20} />
                            <span>{item.label}</span>
                        </button>
                    ))}
                </nav>
            </div>
            <button onClick={onLogout} className="flex items-center justify-center gap-3 w-full px-4 py-3 rounded-lg text-red-500 hover:bg-red-900/20 transition-colors duration-200">
                <LogOut size={20} />
                <span>Logout</span>
            </button>
        </div>
    );
};

export default Sidebar;
