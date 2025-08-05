import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import PageHeader from '../../components/PageHeader';
import Card from '../../components/Card';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { createCategoryRequest } from '../../store/categories/actions';
import type { CreateCategoryPageProps } from '../../_types/pages/products/CreateCategoryPage.types';

const CategorySchema = Yup.object().shape({
    name: Yup.string().min(3, 'Name is too short').max(50, 'Name is too long').required('Category name is required'),
    description: Yup.string().max(200, 'Description is too long').required('Description is required'),
});


const CreateCategoryPage: React.FC<CreateCategoryPageProps> = ({ triggerSignalLoss }) => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const formik = useFormik({
        initialValues: {
            name: '',
            description: '',
        },
        validationSchema: CategorySchema,
        validateOnChange: true,
        validateOnBlur: true,
        onSubmit: (values, { setSubmitting }) => {
            setSubmitting(true);
            dispatch(createCategoryRequest(values));
            
            setTimeout(() => {
                setSubmitting(false);
                triggerSignalLoss();
                navigate('/products/categories');
            }, 1000);
        }
    });

    const formInputClasses = "w-full bg-black/30 border border-cyan-500/30 rounded-lg p-3 text-white placeholder-gray-500 focus:border-cyan-400 focus:ring-0 transition-all";
    const formLabelClasses = "block text-sm font-medium text-gray-300 mb-2 tracking-wider";
    const formErrorClasses = "text-pink-500 text-xs mt-1 animate-pulse";

    return (
        <div className="p-8">
            <PageHeader title="Create New Category" subtitle="Define a new classification for products" />
            <div className="max-w-2xl mx-auto">
                <Card>
                    <form onSubmit={formik.handleSubmit} className="space-y-8">
                        <div>
                            <label htmlFor="name" className={formLabelClasses}>Category Name</label>
                            <input id="name" type="text" {...formik.getFieldProps('name')} className={formInputClasses} placeholder="e.g., Cyberware" />
                            {formik.touched.name && formik.errors.name ? <div className={formErrorClasses}>{formik.errors.name}</div> : null}
                        </div>
                        
                        <div>
                            <label htmlFor="description" className={formLabelClasses}>Description</label>
                            <textarea id="description" rows={4} {...formik.getFieldProps('description')} className={formInputClasses} placeholder="Brief description of the category..."></textarea>
                            {formik.touched.description && formik.errors.description ? <div className={formErrorClasses}>{formik.errors.description}</div> : null}
                        </div>
                        
                        <div className="flex justify-end pt-4">
                             <button
                                type="submit"
                                disabled={formik.isSubmitting}
                                className="px-8 py-3 bg-cyan-600 text-white font-bold rounded-lg hover:bg-cyan-500 transition-all shadow-[0_0_15px_rgba(6,182,212,0.4)] disabled:bg-gray-600 disabled:cursor-not-allowed"
                            >
                                {formik.isSubmitting ? 'CREATING...' : 'Create Category'}
                            </button>
                        </div>
                    </form>
                </Card>
            </div>
        </div>
    );
};

export default CreateCategoryPage;