import { Feature } from "../types/types";

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

let features: Feature[] = [
    {
        name: 'SEO Based Sites',
        description: 'Automatically optimize your websites for search engines with our built-in SEO tools, improving visibility and driving organic traffic.',
        icon: require('lucide-react').Globe,
    },
    {
        name: 'Build Site',
        description: 'Create stunning, responsive websites in minutes with our intuitive drag-and-drop builder. No coding required.',
        icon: require('lucide-react').Hammer,
    },
    {
        name: 'Manage WP Admin Panel',
        description: 'Access and manage all your WordPress admin panels from a single, unified dashboard for ultimate convenience.',
        icon: require('lucide-react').ShieldCheck,
    },
    {
        name: 'Updates',
        description: 'Keep your sites secure and up-to-date with automated core, theme, and plugin updates, managed effortlessly.',
        icon: require('lucide-react').RefreshCw,
    },
];

export const featuresApi = {
    getFeatures: async (): Promise<Feature[]> => {
        await delay(500); // simulate network latency
        return [...features];
    },

    addFeature: async (newFeature: Omit<Feature, "icon"> & { icon?: React.FC<any> }): Promise<Feature> => {
        await delay(500);
        const feature: Feature = {
            ...newFeature,
            icon: newFeature.icon || require('lucide-react').Globe,
        };
        features.push(feature);
        return feature;
    },

    updateFeature: async (updatedFeature: Feature): Promise<Feature> => {
        await delay(500);
        features = features.map(f => f.name === updatedFeature.name ? updatedFeature : f);
        return updatedFeature;
    },

    deleteFeature: async (featureName: string): Promise<void> => {
        await delay(500);
        features = features.filter(f => f.name !== featureName);
    },
};
