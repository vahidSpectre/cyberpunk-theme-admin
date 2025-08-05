import React, { useState, useEffect, useRef } from 'react';
import { getNotifications } from '../api';
import type { Notification } from '../_types/components/Notifications.types';
import { BellIcon, UsersIcon, WarningIcon, InfoIcon } from './Icons';

const timeSince = (date: Date): string => {
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + "y ago";
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + "mo ago";
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + "d ago";
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + "h ago";
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + "m ago";
    return Math.floor(seconds) + "s ago";
};

const NotificationIcon: React.FC<{ type: Notification['type'], className?: string }> = ({ type, className }) => {
    switch(type) {
        case 'info': return <InfoIcon className={`text-cyan-400 ${className}`} />;
        case 'warning': return <WarningIcon className={`text-yellow-400 ${className}`} />;
        default: return <UsersIcon className={`text-green-400 ${className}`} />;
    }
};

const Notifications: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const notificationRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        getNotifications().then(data => {
            setNotifications(data);
            setUnreadCount(data.filter(n => !n.read).length);
        });
    }, []);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleMarkAllAsRead = () => {
        setNotifications(notifications.map(n => ({ ...n, read: true })));
        setUnreadCount(0);
    };

    return (
        <div className="relative" ref={notificationRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="relative text-gray-400 hover:text-cyan-300 transition-colors p-2"
                aria-label="Toggle notifications"
            >
                <BellIcon className="h-6 w-6" />
                {unreadCount > 0 && (
                    <span className="absolute top-1 right-1 block h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-pink-500"></span>
                    </span>
                )}
            </button>
            {isOpen && (
                <div className="absolute top-full mt-2 right-0 w-80 bg-gray-900/80 backdrop-blur-xl border border-cyan-500/30 rounded-lg overflow-hidden shadow-2xl shadow-cyan-500/10 z-50">
                    <div className="flex justify-between items-center p-3 border-b border-cyan-500/20">
                        <h4 className="font-bold text-white">Notifications</h4>
                        <button
                            onClick={handleMarkAllAsRead}
                            className="text-xs text-cyan-400 hover:underline disabled:text-gray-500 disabled:no-underline"
                            disabled={unreadCount === 0}
                        >
                            Mark all as read
                        </button>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                        {notifications.length > 0 ? (
                            <ul>
                                {notifications.map(notif => (
                                    <li key={notif.id} className={`p-3 border-b border-cyan-500/10 ${!notif.read ? 'bg-cyan-500/5' : ''}`}>
                                        <div className="flex items-start space-x-3">
                                            <div className="flex-shrink-0 pt-1">
                                                <NotificationIcon type={notif.type} className="h-5 w-5" />
                                            </div>
                                            <div className="flex-grow">
                                                <p className="text-sm text-gray-200">{notif.message}</p>
                                                <p className="text-xs text-gray-500 mt-1">{timeSince(new Date(notif.timestamp))}</p>
                                            </div>
                                            {!notif.read && <div className="h-2 w-2 rounded-full bg-cyan-400 mt-1 flex-shrink-0"></div>}
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="p-4 text-center text-gray-500">No new notifications.</p>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Notifications;
