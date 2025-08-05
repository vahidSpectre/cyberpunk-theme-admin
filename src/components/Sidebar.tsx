import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { DashboardIcon, UsersIcon, StoryIcon, AnalyticsIcon, NetworkIcon, SettingsIcon, ReservationIcon, FoodMenuIcon, WebsiteSettingsIcon, LogoutIcon, LocationIcon, ProductIcon, ServerIcon, WarningIcon } from './Icons';

const navItems = [
    { icon: DashboardIcon, name: 'Dashboard', path: '/dashboard' },
    { icon: UsersIcon, name: 'Users', path: '/users' },
    { icon: StoryIcon, name: 'Stories', path: '/stories' },
    { icon: WarningIcon, name: 'Moderation', path: '/moderation' },
    {
        icon: ProductIcon,
        name: 'Products',
        path: '/products',
        children: [
            { name: 'Products', path: '/products/all' },
            { name: 'Create Product', path: '/products/create' },
            { name: 'Categories', path: '/products/categories' },
            { name: 'Create Category', path: '/products/categories/create' },
        ],
    },
    { icon: AnalyticsIcon, name: 'Analytics', path: '/analytics' },
    { icon: NetworkIcon, name: 'Network', path: '/network' },
    { icon: LocationIcon, name: 'Locations', path: '/locations' },
    { icon: ServerIcon, name: 'Server Status', path: '/server-status' },
    { icon: ReservationIcon, name: 'Reservations', path: '/reservations' },
    { icon: FoodMenuIcon, name: 'Food Menu', path: '/food-menu' },
    { icon: WebsiteSettingsIcon, name: 'Site Config', path: '/site-config' },
    { icon: SettingsIcon, name: 'Generator Config', path: '/settings' },
];

