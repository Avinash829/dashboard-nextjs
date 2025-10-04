"use client";
import React from 'react';
import { Loader2, Globe, Hammer, ShieldCheck, RefreshCw, Star, Database } from 'lucide-react';
import { MembershipPlan, Feature } from '../../types/types';
import MembershipModal from '../Membership/MembershipModal';
import ConfirmDeleteModal from '../Membership/ConfirmDeleteModal';
import UserData, { User } from '../User/UserData';
import FeaturesSection from '../Features/FeaturesSection';
import SettingsPage from '../Settings/SettingsPage';
import DashboardHeader from '../Layout/AdminPanelHeader';
import { userApi } from "../../api/userApi";
import { membershipApi } from "../../api/membershipApi";
import MembershipSection from '../Membership/MembershipSection';
import { featuresApi } from "../../api/featuresApi";


interface MainContentProps {
    activePage: string;
}

// Modal state types for membership
interface MembershipModalState {
    type: 'add' | 'edit' | 'delete' | null;
    data: MembershipPlan | null;
    isLoading: boolean;
}

const MainContent: React.FC<MainContentProps> = ({ activePage }) => {
    // USERS
    const [users, setUsers] = React.useState<User[]>([]);
    const [isUserLoading, setIsUserLoading] = React.useState(true);

    React.useEffect(() => {
        if (activePage === "Dashboard") {
            const fetchUsers = async () => {
                setIsUserLoading(true);
                const data = await userApi.getUsers();
                setUsers(data);
                setIsUserLoading(false);
            };
            fetchUsers();
        }
    }, [activePage]);

    // FEATURES
    const initialFeatures: Feature[] = [
        { name: 'SEO Based Sites', icon: Globe, description: 'Automatically optimize your websites for search engines with our built-in SEO tools, improving visibility and driving organic traffic.' },
        { name: 'Build Site', icon: Hammer, description: 'Create stunning, responsive websites in minutes with our intuitive drag-and-drop builder. No coding required.' },
        { name: 'Manage WP Admin Panel', icon: ShieldCheck, description: 'Access and manage all your WordPress admin panels from a single, unified dashboard for ultimate convenience.' },
        { name: 'Updates', icon: RefreshCw, description: 'Keep your sites secure and up-to-date with automated core, theme, and plugin updates, managed effortlessly.' },
    ];
    const [featuresList, setFeaturesList] = React.useState<Feature[]>(initialFeatures);
    const [featureModalOpen, setFeatureModalOpen] = React.useState(false);
    const [editingFeature, setEditingFeature] = React.useState<Feature | null>(null);
    const [featureToDelete, setFeatureToDelete] = React.useState<Feature | null>(null);
    const [isDeletingFeature, setIsDeletingFeature] = React.useState(false);

    const icons = [Globe, Hammer, ShieldCheck, RefreshCw, Star, Database];
    const getRandomIcon = () => icons[Math.floor(Math.random() * icons.length)];

    const handleSaveFeature = async (newFeature: Omit<Feature, "icon"> & { icon?: React.FC<any> }) => {
        setIsDeletingFeature(true); // optional loading state
        try {
            if (editingFeature) {
                const updated = await featuresApi.updateFeature({ ...newFeature, icon: newFeature.icon || getRandomIcon() });
                setFeaturesList(prev => prev.map(f => f.name === editingFeature.name ? updated : f));
            } else {
                const added = await featuresApi.addFeature({ ...newFeature, icon: newFeature.icon || getRandomIcon() });
                setFeaturesList(prev => [...prev, added]);
            }
        } finally {
            setIsDeletingFeature(false);
            setEditingFeature(null);
            setFeatureModalOpen(false);
        }
    };

    const handleConfirmDeleteFeature = async () => {
        if (!featureToDelete) return;
        setIsDeletingFeature(true);
        await featuresApi.deleteFeature(featureToDelete.name);
        setFeaturesList(prev => prev.filter(f => f.name !== featureToDelete.name));
        setFeatureToDelete(null);
        setIsDeletingFeature(false);
    };


    // MEMBERSHIPS 
    const [memberships, setMemberships] = React.useState<MembershipPlan[]>([]);
    const [membershipLoading, setMembershipLoading] = React.useState(true);
    const [membershipError, setMembershipError] = React.useState<string | null>(null);
    const [membershipModalState, setMembershipModalState] = React.useState<MembershipModalState>({
        type: null,
        data: null,
        isLoading: false,
    });

    React.useEffect(() => {
        const fetchMemberships = async () => {
            try {
                setMembershipLoading(true);
                const data = await membershipApi.getMemberships();
                setMemberships(data);
            } catch {
                setMembershipError('Failed to load memberships');
            } finally {
                setMembershipLoading(false);
            }
        };
        if (activePage === 'Membership') fetchMemberships();
    }, [activePage]);

    const handleSaveMembership = async (planData: MembershipPlan | Omit<MembershipPlan, 'id'>) => {
        setMembershipModalState(prev => ({ ...prev, isLoading: true }));
        try {
            if (membershipModalState.type === 'add') {
                const newPlan = await membershipApi.addMembership(planData as Omit<MembershipPlan, 'id'>);
                setMemberships(prev => [...prev, newPlan]);
            } else if (membershipModalState.type === 'edit') {
                const updatedPlan = await membershipApi.updateMembership(planData as MembershipPlan);
                setMemberships(prev => prev.map(p => p.id === updatedPlan.id ? updatedPlan : p));
            }
        } finally {
            setMembershipModalState({ type: null, data: null, isLoading: false });
        }
    };

    const handleDeleteMembership = async () => {
        if (!membershipModalState.data) return;
        setMembershipModalState(prev => ({ ...prev, isLoading: true }));
        try {
            await membershipApi.deleteMembership(membershipModalState.data.id);
            setMemberships(prev => prev.filter(p => p.id !== membershipModalState.data!.id));
        } finally {
            setMembershipModalState({ type: null, data: null, isLoading: false });
        }
    };

    const [searchQuery, setSearchQuery] = React.useState('');
    const filteredMemberships = memberships.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
    const filteredFeatures = featuresList.filter(f =>
        f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        f.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="flex-1 ml-64 bg-transparent text-white p-8">

            {(membershipModalState.type === 'add' || membershipModalState.type === 'edit') && (
                <MembershipModal
                    plan={membershipModalState.data}
                    onSave={handleSaveMembership}
                    onClose={() => setMembershipModalState({ type: null, data: null, isLoading: false })}
                />
            )}
            {membershipModalState.type === 'delete' && membershipModalState.data && (
                <ConfirmDeleteModal
                    onConfirm={handleDeleteMembership}
                    onCancel={() => setMembershipModalState({ type: null, data: null, isLoading: false })}
                    isLoading={membershipModalState.isLoading}
                />
            )}

            <DashboardHeader searchQuery={searchQuery} setSearchQuery={setSearchQuery} activePage={activePage} />

            <h2 className="text-3xl font-bold mb-6">{activePage}</h2>

            {activePage === "Dashboard" && (
                <UserData users={users} setUsers={setUsers} isLoading={isUserLoading} />
            )}

            {activePage === "Membership" && (
                <MembershipSection
                    filteredMemberships={filteredMemberships}
                    isLoading={membershipLoading}
                    error={membershipError}
                    setModalState={setMembershipModalState}
                />
            )}

            {activePage === "Features" && (
                <FeaturesSection
                    featuresList={featuresList}
                    filteredFeatures={filteredFeatures}
                    featureModalOpen={featureModalOpen}
                    setFeatureModalOpen={setFeatureModalOpen}
                    editingFeature={editingFeature}
                    setEditingFeature={setEditingFeature}
                    featureToDelete={featureToDelete}
                    setFeatureToDelete={setFeatureToDelete}
                    isDeletingFeature={isDeletingFeature}
                    handleSaveFeature={handleSaveFeature}
                    handleConfirmDeleteFeature={handleConfirmDeleteFeature}
                />
            )}

            {activePage === "Settings" && <SettingsPage />}
        </div>
    );
};

export default MainContent;
