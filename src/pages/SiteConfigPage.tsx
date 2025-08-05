import React, { useState, useEffect } from 'react';
import { useFormik, FieldArray, getIn } from 'formik';
import * as Yup from 'yup';
import { getSiteConfig } from '../api';
import Card from '../components/Card';
import ToggleSwitch from '../components/ToggleSwitch';
import type { SiteConfig } from '../_types/pages/SiteConfigPage.types';
import PageHeader from '../components/PageHeader';

const SiteConfigSchema = Yup.object().shape({
    siteTitle: Yup.string().min(3, 'Too Short!').max(60, 'Too Long!').required('Site title is required'),
    siteDescription: Yup.string().max(160, 'Description should be 160 characters or less'),
    contactEmail: Yup.string().email('Invalid email address').required('Contact email is required'),
    twitterUrl: Yup.string().url('Must be a valid URL').optional().nullable(),
    facebookUrl: Yup.string().url('Must be a valid URL').optional().nullable(),
    instagramUrl: Yup.string().url('Must be a valid URL').optional().nullable(),
    copyrightText: Yup.string(),
    favicon: Yup.mixed<File>().nullable()
      .test('fileSize', 'Favicon is too large (max 100KB)', (value) => !value || value.size <= 100 * 1024)
      .test('fileType', 'Unsupported format (ICO, PNG, SVG)', (value) => !value || ['image/vnd.microsoft.icon', 'image/x-icon', 'image/png', 'image/svg+xml'].includes(value.type)),
    logo: Yup.mixed<File>().nullable()
      .test('fileSize', 'Logo is too large (max 2MB)', (value) => !value || value.size <= 2 * 1024 * 1024)
      .test('fileType', 'Unsupported format (PNG, JPG, SVG)', (value) => !value || ['image/png', 'image/jpeg', 'image/svg+xml'].includes(value.type)),
    headerLayout: Yup.string().oneOf(['standard', 'centered']).required(),
    headerCtaText: Yup.string().max(25, 'Text is too long'),
    headerCtaLink: Yup.string().max(100, 'Link is too long'),
    stickyHeader: Yup.boolean().required(),
    menuItems: Yup.array().of(
        Yup.object().shape({
            name: Yup.string().max(20, 'Name is too long').required('Menu name is required'),
            subItems: Yup.array().of(
                Yup.object().shape({
                    name: Yup.string().max(30, 'Name is too long').required('Sub-menu name is required'),
                    link: Yup.string().max(100, 'Link is too long').required('Link is required'),
                })
            )
        })
    )
});

const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = error => reject(error);
    });
};

