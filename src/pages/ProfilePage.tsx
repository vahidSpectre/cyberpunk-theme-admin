import React, { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { getAdminProfile, updateAdminProfile } from '../api';
import type { User } from '../_types/pages/UsersPage.types';
import type { ProfilePageProps } from '../_types/pages/ProfilePage.types';
import PageHeader from '../components/PageHeader';
import Card from '../components/Card';
import { UsersIcon, StoryIcon, LocationIcon, CameraIcon, KeyIcon } from '../components/Icons';
import FallingNumber from '../components/FallingNumber';

const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = error => reject(error);
    });
};

const ProfileSchema = Yup.object().shape({
    username: Yup.string().min(3, 'Too short').max(20, 'Too long').required('Username is required'),
    email: Yup.string().email('Invalid email address').required('Email is required'),
    location: Yup.object({
        city: Yup.string().required('City is required')
    }),
    avatar: Yup.mixed<File>().nullable()
        .test('fileSize', 'Image is too large (max 2MB)', value => !value || value.size <= 2 * 1024 * 1024)
        .test('fileType', 'Unsupported file format (JPG, PNG)', value => !value || ['image/jpeg', 'image/png'].includes(value.type)),
});

const SecuritySchema = Yup.object().shape({
    currentPasscode: Yup.string().required('Current passcode is required'),
    newPasscode: Yup.string().min(8, 'Passcode must be at least 8 characters').required('New passcode is required'),
    confirmPasscode: Yup.string()
        .oneOf([Yup.ref('newPasscode')], 'Passcodes must match')
        .required('Please confirm your new passcode'),
});

