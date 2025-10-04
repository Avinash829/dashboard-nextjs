"use client";
import React from "react";
import { X, Loader2 } from "lucide-react";
import type { User } from "./UserData";

interface UserModalProps {
    onSave: (user: User) => Promise<void>;
    onClose: () => void;
    user: User | null;
}

const UserModal: React.FC<UserModalProps> = ({ onSave, onClose, user }) => {
    const isEditing = !!user;

    const [username, setUsername] = React.useState("");
    const [email, setEmail] = React.useState("");
    const [sites, setSites] = React.useState(0);
    const [isLoading, setIsLoading] = React.useState(false);
    const [error, setError] = React.useState<string | null>(null); // 🧠 added error handling

    React.useEffect(() => {
        if (isEditing && user) {
            setUsername(user.username);
            setEmail(user.email);
            setSites(user.sites);
        } else {
            setUsername("");
            setEmail("");
            setSites(0);
        }
    }, [user, isEditing]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!username.trim() || !email.trim()) {
            setError("Please fill all required fields.");
            return;
        }

        setIsLoading(true);
        setError(null);

        try {
            await onSave({
                id: user?.id,
                username: username.trim(),
                email: email.trim(),
                sites: sites || 0,
            });

            onClose();
        } catch (err: any) {
            console.error("Error saving user:", err);
            setError("Failed to save user. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
            <div className="bg-[#1a1a1a] p-6 sm:p-8 rounded-xl border border-gray-700 w-full max-w-lg relative">

                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-500 hover:text-white"
                >
                    <X size={24} />
                </button>

                <h2 className="text-2xl font-bold mb-6">
                    {isEditing ? "Edit User" : "Add User"}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">
                            Username
                        </label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full bg-black border border-gray-600 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">
                            Email
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-black border border-gray-600 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">
                            Sites Added
                        </label>
                        <input
                            type="number"
                            value={sites}
                            onChange={(e) => setSites(Number(e.target.value))}
                            min={0}
                            className="w-full bg-black border border-gray-600 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                        />
                    </div>

                    {/* error message */}
                    {error && <p className="text-red-500 text-sm">{error}</p>}

                    <div className="flex justify-end gap-4 mt-6">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-6 py-2 rounded-lg text-gray-300 hover:bg-gray-700 transition-colors"
                            disabled={isLoading}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="px-6 py-2 rounded-lg bg-fuchsia-500 text-white font-semibold hover:bg-fuchsia-600 transition-colors flex items-center justify-center w-36"
                        >
                            {isLoading ? (
                                <Loader2 className="animate-spin" />
                            ) : isEditing ? (
                                "Save Changes"
                            ) : (
                                "Add User"
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UserModal;