const SiteConfigForm: React.FC<{ initialConfig: SiteConfig }> = ({ initialConfig }) => {
    const [faviconPreview, setFaviconPreview] = useState<string | null>(initialConfig.faviconUrl || null);
    const [logoPreview, setLogoPreview] = useState<string | null>(initialConfig.logoUrl || null);

    const formik = useFormik({
        initialValues: {
            siteTitle: initialConfig.siteTitle || '',
            siteDescription: initialConfig.siteDescription || '',
            contactEmail: initialConfig.contactEmail || '',
            twitterUrl: initialConfig.twitterUrl || '',
            facebookUrl: initialConfig.facebookUrl || '',
            instagramUrl: initialConfig.instagramUrl || '',
            copyrightText: initialConfig.copyrightText || '',
            favicon: null as File | null,
            logo: null as File | null,
            headerLayout: initialConfig.headerLayout || 'standard',
            headerCtaText: initialConfig.headerCtaText || '',
            headerCtaLink: initialConfig.headerCtaLink || '',
            stickyHeader: initialConfig.stickyHeader ?? true,
            menuItems: initialConfig.menuItems || [],
        },
        validationSchema: SiteConfigSchema,
        validateOnChange: true,
        validateOnBlur: true,
        onSubmit: async (values, { setSubmitting, setStatus }) => {
            setStatus(null);
            
            let newFaviconUrl = initialConfig.faviconUrl;
            if (values.favicon) {
                newFaviconUrl = await fileToBase64(values.favicon);
            }
            
            let newLogoUrl = initialConfig.logoUrl;
            if (values.logo) {
                newLogoUrl = await fileToBase64(values.logo);
            }
            
            console.log("Saving updated config:", { ...values, faviconUrl: newFaviconUrl, logoUrl: newLogoUrl });
            
            setFaviconPreview(newFaviconUrl || null);
            setLogoPreview(newLogoUrl || null);
            setSubmitting(false);
            setStatus({ success: true, message: "Configuration saved successfully!" });
            setTimeout(() => setStatus(null), 5000);
        },
    });

    const formInputClasses = "w-full bg-black/30 border border-cyan-500/30 rounded-lg p-3 text-white placeholder-gray-500 focus:border-cyan-400 focus:ring-0 transition-all";
    const formLabelClasses = "block text-sm font-medium text-gray-300 mb-2 tracking-wider";
    const formErrorClasses = "text-pink-500 text-xs mt-1 animate-pulse";

    const FileUploadInput = ({ fieldName, label, preview, setPreview, accept, error, touched }: any) => (
        <div>
            <label htmlFor={fieldName} className={formLabelClasses}>{label}</label>
            <div className="mt-2 flex items-center space-x-6">
                {preview ? (
                    <img src={preview} alt="Preview" className="w-24 h-24 object-contain bg-gray-900/50 p-2 rounded-lg border-2 border-cyan-500/50" />
                ) : (
                    <div className="w-24 h-24 rounded-lg border-2 border-dashed border-gray-600 flex items-center justify-center bg-black/20">
                        <span className="text-gray-500 text-xs text-center">No Image</span>
                    </div>
                )}
                <label htmlFor={`${fieldName}-upload`} className="cursor-pointer bg-gray-700/80 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-lg transition-all">
                    Upload File
                </label>
                <input id={`${fieldName}-upload`} name={fieldName} type="file" className="sr-only" onChange={(event) => {
                    const file = event.currentTarget.files?.[0];
                    formik.setFieldValue(fieldName, file || null);
                    if (file) {
                        setPreview(URL.createObjectURL(file));
                    } else {
                        setPreview(fieldName === 'favicon' ? initialConfig.faviconUrl || null : initialConfig.logoUrl || null);
                    }
                }} accept={accept} />
            </div>
            {touched && error ? <div className={formErrorClasses}>{error as string}</div> : null}
        </div>
    );

    return (
        <form onSubmit={formik.handleSubmit}>
            <div className="max-w-6xl mx-auto space-y-12">
                 <Card title="General Settings" contentClassName="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="md:col-span-2">
                        <label htmlFor="siteTitle" className={formLabelClasses}>Site Title</label>
                        <input id="siteTitle" type="text" {...formik.getFieldProps('siteTitle')} className={formInputClasses} placeholder="Your website's public name" />
                        {formik.touched.siteTitle && formik.errors.siteTitle ? <div className={formErrorClasses}>{formik.errors.siteTitle}</div> : null}
                    </div>
                    <div className="md:col-span-2">
                         <label htmlFor="siteDescription" className={formLabelClasses}>Meta Description</label>
                         <textarea id="siteDescription" rows={3} {...formik.getFieldProps('siteDescription')} className={formInputClasses} placeholder="A short description for search engines (160 characters)"></textarea>
                        {formik.touched.siteDescription && formik.errors.siteDescription ? <div className={formErrorClasses}>{formik.errors.siteDescription}</div> : null}
                    </div>
                     <div>
                        <label htmlFor="contactEmail" className={formLabelClasses}>Public Contact Email</label>
                        <input id="contactEmail" type="email" {...formik.getFieldProps('contactEmail')} className={formInputClasses} placeholder="contact@yourdomain.com" />
                        {formik.touched.contactEmail && formik.errors.contactEmail ? <div className={formErrorClasses}>{formik.errors.contactEmail}</div> : null}
                    </div>
                 </Card>

                 <Card title="Branding & Media" contentClassName="space-y-8">
                    <FileUploadInput
                       fieldName="logo"
                       label="Site Logo"
                       preview={logoPreview}
                       setPreview={setLogoPreview}
                       accept="image/png, image/jpeg, image/svg+xml"
                       error={formik.errors.logo}
                       touched={formik.touched.logo}
                    />
                     <FileUploadInput
                       fieldName="favicon"
                       label="Site Favicon"
                       preview={faviconPreview}
                       setPreview={setFaviconPreview}
                       accept="image/vnd.microsoft.icon, image/x-icon, image/png, image/svg+xml"
                       error={formik.errors.favicon}
                       touched={formik.touched.favicon}
                    />
                 </Card>

                <Card title="Header Configuration" contentClassName="space-y-8">
                    <div>
                        <label className={formLabelClasses}>Header Layout</label>
                        <div className="mt-2 grid grid-cols-2 gap-4">
                            {(['standard', 'centered'] as const).map(layout => (
                                <button
                                    type="button"
                                    key={layout}
                                    onClick={() => formik.setFieldValue('headerLayout', layout)}
                                    className={`p-4 rounded-lg border-2 text-center transition-all capitalize ${formik.values.headerLayout === layout ? 'border-pink-500 bg-pink-500/20 text-white' : 'border-gray-700 hover:border-pink-500/50 bg-gray-900/50 text-gray-400'}`}
                                >
                                    <span className="font-bold block">{layout}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <label htmlFor="headerCtaText" className={formLabelClasses}>CTA Button Text</label>
                            <input id="headerCtaText" type="text" {...formik.getFieldProps('headerCtaText')} className={formInputClasses} placeholder="e.g., Get Started" />
                            {formik.touched.headerCtaText && formik.errors.headerCtaText ? <div className={formErrorClasses}>{formik.errors.headerCtaText}</div> : null}
                        </div>
                        <div>
                            <label htmlFor="headerCtaLink" className={formLabelClasses}>CTA Button Link</label>
                            <input id="headerCtaLink" type="text" {...formik.getFieldProps('headerCtaLink')} className={formInputClasses} placeholder="/contact-us" />
                            {formik.touched.headerCtaLink && formik.errors.headerCtaLink ? <div className={formErrorClasses}>{formik.errors.headerCtaLink}</div> : null}
                        </div>
                    </div>
                    
                    <div>
                        <ToggleSwitch
                            enabled={formik.values.stickyHeader}
                            onChange={(enabled) => formik.setFieldValue('stickyHeader', enabled)}
                            label="Enable Sticky Header"
                        />
                    </div>
                </Card>

                 <Card title="Navigation Menu" contentClassName="space-y-6">
                    <FieldArray
                        name="menuItems"
                        render={arrayHelpers => (
                            <div className="space-y-8">
                                {formik.values.menuItems.map((menuItem, index) => {
                                    const menuItemErrors = getIn(formik.errors, `menuItems[${index}]`);
                                    const menuItemTouched = getIn(formik.touched, `menuItems[${index}]`);

                                    return (
                                        <div key={index} className="bg-black/20 p-4 rounded-lg border border-cyan-500/20">
                                            <div className="flex items-center space-x-4 mb-4">
                                                <div className="flex-grow">
                                                    <label htmlFor={`menuItems.${index}.name`} className={formLabelClasses}>Menu Item Name</label>
                                                    <input {...formik.getFieldProps(`menuItems.${index}.name`)} className={formInputClasses} placeholder="e.g., Products"/>
                                                </div>
                                                <button type="button" onClick={() => arrayHelpers.remove(index)} className="mt-8 px-4 py-2 bg-pink-600/80 text-white font-bold rounded-lg hover:bg-pink-500 transition-all h-fit">
                                                    Delete
                                                </button>
                                            </div>
                                            {getIn(menuItemTouched, 'name') && getIn(menuItemErrors, 'name') ? <div className={formErrorClasses}>{getIn(menuItemErrors, 'name')}</div> : null}

                                            <h4 className="text-sm text-cyan-300 mt-6 mb-2 ml-1 tracking-wider">Sub-Items:</h4>
                                            <FieldArray
                                                name={`menuItems.${index}.subItems`}
                                                render={subArrayHelpers => (
                                                    <div className="space-y-4 pl-4 border-l-2 border-cyan-500/20">
                                                        {menuItem.subItems && menuItem.subItems.map((subItem, subIndex) => {
                                                             const subItemErrors = getIn(formik.errors, `menuItems[${index}].subItems[${subIndex}]`);
                                                             const subItemTouched = getIn(formik.touched, `menuItems[${index}].subItems[${subIndex}]`);
                                                            return (
                                                            <div key={subIndex} className="flex items-start space-x-4">
                                                                <div className="flex-grow space-y-2">
                                                                    <input {...formik.getFieldProps(`menuItems[${index}].subItems[${subIndex}].name`)} className={formInputClasses + ' text-sm'} placeholder="Sub-item name"/>
                                                                    {getIn(subItemTouched, 'name') && getIn(subItemErrors, 'name') ? <div className={formErrorClasses}>{getIn(subItemErrors, 'name')}</div> : null}
                                                                    <input {...formik.getFieldProps(`menuItems[${index}].subItems[${subIndex}].link`)} className={formInputClasses + ' text-sm'} placeholder="/page/link"/>
                                                                    {getIn(subItemTouched, 'link') && getIn(subItemErrors, 'link') ? <div className={formErrorClasses}>{getIn(subItemErrors, 'link')}</div> : null}
                                                                </div>
                                                                <button type="button" onClick={() => subArrayHelpers.remove(subIndex)} className="px-3 py-1.5 text-xs bg-pink-800/80 text-white font-bold rounded-md hover:bg-pink-700 transition-all mt-1">
                                                                    Remove
                                                                </button>
                                                            </div>
                                                        )})}
                                                        <button type="button" onClick={() => subArrayHelpers.push({ name: '', link: '' })} className="text-cyan-400 hover:text-cyan-200 text-sm font-bold transition-all hover:drop-shadow-[0_0_5px_rgba(6,182,212,0.8)]">+ Add Sub-Item</button>
                                                    </div>
                                                )}
                                            />
                                        </div>
                                    );
                                })}
                                <button type="button" onClick={() => arrayHelpers.push({ name: '', subItems: [] })} className="w-full mt-4 px-6 py-3 bg-cyan-600/50 border border-cyan-500 text-white font-bold rounded-lg hover:bg-cyan-500/50 transition-all">
                                    + Add New Menu Item
                                </button>
                            </div>
                        )}
                    />
                </Card>
                 
                  <Card title="Social & Footer" contentClassName="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <label htmlFor="twitterUrl" className={formLabelClasses}>Twitter URL</label>
                        <input id="twitterUrl" type="url" {...formik.getFieldProps('twitterUrl')} className={formInputClasses} placeholder="https://twitter.com/yourhandle" />
                        {formik.touched.twitterUrl && formik.errors.twitterUrl ? <div className={formErrorClasses}>{formik.errors.twitterUrl}</div> : null}
                    </div>
                    <div>
                        <label htmlFor="facebookUrl" className={formLabelClasses}>Facebook URL</label>
                        <input id="facebookUrl" type="url" {...formik.getFieldProps('facebookUrl')} className={formInputClasses} placeholder="https://facebook.com/yourpage" />
                        {formik.touched.facebookUrl && formik.errors.facebookUrl ? <div className={formErrorClasses}>{formik.errors.facebookUrl}</div> : null}
                    </div>
                     <div>
                        <label htmlFor="instagramUrl" className={formLabelClasses}>Instagram URL</label>
                        <input id="instagramUrl" type="url" {...formik.getFieldProps('instagramUrl')} className={formInputClasses} placeholder="https://instagram.com/yourhandle" />
                        {formik.touched.instagramUrl && formik.errors.instagramUrl ? <div className={formErrorClasses}>{formik.errors.instagramUrl}</div> : null}
                    </div>
                    <div className="md:col-span-2">
                         <label htmlFor="copyrightText" className={formLabelClasses}>Copyright Text</label>
                         <input id="copyrightText" type="text" {...formik.getFieldProps('copyrightText')} className={formInputClasses} placeholder="© YEAR Your Company Name" />
                        {formik.touched.copyrightText && formik.errors.copyrightText ? <div className={formErrorClasses}>{formik.errors.copyrightText}</div> : null}
                    </div>
                 </Card>

                <div className="flex justify-end items-center">
                    {formik.status?.success && <p className="text-green-400 mr-6 animate-pulse">{formik.status.message}</p>}
                    <button type="submit" className="px-8 py-3 bg-cyan-600 text-white font-bold rounded-lg hover:bg-cyan-500 transition-all shadow-[0_0_15px_rgba(6,182,212,0.4)] disabled:bg-gray-600 disabled:cursor-not-allowed" disabled={formik.isSubmitting || !formik.dirty}>
                       {formik.isSubmitting ? 'Saving...' : 'Save Configuration'}
                    </button>
                </div>
            </div>
        </form>
    );
};


const SiteConfigPage: React.FC = () => {
    const [config, setConfig] = useState<SiteConfig | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        getSiteConfig()
            .then(data => {
                setConfig(data);
            })
            .catch(err => console.error("Failed to fetch site config:", err))
            .finally(() => setLoading(false));
    }, []);

    if (loading) {
        return (
            <div className="p-8 flex items-center justify-center h-full min-h-[calc(100vh-4rem)]">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-cyan-400 animate-pulse">[ LOADING CONFIGURATION MATRIX... ]</h2>
                </div>
            </div>
        );
    }

    if (!config) {
        return (
             <div className="p-8 flex items-center justify-center h-full min-h-[calc(100vh-4rem)]">
                <div className="text-center">
                    <h2 className="text-xl font-bold text-red-500">[ CONFIGURATION DATA CORRUPTED. UNABLE TO LOAD. ]</h2>
                </div>
            </div>
        );
    }
    
    return (
        <div className="p-8">
            <PageHeader title="Site Configuration" subtitle="Manage global website settings, branding, and navigation" />
            <SiteConfigForm initialConfig={config} />
        </div>
    );
};

export default SiteConfigPage;