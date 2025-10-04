"use client";
import React from "react";
import { PlusCircle, Edit, Trash2 } from "lucide-react";
import { Feature } from "../../types/types";
import FeatureModal from "./FeatureModal";
import ConfirmDeleteFeatureModal from "./ConfirmDeleteFeatureModal";

interface FeaturesSectionProps {
    featuresList: Feature[];
    filteredFeatures: Feature[];
    featureModalOpen: boolean;
    setFeatureModalOpen: (open: boolean) => void;
    editingFeature: Feature | null;
    setEditingFeature: (feature: Feature | null) => void;
    featureToDelete: Feature | null;
    setFeatureToDelete: (feature: Feature | null) => void;
    isDeletingFeature: boolean;
    handleSaveFeature: (feature: Omit<Feature, "icon"> & { icon?: React.FC<any> }) => Promise<void>;
    handleConfirmDeleteFeature: () => void;
}

const FeaturesSection: React.FC<FeaturesSectionProps> = ({
    featuresList,
    filteredFeatures,
    featureModalOpen,
    setFeatureModalOpen,
    editingFeature,
    setEditingFeature,
    featureToDelete,
    setFeatureToDelete,
    isDeletingFeature,
    handleSaveFeature,
    handleConfirmDeleteFeature,
}) => {
    const handleDeleteFeature = (feature: Feature) => {
        setFeatureToDelete(feature);
    };

    return (
        <div>
            <div className="flex justify-end mb-6">
                <button
                    onClick={() => { setFeatureModalOpen(true); setEditingFeature(null); }}
                    className="flex items-center gap-2 bg-fuchsia-500 text-white font-semibold px-4 py-2 rounded-lg hover:bg-fuchsia-600 transition-colors"
                >
                    <PlusCircle size={20} /> Add Feature
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredFeatures.map((feature) => (
                    <div
                        key={feature.name}
                        className="bg-black p-6 rounded-xl border border-gray-800 flex justify-between items-start"
                    >
                        <div className="flex items-start gap-4 flex-1">
                            <feature.icon className="text-fuchsia-500 mt-1 flex-shrink-0" size={24} />
                            <div>
                                <h3 className="text-xl font-bold">{feature.name}</h3>
                                <p className="text-gray-400 mt-2">{feature.description}</p>
                            </div>
                        </div>

                        <div className="flex flex-col gap-2 ml-4">
                            <button
                                onClick={() => { setFeatureModalOpen(true); setEditingFeature(feature); }}
                                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                            >
                                <Edit size={18} /> Update
                            </button>
                            <button
                                onClick={() => handleDeleteFeature(feature)}
                                className="flex items-center gap-2 text-red-500 hover:text-red-400 transition-colors"
                            >
                                <Trash2 size={18} /> Delete
                            </button>
                        </div>
                    </div>
                ))}
                {filteredFeatures.length === 0 && (
                    <p className="text-center text-gray-500 col-span-2 py-8">No features found.</p>
                )}
            </div>

            {featureModalOpen && (
                <FeatureModal
                    onSave={handleSaveFeature}
                    onClose={() => setFeatureModalOpen(false)}
                    feature={editingFeature}
                />
            )}
            {featureToDelete && (
                <ConfirmDeleteFeatureModal
                    feature={featureToDelete}
                    isLoading={isDeletingFeature}
                    onConfirm={handleConfirmDeleteFeature}
                    onCancel={() => setFeatureToDelete(null)}
                />
            )}
        </div>
    );
};

export default FeaturesSection;
