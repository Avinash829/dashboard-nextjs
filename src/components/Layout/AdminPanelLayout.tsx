"use client";
import React from 'react';
import Sidebar from '../Sidebar/Sidebar';
import MainContent from '../MainContent/MainContent';

interface AdminPanelLayoutProps {
    onLogout: () => void;
}

const AdminPanelLayout: React.FC<AdminPanelLayoutProps> = ({ onLogout }) => {
    const [active, setActive] = React.useState('Dashboard');

    return (
        <div className="relative min-h-screen font-sans bg-[#111111] overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top,_rgba(168,85,247,0.05)_0%,_rgba(17,17,17,0)_70%)]"></div>
            <div className="relative flex w-full">
                <Sidebar active={active} setActive={setActive} onLogout={onLogout} />
                <MainContent activePage={active} />
            </div>
        </div>
    );
};

export default AdminPanelLayout;