interface SidebarProps {
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
    onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen, onLogout }) => {
    const location = useLocation();
    const [openMenu, setOpenMenu] = useState<string | null>(null);

    useEffect(() => {
        const activeParent = navItems.find(item =>
            item.children?.some(child => location.pathname.startsWith(child.path))
        );
        if (activeParent) {
            setOpenMenu(activeParent.name);
        } else {
            // If we navigate away from any page with a parent menu, close the menu.
            if (!navItems.some(item => location.pathname.startsWith(item.path))) {
                 setOpenMenu(null);
            }
        }
    }, [location.pathname]);

    const handleLinkClick = () => {
        // Only close sidebar on mobile
        if(window.innerWidth < 768) {
            setIsOpen(false);
        }
    };

    const handleMenuToggle = (menuName: string) => {
        setOpenMenu(prevOpenMenu => (prevOpenMenu === menuName ? null : menuName));
    };

    return (
        <aside
            className={`fixed top-0 left-0 h-screen z-40 bg-black/80 backdrop-blur-xl p-6 border-r border-cyan-500/20 flex flex-col transition-transform duration-300 ease-in-out w-full md:w-64 md:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
            aria-label="Sidebar"
        >
            <div className="flex justify-between items-center mb-10 flex-shrink-0">
                <h1 className="text-2xl font-bold text-cyan-400 tracking-widest uppercase glitch" data-text="Admin">Admin</h1>
                <button
                    aria-label="Close menu"
                    onClick={() => setIsOpen(false)}
                    className="md:hidden h-8 w-8 text-gray-400 hover:text-cyan-300 transition-colors"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-full w-full" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>

            <nav className="flex-grow overflow-y-auto">
                <ul>
                    {navItems.map((item, index) => {
                        const hasChildren = !!item.children;
                        const isParentActive = hasChildren && location.pathname.startsWith(item.path);

                        if (hasChildren) {
                            const isSubMenuOpen = openMenu === item.name;
                            return (
                                <li
                                    key={item.name}
                                    className={`relative mb-2 transition-all duration-500 ${isOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-5'} md:opacity-100 md:translate-x-0`}
                                    style={{ transitionDelay: `${isOpen ? index * 50 : 0}ms` }}
                                >
                                    <button
                                        onClick={() => handleMenuToggle(item.name)}
                                        className={`w-full flex items-center justify-between space-x-3 p-3 rounded-lg transition-all duration-300 group ${isParentActive ? 'bg-cyan-900/60 text-cyan-200' : 'text-gray-400 hover:bg-pink-900/40 hover:text-pink-300'}`}
                                    >
                                        <div className="flex items-center space-x-3">
                                            <item.icon className={`h-5 w-5 transition-transform duration-300 ${isParentActive ? 'scale-110' : 'group-hover:scale-110'}`} />
                                            <span className="text-sm tracking-wider">{item.name}</span>
                                        </div>
                                        <svg className={`h-4 w-4 transition-transform duration-300 ${isSubMenuOpen ? 'rotate-180' : ''}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                                    </button>
                                    {isParentActive && (
                                        <>
                                            <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-cyan-400 pointer-events-none translate-x-2 translate-y-2"></div>
                                            <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-cyan-400 pointer-events-none -translate-x-2 -translate-y-2"></div>
                                            <div className="absolute inset-0 rounded-lg shadow-[0_0_15px_rgba(6,182,212,0.4)] pointer-events-none"></div>
                                        </>
                                    )}
                                    <div className={`transition-[max-height,opacity] duration-300 ease-in-out overflow-hidden ${isSubMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                                        <ul className="overflow-hidden pl-3 mt-2 space-y-2 border-l-2 border-cyan-500/10 ml-5 pt-1 pb-2">
                                            {item.children.map(child => {
                                                const isChildActive = location.pathname === child.path;
                                                return (
                                                    <li key={child.name}>
                                                        <Link
                                                            to={child.path}
                                                            onClick={handleLinkClick}
                                                            className={`flex items-center space-x-3 p-2 rounded-md transition-all duration-300 text-xs tracking-wider ${isChildActive ? 'bg-pink-900/50 text-pink-200' : 'text-gray-500 hover:bg-gray-700/50 hover:text-gray-300'}`}
                                                        >
                                                            <span className='pl-2'>- {child.name}</span>
                                                        </Link>
                                                    </li>
                                                );
                                            })}
                                        </ul>
                                    </div>
                                </li>
                            );
                        }

                        const isActive = location.pathname.startsWith(item.path);
                        return (
                            <li
                                key={item.name}
                                className={`relative mb-2 transition-all duration-500 ${isOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-5'} md:opacity-100 md:translate-x-0`}
                                style={{ transitionDelay: `${isOpen ? index * 50 : 0}ms` }}
                            >
                                <Link
                                    to={item.path}
                                    onClick={handleLinkClick}
                                    className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-300 group ${isActive ? 'bg-cyan-900/60 text-cyan-200' : 'text-gray-400 hover:bg-pink-900/40 hover:text-pink-300'}`}
                                >
                                    <item.icon className={`h-5 w-5 transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
                                    <span className="text-sm tracking-wider">{item.name}</span>
                                </Link>
                                {isActive && (
                                    <>
                                        <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-cyan-400 pointer-events-none translate-x-2 translate-y-2"></div>
                                        <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-cyan-400 pointer-events-none -translate-x-2 -translate-y-2"></div>
                                        <div className="absolute inset-0 rounded-lg shadow-[0_0_15px_rgba(6,182,212,0.4)] pointer-events-none"></div>
                                    </>
                                )}
                            </li>
                        );
                    })}
                </ul>
            </nav>

            <div className="flex-shrink-0 mt-auto pt-6 border-t border-cyan-500/20">
                 <Link
                    to="/profile"
                    onClick={handleLinkClick}
                    className={`block transition-opacity duration-500 mb-4 ${isOpen ? 'opacity-100 delay-300' : 'opacity-0'} md:opacity-100`}
                >
                    <div className="flex items-center space-x-3 p-2 bg-black/20 rounded-lg transition-all hover:bg-cyan-500/10">
                        <img src="https://i.pravatar.cc/48?u=admin_user" alt="Admin" className="w-10 h-10 rounded-full border-2 border-pink-500/70" />
                        <div>
                            <p className="text-white font-bold font-orbitron">Admin</p>
                            <p className="text-xs text-gray-400 font-mono">Agent ID: admin_user</p>
                        </div>
                    </div>
                </Link>
                <div className={`transition-opacity duration-500 mb-4 ${isOpen ? 'opacity-100 delay-300' : 'opacity-0'} md:opacity-100`}>
                    <button
                        onClick={onLogout}
                        className="flex items-center space-x-3 p-3 rounded-lg transition-all duration-300 group w-full text-gray-400 hover:bg-pink-500/20 hover:text-pink-300"
                    >
                        <LogoutIcon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                        <span className="text-sm tracking-wider">Disconnect</span>
                    </button>
                </div>
                <div className={`transition-opacity duration-500 ${isOpen ? 'opacity-100 delay-300' : 'opacity-0'} md:opacity-100 text-center text-xs text-gray-600`}>
                    <p>Ver. 2099.1.1</p>
                    <p>&copy; CyberCorp</p>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;