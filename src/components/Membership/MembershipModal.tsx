"use client";
import React from 'react';
import { X, Loader2 } from 'lucide-react';
import { MembershipPlan } from '../../types/types';

interface MembershipModalProps {
    onSave: (plan: MembershipPlan | Omit<MembershipPlan, 'id'>) => Promise<void>;
    onClose: () => void;
    plan: MembershipPlan | null;
}

const MembershipModal: React.FC<MembershipModalProps> = ({ onSave, onClose, plan }) => {
    const isEditing = !!plan;

    const [planName, setPlanName] = React.useState('');
    const [price, setPrice] = React.useState(0);
    const [validity, setValidity] = React.useState(30);
    const [description, setDescription] = React.useState('');
    const [purchases, setPurchases] = React.useState(0);
    const [rating, setRating] = React.useState(0);
    const [reviewCount, setReviewCount] = React.useState(0);
    const [isLoading, setIsLoading] = React.useState(false);

    React.useEffect(() => {
        if (isEditing && plan) {
            setPlanName(plan.name);
            setPrice(plan.price);
            setValidity(plan.validity);
            setDescription(plan.description);
            setPurchases(plan.purchases);
            setRating(plan.rating);
            setReviewCount(plan.reviewCount);
        } else {
            setPlanName('');
            setPrice(0);
            setValidity(30);
            setDescription('');
            setPurchases(0);
            setRating(0);
            setReviewCount(0);
        }
    }, [plan, isEditing]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!planName.trim() || !description.trim()) return;

        setIsLoading(true);

        const newPlanData = {
            name: planName,
            price,
            validity,
            description,
            purchases,
            rating,
            reviewCount,
        };

        await onSave(isEditing ? { ...plan!, ...newPlanData } : newPlanData);
        setIsLoading(false);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4 overflow-auto">
            <div className="bg-[#1a1a1a] p-6 sm:p-8 rounded-xl border border-gray-700 w-full max-w-3xl relative">

                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-500 hover:text-white"
                >
                    <X size={24} />
                </button>

                <h2 className="text-2xl font-bold mb-6">{isEditing ? 'Update Membership' : 'Add New Membership'}</h2>

                <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                    <div className="sm:col-span-2 flex flex-col">
                        <label className="text-sm font-medium text-gray-400 mb-2">Plan Name</label>
                        <input
                            type="text"
                            value={planName}
                            onChange={e => setPlanName(e.target.value)}
                            className="w-full bg-black border border-gray-600 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                            required
                        />
                    </div>

                    <div className="flex flex-col">
                        <label className="text-sm font-medium text-gray-400 mb-2">Price ($)</label>
                        <input
                            type="number"
                            value={price}
                            onChange={e => setPrice(Number(e.target.value))}
                            className="w-full bg-black border border-gray-600 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                            min={0}
                            required
                        />
                    </div>

                    <div className="flex flex-col">
                        <label className="text-sm font-medium text-gray-400 mb-2">Validity (days)</label>
                        <input
                            type="number"
                            value={validity}
                            onChange={e => setValidity(Number(e.target.value))}
                            className="w-full bg-black border border-gray-600 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                            min={1}
                            required
                        />
                    </div>

                    <div className="sm:col-span-2 flex flex-col">
                        <label className="text-sm font-medium text-gray-400 mb-2">Description</label>
                        <textarea
                            value={description}
                            onChange={e => setDescription(e.target.value)}
                            className="w-full bg-black border border-gray-600 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-fuchsia-500 resize-none"
                            rows={3}
                            required
                        />
                    </div>

                    <div className="flex flex-col">
                        <label className="text-sm font-medium text-gray-400 mb-2">Purchases</label>
                        <input
                            type="number"
                            value={purchases}
                            onChange={e => setPurchases(Number(e.target.value))}
                            className="w-full bg-black border border-gray-600 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                            min={0}
                        />
                    </div>

                    <div className="flex flex-col">
                        <label className="text-sm font-medium text-gray-400 mb-2">Rating</label>
                        <input
                            type="number"
                            value={rating}
                            onChange={e => setRating(Number(e.target.value))}
                            className="w-full bg-black border border-gray-600 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                            min={0}
                            max={5}
                            step={0.1}
                        />
                    </div>

                    <div className="flex flex-col sm:col-span-2">
                        <label className="text-sm font-medium text-gray-400 mb-2">Review Count</label>
                        <input
                            type="number"
                            value={reviewCount}
                            onChange={e => setReviewCount(Number(e.target.value))}
                            className="w-full bg-black border border-gray-600 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                            min={0}
                        />
                    </div>

                    <div className="sm:col-span-2 flex justify-end gap-4 flex-wrap mt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-6 py-2 rounded-lg text-gray-300 hover:bg-gray-700 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-6 py-2 rounded-lg bg-fuchsia-500 text-white font-semibold hover:bg-fuchsia-600 transition-colors flex items-center justify-center w-full sm:w-36"
                            disabled={isLoading}
                        >
                            {isLoading ? <Loader2 className="animate-spin" /> : (isEditing ? 'Save Changes' : 'Add Plan')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default MembershipModal;
