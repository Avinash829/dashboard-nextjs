"use client";
import React from "react";
import { PlusCircle, Edit, Trash2 } from "lucide-react";
import { MembershipPlan } from "../../types/types";
import StarRating from "./StarRating";

interface MembershipSectionProps {
    filteredMemberships: MembershipPlan[];
    isLoading: boolean;
    error: string | null;
    setModalState: React.Dispatch<React.SetStateAction<{
        type: 'add' | 'edit' | 'delete' | null;
        data: MembershipPlan | null;
        isLoading: boolean;
    }>>;
}

const MembershipSection: React.FC<MembershipSectionProps> = ({
    filteredMemberships,
    isLoading,
    error,
    setModalState,
}) => {
    return (
        <div>
            <div className="flex justify-end mb-6">
                <button
                    onClick={() => setModalState({ type: 'add', data: null, isLoading: false })}
                    className="flex items-center gap-2 bg-fuchsia-500 text-white font-semibold px-4 py-2 rounded-lg hover:bg-fuchsia-600 transition-colors"
                >
                    <PlusCircle size={20} /> Add Membership
                </button>
            </div>

            <div className="bg-black p-6 rounded-xl border border-gray-800">
                {isLoading ? (
                    <div className="flex justify-center items-center h-64">
                        <div className="animate-spin text-fuchsia-500">
                            <svg
                                className="w-12 h-12"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                            >
                                <circle
                                    className="opacity-25"
                                    cx="12"
                                    cy="12"
                                    r="10"
                                    stroke="currentColor"
                                    strokeWidth="4"
                                ></circle>
                                <path
                                    className="opacity-75"
                                    fill="currentColor"
                                    d="M4 12a8 8 0 018-8v8H4z"
                                ></path>
                            </svg>
                        </div>
                    </div>
                ) : error ? (
                    <p className="text-center text-red-500">{error}</p>
                ) : (
                    <div className="space-y-4">
                        {filteredMemberships.map(plan => (
                            <div key={plan.id} className="flex justify-between items-start p-4 bg-[#1a1a1a] rounded-lg border border-gray-700">
                                <div className="flex-1">
                                    <h3 className="text-xl font-bold">{plan.name}</h3>
                                    <p className="text-gray-400 mt-1">Price: <span className="text-white font-semibold">${plan.price.toFixed(2)}</span></p>
                                    <p className="text-gray-400 mt-1">Validity: <span className="text-white font-semibold">{plan.validity} days</span></p>
                                    <p className="text-gray-400 mt-1">Description: <span className="text-white">{plan.description}</span></p>
                                    <p className="text-gray-400 mt-1">Purchases: <span className="text-white font-semibold">{plan.purchases.toLocaleString()}</span></p>
                                    <div className="flex items-center gap-2 mt-2">
                                        <StarRating rating={plan.rating} />
                                        <span className="text-sm text-gray-500">({plan.reviewCount} reviews)</span>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-2 ml-4">
                                    <button
                                        onClick={() => setModalState({ type: 'edit', data: plan, isLoading: false })}
                                        className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                                    >
                                        <Edit size={18} /> Update
                                    </button>
                                    <button
                                        onClick={() => setModalState({ type: 'delete', data: plan, isLoading: false })}
                                        className="flex items-center gap-2 text-red-500 hover:text-red-400 transition-colors"
                                    >
                                        <Trash2 size={18} /> Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                        {filteredMemberships.length === 0 && !isLoading && (
                            <p className="text-center text-gray-500 py-8">No membership plans found.</p>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MembershipSection;
