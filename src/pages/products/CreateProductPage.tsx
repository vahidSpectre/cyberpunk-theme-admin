import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import PageHeader from '../../components/PageHeader';
import Card from '../../components/Card';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { createProductRequest } from '../../store/products/actions';
import type { CreateProductPageProps } from '../../_types/pages/products/CreateProductPage.types';

const ProductSchema = Yup.object().shape({
    name: Yup.string().min(3, 'Name is too short').max(50, 'Name is too long').required('Product name is required'),
    category: Yup.string().required('Category is required'),
    price: Yup.number().positive('Price must be a positive number').required('Price is required'),
    stock: Yup.number().integer('Stock must be a whole number').min(0, 'Stock cannot be negative').required('Stock is required'),
    description: Yup.string().max(200, 'Description is too long'),
});


const CreateProductPage: React.FC<CreateProductPageProps> = ({ triggerSignalLoss }) => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const formik = useFormik({
        initialValues: {
            name: '',
            category: '',
            price: '' as number | '',
            stock: '' as number | '',
            description: '',
        },
        validationSchema: ProductSchema,
        validateOnChange: true,
        validateOnBlur: true,
        onSubmit: (values, { setSubmitting }) => {
            setSubmitting(true);
            const productData = {
                ...values,
                price: Number(values.price),
                stock: Number(values.stock),
            };
            dispatch(createProductRequest(productData as any)); // `status` will be handled by API/mock
            
            setTimeout(() => {
                setSubmitting(false);
                triggerSignalLoss();
                navigate('/products/all');
            }, 1000);
        }
    });

    const formInputClasses = "w-full bg-black/30 border border-cyan-500/30 rounded-lg p-3 text-white placeholder-gray-500 focus:border-cyan-400 focus:ring-0 transition-all";
    const formLabelClasses = "block text-sm font-medium text-gray-300 mb-2 tracking-wider";
    const formErrorClasses = "text-pink-500 text-xs mt-1 animate-pulse";

    return (
        <div className="p-8">
            <PageHeader title="Create New Product" subtitle="Add a new item to the inventory system" />
            <div className="max-w-4xl mx-auto">
                <Card>
                    <form onSubmit={formik.handleSubmit} className="space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                                <label htmlFor="name" className={formLabelClasses}>Product Name</label>
                                <input id="name" type="text" {...formik.getFieldProps('name')} className={formInputClasses} placeholder="e.g., Gorilla Arms" />
                                {formik.touched.name && formik.errors.name ? <div className={formErrorClasses}>{formik.errors.name}</div> : null}
                            </div>
                            <div>
                                <label htmlFor="category" className={formLabelClasses}>Category</label>
                                <select id="category" {...formik.getFieldProps('category')} className={formInputClasses}>
                                    <option value="">Select a category...</option>
                                    <option>Cyberware</option>
                                    <option>Weaponry</option>
                                    <option>Apparel</option>
                                    <option>Service</option>
                                    <option>Misc</option>
                                </select>
                                {formik.touched.category && formik.errors.category ? <div className={formErrorClasses}>{formik.errors.category}</div> : null}
                            </div>
                            <div>
                                <label htmlFor="price" className={formLabelClasses}>Price (Credits)</label>
                                <input id="price" type="number" {...formik.getFieldProps('price')} className={formInputClasses} placeholder="e.g., 2500" min="0" />
                                {formik.touched.price && formik.errors.price ? <div className={formErrorClasses}>{formik.errors.price}</div> : null}
                            </div>
                             <div>
                                <label htmlFor="stock" className={formLabelClasses}>Stock Quantity</label>
                                <input id="stock" type="number" {...formik.getFieldProps('stock')} className={formInputClasses} placeholder="e.g., 10" min="0" />
                                {formik.touched.stock && formik.errors.stock ? <div className={formErrorClasses}>{formik.errors.stock}</div> : null}
                            </div>
                        </div>

                        <div>
                            <label htmlFor="description" className={formLabelClasses}>Description</label>
                            <textarea id="description" rows={4} {...formik.getFieldProps('description')} className={formInputClasses} placeholder="Brief description of the product..."></textarea>
                            {formik.touched.description && formik.errors.description ? <div className={formErrorClasses}>{formik.errors.description}</div> : null}
                        </div>
                        
                        <div className="flex justify-end pt-4">
                             <button
                                type="submit"
                                disabled={formik.isSubmitting}
                                className="px-8 py-3 bg-cyan-600 text-white font-bold rounded-lg hover:bg-cyan-500 transition-all shadow-[0_0_15px_rgba(6,182,212,0.4)] disabled:bg-gray-600 disabled:cursor-not-allowed"
                            >
                                {formik.isSubmitting ? 'CREATING...' : 'Create Product'}
                            </button>
                        </div>
                    </form>
                </Card>
            </div>
        </div>
    );
};

export default CreateProductPage;