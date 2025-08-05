import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useNavigate } from 'react-router-dom';
import type { LoginPageProps } from '../_types/pages/LoginPage.types';

const LoginSchema = Yup.object().shape({
    agentId: Yup.string().required('Agent ID required.'),
    passcode: Yup.string().required('Passcode is required.'),
});

const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    const formik = useFormik({
        initialValues: {
            agentId: 'admin',
            passcode: '1',
            rememberMe: false,
        },
        validationSchema: LoginSchema,
        validateOnChange: true,
        validateOnBlur: true,
        onSubmit: (values, { setSubmitting }) => {
            setError(null);
            setSubmitting(true);
            
            // Simulate API call
            setTimeout(() => {
                // Dummy authentication logic
                if (values.agentId === 'admin' && values.passcode === '1') {
                    onLoginSuccess();
                    navigate('/dashboard');
                } else {
                    setError('Access Denied: Invalid credentials.');
                    setSubmitting(false);
                }
            }, 1500);
        }
    });

    const inputStyle = "w-full bg-transparent border-2 border-cyan-500/30 focus:border-cyan-400 focus:ring-0 rounded-none p-3 text-white placeholder-gray-500 transition-all font-mono tracking-widest text-lg";
    const errorStyle = "text-pink-500 text-sm mt-2 text-center font-mono animate-pulse";
    
    return (
        <div className="flex items-center justify-center min-h-screen p-4">
            <div className="w-full max-w-md relative">
                {/* Decorative Elements */}
                <div className="absolute -inset-2 bg-gradient-to-r from-pink-600 to-cyan-500 rounded-lg blur-xl opacity-20 animate-pulse"></div>
                <div className="absolute -inset-0.5 border-2 border-cyan-500/50 rounded-lg"></div>

                <div className="relative bg-black/80 backdrop-blur-lg rounded-lg p-8 z-10">
                    <div className="text-center mb-8">
                        <h1 className="text-4xl font-orbitron text-cyan-400 glitch" data-text="[ACCESS_NODE]">
                           [ACCESS_NODE]
                        </h1>
                        <p className="text-gray-500 tracking-widest mt-2">Agent Authentication Required</p>
                    </div>

                    <form onSubmit={formik.handleSubmit} className="space-y-6">
                        <div>
                             <label htmlFor="agentId" className="block text-cyan-300 mb-2 font-mono text-sm tracking-wider">[ AGENT ID ]</label>
                            <input
                                id="agentId"
                                type="text"
                                {...formik.getFieldProps('agentId')}
                                className={inputStyle}
                                placeholder=">_"
                                disabled={formik.isSubmitting}
                            />
                            {formik.touched.agentId && formik.errors.agentId && <div className={errorStyle}>{formik.errors.agentId}</div>}
                        </div>
                        <div>
                             <label htmlFor="passcode" className="block text-cyan-300 mb-2 font-mono text-sm tracking-wider">[ PASSCODE ]</label>
                            <input
                                id="passcode"
                                type="password"
                                {...formik.getFieldProps('passcode')}
                                className={inputStyle}
                                placeholder=">_••••••••"
                                disabled={formik.isSubmitting}
                            />
                            {formik.touched.passcode && formik.errors.passcode && <div className={errorStyle}>{formik.errors.passcode}</div>}
                        </div>

                        {error && <div className={`${errorStyle} p-3 bg-pink-500/10 border border-pink-500/20`}>{error}</div>}

                        <div className="flex items-center justify-between">
                            <label className="flex items-center text-sm text-gray-400 font-mono group cursor-pointer">
                                <input
                                    type="checkbox"
                                    {...formik.getFieldProps('rememberMe')}
                                    className="h-4 w-4 bg-gray-900 border-cyan-500/50 text-cyan-500 focus:ring-cyan-500 rounded-sm accent-cyan-500"
                                />
                                <span className="ml-2 group-hover:text-cyan-300 transition-colors">MAINTAIN DATALINK</span>
                            </label>
                        </div>

                        <div className="pt-4">
                            <button
                                type="submit"
                                disabled={formik.isSubmitting || !formik.isValid}
                                className="w-full relative inline-flex items-center justify-center p-0.5 mb-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-cyan-500 to-pink-500 group-hover:from-cyan-500 group-hover:to-pink-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-cyan-800 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <span className="w-full relative px-5 py-3.5 transition-all ease-in duration-75 bg-black rounded-md group-hover:bg-opacity-0 text-white font-orbitron text-lg tracking-widest">
                                    {formik.isSubmitting ? '[ AUTHENTICATING... ]' : '[ INITIATE CONNECTION ]'}
                                </span>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center text-sm">
                <p className="text-green-400 font-mono tracking-widest flicker">[ SYSTEM STATUS: NOMINAL ]</p>
            </div>
        </div>
    );
};

export default LoginPage;