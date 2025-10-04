"use client";
import React from "react";
import { X, Loader2, Globe, Hammer, ShieldCheck, RefreshCw, Star, Database } from "lucide-react";
import { Feature } from "../../types/types";

interface FeatureModalProps {
    onSave: (feature: Omit<Feature, "icon"> & { icon: React.FC<any> }) => Promise<void>;
    onClose: () => void;
    feature: Feature | null;
}

const icons = { Globe, Hammer, ShieldCheck, RefreshCw, Star, Database };

const FeatureModal: React.FC<FeatureModalProps> = ({ onSave, onClose, feature }) => {
    const isEditing = !!feature;

    const [name, setName] = React.useState("");
    const [description, setDescription] = React.useState("");
    const [selectedIcon, setSelectedIcon] = React.useState<React.FC<any>>(Globe);
    const [isLoading, setIsLoading] = React.useState(false);
    const [editingFeature, setEditingFeature] = React.useState<Feature | null>(null);


    React.useEffect(() => {
        if (isEditing && feature) {
            setName(feature.name);
            setDescription(feature.description);
            setSelectedIcon(feature.icon || Globe);
        } else {
            setName("");
            setDescription("");
            setSelectedIcon(Globe);
        }
    }, [feature, isEditing]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!name.trim() || !description.trim()) return;

        setIsLoading(true);
        await onSave({
            name,
            description,
            icon: selectedIcon,
        });
        setIsLoading(false);
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4 overflow-auto">
            <div className="bg-[#1a1a1a] p-6 sm:p-8 rounded-xl border border-gray-700 w-full max-w-lg relative">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white">
                    <X size={24} />
                </button>

                <h2 className="text-2xl font-bold mb-6">{isEditing ? "Update Feature" : "Add New Feature"}</h2>

                <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">

                    <div className="flex flex-col">
                        <label className="text-sm font-medium text-gray-400 mb-2">Feature Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full bg-black border border-gray-600 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                            required
                        />
                    </div>

                    <div className="flex flex-col">
                        <label className="text-sm font-medium text-gray-400 mb-2">Description</label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="w-full bg-black border border-gray-600 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-fuchsia-500 resize-none"
                            rows={4}
                            required
                        />
                    </div>

                    <div className="flex flex-col">
                        <label className="text-sm font-medium text-gray-400 mb-2">Select Icon</label>
                        <select
                            value={Object.keys(icons).find(key => icons[key as keyof typeof icons] === selectedIcon)}

                            onChange={(e) => setSelectedIcon(icons[e.target.value as keyof typeof icons])}
                            className="w-full bg-black border border-gray-600 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                        >
                            {Object.keys(icons).map((key) => (
                                <option key={key} value={key}>{key}</option>
                            ))}
                        </select>
                    </div>

                    <div className="flex justify-end gap-4 mt-4 flex-wrap">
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
                            {isLoading ? <Loader2 className="animate-spin" /> : isEditing ? "Save Changes" : "Add Feature"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default FeatureModal;
