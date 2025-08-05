import React, { useState, useMemo, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsersRequest, banUserRequest, unbanUserRequest, deleteUserRequest } from '../store/users/actions';
import type { RootState } from '../store/rootReducer';
import type { User } from '../api';
import DeleteConfirmationModal from '../components/DeleteConfirmationModal';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import { UsersIcon } from '../components/Icons';
import FallingNumber from '../components/FallingNumber';
import ConfirmationModal from '../components/ConfirmationModal';

interface UsersPageProps {
    triggerSignalLoss: () => void;
}

const UsersPage: React.FC<UsersPageProps> = ({ triggerSignalLoss }) => {
    const dispatch = useDispatch();
    const { users, loading, error } = useSelector((state: RootState) => state.users);

    const [searchTerm, setSearchTerm] = useState('');

    const [isBanModalOpen, setBanModalOpen] = useState(false);
    const [userToBan, setUserToBan] = useState<User | null>(null);

    const [isUnbanModalOpen, setUnbanModalOpen] = useState(false);
    const [userToUnban, setUserToUnban] = useState<User | null>(null);

    const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
    const [userToDelete, setUserToDelete] = useState<User | null>(null);

    useEffect(() => {
        dispatch(fetchUsersRequest());
    }, [dispatch]);

    const filteredUsers = useMemo(() =>
        users.filter(user =>
            user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase())
        ), [searchTerm, users]);
    
    // Ban actions
    const openBanModal = (user: User) => {
        setUserToBan(user);
        setBanModalOpen(true);
    };
    const confirmBanUser = () => {
        if (!userToBan) return;
        dispatch(banUserRequest(userToBan.id));
        setBanModalOpen(false);
        setUserToBan(null);
        triggerSignalLoss();
    };

    // Unban actions
    const openUnbanModal = (user: User) => {
        setUserToUnban(user);
        setUnbanModalOpen(true);
    };
    const confirmUnbanUser = () => {
        if (!userToUnban) return;
        dispatch(unbanUserRequest(userToUnban.id));
        setUnbanModalOpen(false);
        setUserToUnban(null);
        triggerSignalLoss();
    };

    // Delete actions
    const openDeleteModal = (user: User) => {
        setUserToDelete(user);
        setDeleteModalOpen(true);
    };
    const confirmDeleteUser = () => {
        if (!userToDelete) return;
        dispatch(deleteUserRequest(userToDelete.id));
        setDeleteModalOpen(false);
        setUserToDelete(null);
        triggerSignalLoss();
    };
    
    const userStats = useMemo(() => {
        const total = users.length;
        const active = users.filter(u => u.status === 'Active').length;
        const banned = total - active;
        return { total, active, banned };
    }, [users]);

    return (
        <>
            <ConfirmationModal
                isOpen={isBanModalOpen}
                onClose={() => setBanModalOpen(false)}
                onConfirm={confirmBanUser}
                title="Confirm User Ban"
                confirmText="Confirm Ban"
                confirmVariant="danger"
            >
                <p className="text-gray-300">
                    Are you sure you want to ban user <strong className="text-pink-400 font-mono">{userToBan?.username}</strong>? This action is reversible, but will immediately revoke all system access.
                </p>
            </ConfirmationModal>

            <ConfirmationModal
                isOpen={isUnbanModalOpen}
                onClose={() => setUnbanModalOpen(false)}
                onConfirm={confirmUnbanUser}
                title="Confirm User Unban"
                confirmText="Confirm Unban"
            >
                <p className="text-gray-300">
                    Are you sure you want to unban user <strong className="text-cyan-400 font-mono">{userToUnban?.username}</strong>? This will restore their system access.
                </p>
            </ConfirmationModal>

             <DeleteConfirmationModal
                isOpen={isDeleteModalOpen}
                onClose={() => setDeleteModalOpen(false)}
                onConfirm={confirmDeleteUser}
                title="Confirm User Deletion"
            >
                <p className="text-gray-300">
                    Are you sure you want to permanently delete user <strong className="text-pink-400 font-mono">{userToDelete?.username}</strong>? This action is irreversible and will remove all their data.
                </p>
            </DeleteConfirmationModal>

            <div className="p-8">
                <PageHeader title="User Management" subtitle="Oversee and manage all registered system agents." />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <StatCard title="Total Users" value={loading && users.length === 0 ? '...' : <FallingNumber value={userStats.total} />} isPositive icon={<UsersIcon className="h-8 w-8" />} />
                    <StatCard title="Active" value={loading && users.length === 0 ? '...' : <FallingNumber value={userStats.active} />} isPositive icon={<UsersIcon className="h-8 w-8" />} />
                    <StatCard title="Banned" value={loading && users.length === 0 ? '...' : <FallingNumber value={userStats.banned} />} isPositive={false} icon={<UsersIcon className="h-8 w-8" />} />
                </div>

                <div className="bg-gray-900/50 backdrop-blur-sm rounded-lg border border-cyan-500/30 overflow-hidden min-h-[30rem]">
                     <div className="p-4 flex justify-end">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search users..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="bg-gray-900/50 border border-pink-500/30 focus:border-pink-500 focus:ring-pink-500 rounded-lg py-2 pl-10 pr-4 text-white placeholder-gray-500 transition-all"
                            />
                            <svg className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                        </div>
                    </div>
                    {loading && users.length === 0 ? (
                        <div className="flex items-center justify-center h-full min-h-[30rem]">
                            <p className="text-cyan-400 animate-pulse text-lg tracking-widest">[ QUERYING USER REGISTRY... ]</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left min-w-[700px]">
                                <thead className="bg-black/30">
                                    <tr>
                                        <th className="p-4 text-sm font-bold text-cyan-400 tracking-wider">User</th>
                                        <th className="p-4 text-sm font-bold text-cyan-400 tracking-wider">Email</th>
                                        <th className="p-4 text-sm font-bold text-cyan-400 tracking-wider text-center">Stories</th>
                                        <th className="p-4 text-sm font-bold text-cyan-400 tracking-wider text-center">Status</th>
                                        <th className="p-4 text-sm font-bold text-cyan-400 tracking-wider text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredUsers.map((user) => (
                                        <tr key={user.id} className="border-t border-cyan-500/10 hover:bg-pink-500/10 transition-colors">
                                            <td className="p-4 text-white">
                                                <div className="flex items-center space-x-3">
                                                    <img src={user.avatarUrl} alt={user.username} className="w-10 h-10 rounded-full border-2 border-cyan-500/50 object-cover" />
                                                    <span className="font-mono">{user.username}</span>
                                                </div>
                                            </td>
                                            <td className="p-4 text-gray-400">{user.email}</td>
                                            <td className="p-4 text-white text-center font-mono"><FallingNumber value={user.stories} /></td>
                                            <td className="p-4 text-center">
                                                <span className={`px-3 py-1 text-xs font-bold rounded-full ${user.status === 'Active' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                                                    {user.status.toUpperCase()}
                                                </span>
                                            </td>
                                            <td className="p-4 text-right space-x-4">
                                                {user.status === 'Active' ? (
                                                    <button onClick={() => openBanModal(user)} className="text-yellow-400 hover:text-yellow-200 text-sm font-bold transition-all hover:drop-shadow-[0_0_5px_rgba(234,179,8,0.8)]">Ban</button>
                                                ) : (
                                                    <button onClick={() => openUnbanModal(user)} className="text-green-400 hover:text-green-200 text-sm font-bold transition-all hover:drop-shadow-[0_0_5px_rgba(74,222,128,0.8)]">Unban</button>
                                                )}
                                                <button onClick={() => openDeleteModal(user)} className="text-pink-400 hover:text-pink-200 text-sm font-bold transition-all hover:drop-shadow-[0_0_5px_rgba(236,72,153,0.8)]">Delete</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default UsersPage;