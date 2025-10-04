"use client";
import React from "react";
import { Search, Bell, UserCircle } from "lucide-react";

interface DashboardHeaderProps {
    searchQuery: string;
    setSearchQuery: (value: string) => void;
    username?: string;
    email?: string;
    activePage: string;
}

const DashboardHeader: React.FC<DashboardHeaderProps> = ({
    searchQuery,
    setSearchQuery,
    username = "Admin",
    email = "admin@webvius.com",
    activePage,
}) => {
    const showSearch = !(activePage === "Dashboard" || activePage === "Settings");

    return (
        <header className="flex items-center mb-10 w-full">
            {showSearch && (
                <div className="relative w-full max-w-md">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                    <input
                        type="text"
                        placeholder="Search..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-black border border-gray-800 rounded-full py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                    />
                </div>
            )}

            <div className="flex items-center gap-6 ml-auto">
                <button className="text-gray-400 hover:text-white">
                    <Bell size={24} />
                </button>
                <div className="flex items-center gap-3">
                    <UserCircle size={32} className="text-gray-500" />
                    <div>
                        <p className="font-semibold">{username}</p>
                        <p className="text-xs text-gray-500">{email}</p>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default DashboardHeader;
