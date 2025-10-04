"use client";
import React from "react";
import { Loader2 } from "lucide-react";
import { Feature } from "../../types/types";

interface ConfirmDeleteFeatureModalProps {
    onConfirm: () => void;
    onCancel: () => void;
    isLoading: boolean;
    feature: Feature;
}

const ConfirmDeleteFeatureModal: React.FC<ConfirmDeleteFeatureModalProps> = ({
    onConfirm,
    onCancel,
    isLoading,
    feature,
}) => {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
            <div className="bg-[#1a1a1a] p-8 rounded-xl border border-gray-700 w-full max-w-sm">
                <h2 className="text-xl font-bold mb-4">Confirm Delete</h2>
                <p className="text-gray-400 mb-6">
                    Are you sure you want to delete the feature{" "}
                    <span className="text-white font-semibold">{feature.name}</span>? This
                    action cannot be undone.
                </p>
                <div className="flex justify-end gap-4">
                    <button
                        onClick={onCancel}
                        className="px-6 py-2 rounded-lg text-gray-300 hover:bg-gray-700 transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onConfirm}
                        disabled={isLoading}
                        className="px-6 py-2 rounded-lg bg-red-600 text-white font-semibold hover:bg-red-700 transition-colors flex items-center justify-center w-24"
                    >
                        {isLoading ? <Loader2 className="animate-spin" /> : "Delete"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ConfirmDeleteFeatureModal;
