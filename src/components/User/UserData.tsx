"use client";
import React from "react";
import { Edit, Trash2, PlusCircle } from "lucide-react";
import UserModal from "./UserModal";
import ConfirmDeleteModal from "./ConfirmDeleteModal";
import { Loader2 } from "lucide-react";

export interface User {
    id?: number;
    username: string;
    email: string;
    sites: number;
}

interface UserDataProps {
    users: User[];
    setUsers: React.Dispatch<React.SetStateAction<User[]>>;
    isLoading?: boolean;
}

const UserData: React.FC<UserDataProps> = ({ users, setUsers, isLoading }) => {

    const [userSearch, setUserSearch] = React.useState("");
    const [sortField, setSortField] = React.useState("username");
    const [currentPage, setCurrentPage] = React.useState(1);
    const itemsPerPage = 5;

    const [isUserModalOpen, setIsUserModalOpen] = React.useState(false);
    const [editingUser, setEditingUser] = React.useState<User | null>(null);

    const [isDeleteModalOpen, setIsDeleteModalOpen] = React.useState(false);
    const [deletingUser, setDeletingUser] = React.useState<User | null>(null);
    const [isDeleting, setIsDeleting] = React.useState(false);

    const filteredUsers = users
        .filter(
            (u) =>
                u.username.toLowerCase().includes(userSearch.toLowerCase()) ||
                u.email.toLowerCase().includes(userSearch.toLowerCase())
        )
        .sort((a, b) => {
            if (sortField === "username") return a.username.localeCompare(b.username);
            if (sortField === "email") return a.email.localeCompare(b.email);
            if (sortField === "sites") return b.sites - a.sites;
            return 0;
        });

    // Pagination
    const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedUsers = filteredUsers.slice(startIndex, startIndex + itemsPerPage);

    // Add and Edit user
    const handleSaveUser = async (user: User) => {
        return new Promise<void>((resolve) => {
            setTimeout(() => {
                setUsers((prev) => {
                    if (user.id) {
                        return prev.map((u) => (u.id === user.id ? user : u));
                    } else {
                        const newUser = { ...user, id: prev.length + 1 };
                        return [...prev, newUser];
                    }
                });
                setIsUserModalOpen(false);
                setEditingUser(null);
                resolve();
            }, 500);
        });
    };

    // Delete user
    const handleConfirmDelete = async () => {
        if (!deletingUser) return;
        setIsDeleting(true);
        setTimeout(() => {
            setUsers((prev) => prev.filter((u) => u.id !== deletingUser.id));
            setIsDeleting(false);
            setIsDeleteModalOpen(false);
            setDeletingUser(null);
        }, 500);
    };

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-64">
                <Loader2 className="animate-spin text-fuchsia-500" size={40} />
            </div>
        );
    }


    return (
        <div>
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                <div className="bg-black p-6 rounded-xl border border-gray-800">
                    <h3 className="text-lg font-semibold text-gray-400 mb-2">Current Users</h3>
                    <p className="text-4xl font-bold">{users.length}</p>
                </div>
                <div className="bg-black p-6 rounded-xl border border-gray-800">
                    <h3 className="text-lg font-semibold text-gray-400 mb-2">Active Sites</h3>
                    <p className="text-4xl font-bold">{users.reduce((acc, u) => acc + u.sites, 0)}</p>
                </div>
                <div className="bg-black p-6 rounded-xl border border-gray-800">
                    <h3 className="text-lg font-semibold text-gray-400 mb-2">Server Status</h3>
                    <p className="text-4xl font-bold text-green-500">Online</p>
                </div>
            </div>

            {/* Users Table */}
            <div className="bg-black p-6 rounded-xl border border-gray-800">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-2xl font-bold">User List</h3>
                    <button
                        onClick={() => {
                            setEditingUser(null);
                            setIsUserModalOpen(true);
                        }}
                        className="flex items-center gap-2 bg-fuchsia-500 text-white font-semibold px-4 py-2 rounded-lg hover:bg-fuchsia-600 transition-colors"
                    >
                        <PlusCircle size={20} /> Add User
                    </button>
                </div>

                {/* Search & Filter */}
                <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-4">
                    <input
                        type="text"
                        placeholder="Search by username or email..."
                        value={userSearch}
                        onChange={(e) => setUserSearch(e.target.value)}
                        className="w-full sm:w-1/3 bg-[#111] border border-gray-700 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                    />
                    <select
                        value={sortField}
                        onChange={(e) => setSortField(e.target.value)}
                        className="bg-[#111] border border-gray-700 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                    >
                        <option value="username">Sort by Username</option>
                        <option value="email">Sort by Email</option>
                        <option value="sites">Sort by Sites</option>
                    </select>
                </div>

                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-gray-700 text-gray-400">
                            <th className="py-3 px-4">Username</th>
                            <th className="py-3 px-4">Email</th>
                            <th className="py-3 px-4">Sites Added</th>
                            <th className="py-3 px-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {paginatedUsers.map((user) => (
                            <tr key={user.id} className="border-b border-gray-800 hover:bg-[#1a1a1a]">
                                <td className="py-3 px-4 font-semibold">{user.username}</td>
                                <td className="py-3 px-4 text-gray-400">{user.email}</td>
                                <td className="py-3 px-4">{user.sites}</td>
                                <td className="py-3 px-4 text-right flex justify-end gap-3">
                                    <button
                                        onClick={() => {
                                            setEditingUser(user);
                                            setIsUserModalOpen(true);
                                        }}
                                        className="flex items-center gap-1 text-gray-400 hover:text-white"
                                    >
                                        <Edit size={16} /> Edit
                                    </button>
                                    <button
                                        onClick={() => {
                                            setDeletingUser(user);
                                            setIsDeleteModalOpen(true);
                                        }}
                                        className="flex items-center gap-1 text-red-500 hover:text-red-400"
                                    >
                                        <Trash2 size={16} /> Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {paginatedUsers.length === 0 && (
                            <tr>
                                <td colSpan={4} className="text-center py-6 text-gray-500">
                                    No users found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>

                <div className="flex justify-between items-center mt-6">
                    <p className="text-sm text-gray-500">
                        Page {currentPage} of {totalPages}
                    </p>
                    <div className="flex gap-2">
                        <button
                            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                            disabled={currentPage === 1}
                            className="px-4 py-2 bg-[#111] rounded-lg border border-gray-700 text-gray-400 disabled:opacity-50"
                        >
                            Prev
                        </button>
                        <button
                            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                            disabled={currentPage === totalPages}
                            className="px-4 py-2 bg-[#111] rounded-lg border border-gray-700 text-gray-400 disabled:opacity-50"
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>

            {isUserModalOpen && (
                <UserModal
                    user={editingUser}
                    onSave={handleSaveUser}
                    onClose={() => setIsUserModalOpen(false)}
                />
            )}

            {isDeleteModalOpen && (
                <ConfirmDeleteModal
                    username={deletingUser?.username || ""}
                    isLoading={isDeleting}
                    onConfirm={handleConfirmDelete}
                    onCancel={() => {
                        setIsDeleteModalOpen(false);
                        setDeletingUser(null);
                    }}
                />
            )}
        </div>
    );
};

export default UserData;
