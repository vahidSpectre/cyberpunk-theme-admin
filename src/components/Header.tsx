import React from 'react';
import type { HeaderProps } from '../_types/components/Header.types';
import HamburgerButton from './HamburgerButton';
import GlobalSearchBar from './GlobalSearchBar';
import Notifications from './Notifications';
import { Link } from 'react-router-dom';

const Header: React.FC<HeaderProps> = ({ isSidebarOpen, setSidebarOpen }) => {
    return (
        <header className="sticky top-0 z-30 bg-black/60 backdrop-blur-md">
            <div className="flex items-center justify-between p-4 h-20">
                {/* Left side: Hamburger on mobile, empty on desktop to align with sidebar */}
                <div className="flex items-center space-x-4">
                    <div className="md:hidden">
                        <HamburgerButton isOpen={isSidebarOpen} onClick={() => setSidebarOpen(!isSidebarOpen)} />
                    </div>
                    <Link to="/dashboard" className="hidden md:block text-2xl font-bold text-cyan-400 tracking-widest uppercase glitch" data-text="Admin">
                        Admin
                    </Link>
                </div>
                
                {/* Center: Search Bar */}
                <div className="flex-1 flex justify-center px-4">
                    <div className="w-full max-w-lg">
                        <GlobalSearchBar />
                    </div>
                </div>

                {/* Right side: Notifications & other actions */}
                <div className="flex items-center space-x-4">
                    <Notifications />
                    <Link to="/profile" className="hidden md:block">
                        <img src="https://i.pravatar.cc/48?u=admin_user" alt="Admin" className="w-10 h-10 rounded-full border-2 border-pink-500/70 transition-all hover:border-cyan-400 hover:scale-105" />
                    </Link>
                </div>
            </div>
            <div className="h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
        </header>
    );
};

export default Header;