const ProfilePage: React.FC<ProfilePageProps> = ({ triggerSignalLoss }) => {
    const [profile, setProfile] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

    useEffect(() => {
        setLoading(true);
        getAdminProfile()
            .then(data => {
                setProfile(data);
                setAvatarPreview(data.avatarUrl || null);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to load admin profile:", err);
                setLoading(false);
            });
    }, []);

    const profileFormik = useFormik({
        initialValues: {
            username: profile?.username || '',
            email: profile?.email || '',
            location: { city: profile?.location?.city || '' },
            avatar: null as File | null,
        },
        validationSchema: ProfileSchema,
        enableReinitialize: true,
        onSubmit: async (values, { setSubmitting, setStatus }) => {
            if (!profile) return;
            setStatus(null);
            
            let avatarUrl = profile.avatarUrl;
            if (values.avatar) {
                avatarUrl = await fileToBase64(values.avatar);
            }
            
            const updatedData = {
                ...values,
                avatarUrl,
                location: {
                    ...profile.location,
                    city: values.location.city,
                }
            };

            await updateAdminProfile(updatedData);
            setProfile(prev => prev ? {...prev, ...updatedData} : null);
            
            setSubmitting(false);
            setStatus({ success: true, message: "Profile updated!" });
            triggerSignalLoss();
            setTimeout(() => setStatus(null), 3000);
        },
    });

    const securityFormik = useFormik({
        initialValues: { currentPasscode: '', newPasscode: '', confirmPasscode: '' },
        validationSchema: SecuritySchema,
        onSubmit: (values, { setSubmitting, setStatus, resetForm }) => {
            setStatus(null);
            console.log("Updating password...", values.newPasscode); // Don't log real passwords
            // Simulate API call to change password
            setTimeout(() => {
                 // In a real app, you'd check `values.currentPasscode` here
                setStatus({ success: true, message: "Passcode updated successfully!" });
                setSubmitting(false);
                resetForm();
                triggerSignalLoss();
                setTimeout(() => setStatus(null), 3000);
            }, 1000);
        }
    });

    if (loading || !profile) {
        return (
            <div className="p-8 flex items-center justify-center h-full min-h-[calc(100vh-4rem)]">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-cyan-400 animate-pulse">[ LOADING ADMIN PROTOCOL... ]</h2>
                </div>
            </div>
        );
    }
    
    const formInputClasses = "w-full bg-black/30 border border-cyan-500/30 rounded-lg p-3 text-white placeholder-gray-500 focus:border-cyan-400 focus:ring-0 transition-all";
    const formLabelClasses = "block text-sm font-medium text-gray-300 mb-2 tracking-wider";
    const formErrorClasses = "text-pink-500 text-xs mt-1 animate-pulse";
    const successMessageClasses = "text-green-400 text-sm animate-pulse text-right";

    return (
        <div className="p-8">
            <PageHeader title="Admin Profile" subtitle={`Manage your personal settings, agent ID: ${profile.id}`} />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Avatar & Stats */}
                <div className="lg:col-span-1 space-y-8">
                    <Card title="Agent ID">
                        <div className="flex flex-col items-center space-y-4">
                            <div className="relative group">
                                <img
                                    src={avatarPreview || 'https://i.pravatar.cc/128?u=admin_user_placeholder'}
                                    alt="Admin Avatar"
                                    className="w-32 h-32 rounded-full border-4 border-cyan-500/50 shadow-lg shadow-cyan-500/20"
                                />
                                <label htmlFor="avatar-upload" className="absolute inset-0 bg-black/70 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                                    <CameraIcon className="h-10 w-10 text-white" />
                                </label>
                                <input id="avatar-upload" type="file" className="sr-only" accept="image/png, image/jpeg" onChange={(event) => {
                                    const file = event.currentTarget.files?.[0];
                                    profileFormik.setFieldValue('avatar', file || null);
                                    setAvatarPreview(file ? URL.createObjectURL(file) : profile.avatarUrl);
                                }}/>
                            </div>
                             {profileFormik.errors.avatar && <p className={formErrorClasses}>{profileFormik.errors.avatar as string}</p>}
                            <h3 className="text-2xl font-orbitron text-white">{profile.username}</h3>
                            <p className="text-sm text-gray-400 font-mono">{profile.email}</p>
                        </div>
                    </Card>
                    <Card title="Agent Stats">
                        <ul className="space-y-4">
                            <li className="flex justify-between items-center"><span className="flex items-center text-gray-300"><UsersIcon className="h-5 w-5 mr-3 text-cyan-400"/>Status</span><span className="font-mono text-green-400">{profile.status.toUpperCase()}</span></li>
                            <li className="flex justify-between items-center"><span className="flex items-center text-gray-300"><StoryIcon className="h-5 w-5 mr-3 text-cyan-400"/>Stories Authored</span><span className="font-mono text-white"><FallingNumber value={profile.stories} /></span></li>
                            <li className="flex justify-between items-center"><span className="flex items-center text-gray-300"><LocationIcon className="h-5 w-5 mr-3 text-cyan-400"/>Current Sector</span><span className="font-mono text-white">{profile.location?.city}</span></li>
                        </ul>
                    </Card>
                </div>
                {/* Right Column: Edit Forms */}
                <div className="lg:col-span-2 space-y-8">
                    <Card title="Edit Profile Details">
                        <form onSubmit={profileFormik.handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="username" className={formLabelClasses}>Username</label>
                                    <input id="username" type="text" {...profileFormik.getFieldProps('username')} className={formInputClasses} />
                                    {profileFormik.touched.username && profileFormik.errors.username ? <p className={formErrorClasses}>{profileFormik.errors.username}</p> : null}
                                </div>
                                 <div>
                                    <label htmlFor="email" className={formLabelClasses}>Email Address</label>
                                    <input id="email" type="email" {...profileFormik.getFieldProps('email')} className={formInputClasses} />
                                    {profileFormik.touched.email && profileFormik.errors.email ? <p className={formErrorClasses}>{profileFormik.errors.email}</p> : null}
                                </div>
                                <div className="md:col-span-2">
                                     <label htmlFor="location" className={formLabelClasses}>Location / Sector</label>
                                    <input id="location" type="text" {...profileFormik.getFieldProps('location.city')} className={formInputClasses} />
                                    {profileFormik.touched.location?.city && profileFormik.errors.location?.city ? <p className={formErrorClasses}>{profileFormik.errors.location.city}</p> : null}
                                </div>
                            </div>
                             <div className="flex justify-between items-center pt-4">
                                {profileFormik.status?.success && <p className={successMessageClasses}>{profileFormik.status.message}</p>}
                                <button type="submit" disabled={profileFormik.isSubmitting || !profileFormik.dirty} className="ml-auto px-6 py-2 bg-cyan-600 text-white font-bold rounded-lg hover:bg-cyan-500 transition-all disabled:bg-gray-600 disabled:cursor-not-allowed">Save Changes</button>
                             </div>
                        </form>
                    </Card>

                    <Card title="Security">
                         <form onSubmit={securityFormik.handleSubmit} className="space-y-6">
                            <div className="flex items-center text-cyan-300 mb-2">
                                <KeyIcon className="h-5 w-5 mr-3"/>
                                <h4 className="text-lg font-bold">Change Passcode</h4>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="currentPasscode" className={formLabelClasses}>Current Passcode</label>
                                    <input id="currentPasscode" type="password" {...securityFormik.getFieldProps('currentPasscode')} className={formInputClasses} />
                                    {securityFormik.touched.currentPasscode && securityFormik.errors.currentPasscode ? <p className={formErrorClasses}>{securityFormik.errors.currentPasscode}</p> : null}
                                </div>
                                <div></div>
                                <div>
                                    <label htmlFor="newPasscode" className={formLabelClasses}>New Passcode</label>
                                    <input id="newPasscode" type="password" {...securityFormik.getFieldProps('newPasscode')} className={formInputClasses} />
                                    {securityFormik.touched.newPasscode && securityFormik.errors.newPasscode ? <p className={formErrorClasses}>{securityFormik.errors.newPasscode}</p> : null}
                                </div>
                                 <div>
                                    <label htmlFor="confirmPasscode" className={formLabelClasses}>Confirm New Passcode</label>
                                    <input id="confirmPasscode" type="password" {...securityFormik.getFieldProps('confirmPasscode')} className={formInputClasses} />
                                    {securityFormik.touched.confirmPasscode && securityFormik.errors.confirmPasscode ? <p className={formErrorClasses}>{securityFormik.errors.confirmPasscode}</p> : null}
                                </div>
                            </div>
                            <div className="flex justify-between items-center pt-4">
                                {securityFormik.status?.success && <p className={successMessageClasses}>{securityFormik.status.message}</p>}
                                <button type="submit" disabled={securityFormik.isSubmitting || !securityFormik.dirty} className="ml-auto px-6 py-2 bg-pink-600 text-white font-bold rounded-lg hover:bg-pink-500 transition-all disabled:bg-gray-600 disabled:cursor-not-allowed">Update Passcode</button>
                             </div>
                         </form>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;