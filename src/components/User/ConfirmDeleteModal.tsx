"use client";
import React from "react";
import { Loader2 } from "lucide-react";

interface ConfirmDeleteUserModalProps {
    onConfirm: () => Promise<void>;
    onCancel: () => void;
    isLoading: boolean;
    username?: string;
}

const ConfirmDeleteUserModal: React.FC<ConfirmDeleteUserModalProps> = ({
    onConfirm,
    onCancel,
    isLoading,
    username,
}) => {
    const [error, setError] = React.useState<string | null>(null);

    const handleDelete = async () => {
        setError(null);
        try {
            await onConfirm();
        } catch (err: any) {
            console.error("Delete error:", err);
            setError("Failed to delete user. Please try again.");
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
            <div className="bg-[#1a1a1a] p-8 rounded-xl border border-gray-700 w-full max-w-sm relative">
                <h2 className="text-xl font-bold mb-4 text-white">Confirm Delete</h2>

                <p className="text-gray-400 mb-6">
                    Are you sure you want to delete{" "}
                    <span className="text-white font-semibold">{username}</span>? This
                    action cannot be undone.
                </p>

                {/* Show backend errors */}
                {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

                <div className="flex justify-end gap-4">
                    <button
                        onClick={onCancel}
                        disabled={isLoading}
                        className="px-6 py-2 rounded-lg text-gray-300 hover:bg-gray-700 transition-colors disabled:opacity-50"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleDelete}
                        disabled={isLoading}
                        className="px-6 py-2 rounded-lg bg-red-600 text-white font-semibold hover:bg-red-700 transition-colors flex items-center justify-center w-24 disabled:opacity-50"
                    >
                        {isLoading ? <Loader2 className="animate-spin" /> : "Delete"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ConfirmDeleteUserModal;
