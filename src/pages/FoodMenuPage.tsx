import React, { useState, useEffect, useMemo } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { fetchFoodMenuRequest, createFoodItemRequest, updateFoodItemRequest, deleteFoodItemRequest } from '../store/foodMenu/actions';
import Card from '../components/Card';
import ToggleSwitch from '../components/ToggleSwitch';
import type { FoodItem } from '../_types/pages/FoodMenuPage.types';
import type { RootState } from '../store/rootReducer';
import DeleteConfirmationModal from '../components/DeleteConfirmationModal';
import CreateConfirmationModal from '../components/CreateConfirmationModal';
import PageHeader from '../components/PageHeader';
import FallingNumber from '../components/FallingNumber';

interface FoodMenuPageProps {
    triggerSignalLoss: () => void;
}

const FoodItemSchema = Yup.object().shape({
    name: Yup.string().min(3, 'Name is too short').max(50, 'Name is too long').required('Item name is required'),
    category: Yup.string().oneOf(['Main', 'Side', 'Beverage', 'Dessert']).required('Category is required'),
    price: Yup.number().positive('Price must be a positive number').required('Price is required'),
    description: Yup.string().max(200, 'Description is too long'),
    available: Yup.boolean().required('Availability is required'),
    image: Yup.mixed<File>()
      .nullable()
      .test('fileSize', 'File is too large (max 2MB)', (value) => {
        if (!value) return true;
        return value.size <= 2 * 1024 * 1024;
      })
      .test('fileType', 'Unsupported file format', (value) => {
        if (!value) return true;
        return ['image/jpeg', 'image/png', 'image/gif'].includes(value.type);
      }),
});

const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = error => reject(error);
    });
};

type FormValues = Yup.InferType<typeof FoodItemSchema>;
type CategoryFilter = FoodItem['category'] | 'All';

const FoodMenuPage: React.FC<FoodMenuPageProps> = ({ triggerSignalLoss }) => {
    const dispatch = useDispatch();
    const { items: menuItems, loading } = useSelector((state: RootState) => state.foodMenu);

    const [selectedItem, setSelectedItem] = useState<FoodItem | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('All');
    
    const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
    const [itemToDelete, setItemToDelete] = useState<FoodItem | null>(null);

    const [isCreateModalOpen, setCreateModalOpen] = useState(false);
    const [formValuesToSubmit, setFormValuesToSubmit] = useState<FormValues | null>(null);

    useEffect(() => {
        dispatch(fetchFoodMenuRequest());
    }, [dispatch]);

    const filteredMenuItems = useMemo(() => {
        if (categoryFilter === 'All') return menuItems;
        return menuItems.filter(item => item.category === categoryFilter);
    }, [menuItems, categoryFilter]);

    const handleFormSubmit = async (values: FormValues) => {
        let imageUrl = selectedItem?.imageUrl;
        if (values.image) {
            imageUrl = await fileToBase64(values.image as File);
        }

        const newOrUpdatedItem: FoodItem = {
            id: selectedItem ? selectedItem.id : `food_${Date.now()}`,
            name: values.name,
            category: values.category as FoodItem['category'],
            price: Number(values.price),
            description: values.description ?? '',
            available: values.available,
            imageUrl,
        };

        if (selectedItem) {
            dispatch(updateFoodItemRequest(newOrUpdatedItem));
        } else {
            dispatch(createFoodItemRequest(newOrUpdatedItem));
        }
        
        setSelectedItem(null);
        setImagePreview(null);
        formik.resetForm();
        triggerSignalLoss();
    };

    const formik = useFormik({
        initialValues: {
            name: selectedItem?.name || '',
            category: selectedItem?.category || ('Main' as FoodItem['category']),
            price: selectedItem?.price || '',
            description: selectedItem?.description || '',
            available: selectedItem?.available ?? true,
            image: null as File | null,
        },
        validationSchema: FoodItemSchema,
        enableReinitialize: true,
        validateOnChange: true,
        validateOnBlur: true,
        onSubmit: (values) => {
            setFormValuesToSubmit(values as FormValues);
            setCreateModalOpen(true);
        },
    });

    useEffect(() => {
        if (selectedItem?.imageUrl) {
            setImagePreview(selectedItem.imageUrl);
        } else if (!selectedItem) {
            setImagePreview(null);
        }
    }, [selectedItem]);

    const handleEdit = (item: FoodItem) => {
        setSelectedItem(item);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleCancelEdit = () => {
        setSelectedItem(null);
        formik.resetForm();
    };

    const openDeleteModal = (item: FoodItem) => {
        setItemToDelete(item);
        setDeleteModalOpen(true);
    };

    const confirmDelete = () => {
        if (!itemToDelete) return;
        dispatch(deleteFoodItemRequest(itemToDelete.id));
        if (selectedItem?.id === itemToDelete.id) {
            handleCancelEdit();
        }
        setDeleteModalOpen(false);
        setItemToDelete(null);
        triggerSignalLoss();
    };

    const confirmCreateOrUpdate = () => {
        if (formValuesToSubmit) {
            handleFormSubmit(formValuesToSubmit);
        }
        setCreateModalOpen(false);
        setFormValuesToSubmit(null);
    };

    const formInputClasses = "w-full bg-black/30 border border-cyan-500/30 rounded-lg p-3 text-white placeholder-gray-500 focus:border-cyan-400 focus:ring-0 transition-all";
    const formLabelClasses = "block text-sm font-medium text-gray-300 mb-2 tracking-wider";
    const formErrorClasses = "text-pink-500 text-xs mt-1 animate-pulse";
    const categories: CategoryFilter[] = ['All', 'Main', 'Side', 'Beverage', 'Dessert'];

    return (
        <>
            <DeleteConfirmationModal isOpen={isDeleteModalOpen} onClose={() => setDeleteModalOpen(false)} onConfirm={confirmDelete} title="Confirm Deletion">
                <p className="text-gray-300">Are you sure you want to delete the item "<strong className="text-pink-400">{itemToDelete?.name}</strong>"?</p>
            </DeleteConfirmationModal>
            
            <CreateConfirmationModal isOpen={isCreateModalOpen} onClose={() => setCreateModalOpen(false)} onConfirm={confirmCreateOrUpdate} title={selectedItem ? "Confirm Update" : "Confirm Creation"} confirmText={selectedItem ? "Update Item" : "Create Item"}>
                <p className="text-gray-300">You are about to {selectedItem ? 'update' : 'create'} the item "<strong className="text-cyan-400">{formValuesToSubmit?.name}</strong>". Do you want to proceed?</p>
            </CreateConfirmationModal>

            <div className="p-8">
                <PageHeader title="Food Menu Management" subtitle="Manage commissary inventory and availability" />
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                    <div className="xl:col-span-1">
                        <Card title={selectedItem ? 'Edit Food Item' : 'Add New Item'}>
                            <form onSubmit={formik.handleSubmit} className="space-y-6">
                                <div>
                                    <label htmlFor="name" className={formLabelClasses}>Item Name</label>
                                    <input id="name" type="text" {...formik.getFieldProps('name')} className={formInputClasses} placeholder="e.g., Synth-Steak" />
                                    {formik.touched.name && formik.errors.name ? <div className={formErrorClasses}>{formik.errors.name}</div> : null}
                                </div>
                                 <div>
                                    <label htmlFor="category" className={formLabelClasses}>Category</label>
                                    <select id="category" {...formik.getFieldProps('category')} className={formInputClasses}>
                                        <option>Main</option> <option>Side</option> <option>Beverage</option> <option>Dessert</option>
                                    </select>
                                    {formik.touched.category && formik.errors.category ? <div className={formErrorClasses}>{formik.errors.category}</div> : null}
                                </div>
                                 <div>
                                    <label htmlFor="price" className={formLabelClasses}>Price (Credits)</label>
                                    <input id="price" type="number" {...formik.getFieldProps('price')} className={formInputClasses} placeholder="e.g., 75" min="0" />
                                    {formik.touched.price && formik.errors.price ? <div className={formErrorClasses}>{formik.errors.price}</div> : null}
                                </div>
                                <div>
                                    <label className={formLabelClasses}>Item Image</label>
                                    <div className="mt-2 flex items-center space-x-6">
                                        {imagePreview ? <img src={imagePreview} alt="Preview" className="w-24 h-24 object-cover rounded-lg border-2 border-cyan-500/50" /> : <div className="w-24 h-24 rounded-lg border-2 border-dashed border-gray-600 flex items-center justify-center bg-black/20"><span className="text-gray-500 text-xs text-center">No Image</span></div>}
                                        <label htmlFor="image-upload" className="cursor-pointer bg-gray-700/80 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-lg transition-all">Upload File</label>
                                        <input id="image-upload" name="image" type="file" className="sr-only" onChange={(event) => {
                                            const file = event.currentTarget.files?.[0];
                                            formik.setFieldValue('image', file || null);
                                            setImagePreview(file ? URL.createObjectURL(file) : selectedItem?.imageUrl || null);
                                        }} accept="image/png, image/jpeg, image/gif" />
                                    </div>
                                    {formik.touched.image && formik.errors.image ? <div className={formErrorClasses}>{formik.errors.image as string}</div> : null}
                                </div>
                                 <div>
                                    <label htmlFor="description" className={formLabelClasses}>Description</label>
                                    <textarea id="description" rows={3} {...formik.getFieldProps('description')} className={formInputClasses} placeholder="Item details..."></textarea>
                                    {formik.touched.description && formik.errors.description ? <div className={formErrorClasses}>{formik.errors.description}</div> : null}
                                </div>
                                 <div>
                                    <ToggleSwitch enabled={formik.values.available} onChange={(enabled) => formik.setFieldValue('available', enabled)} label="Available" />
                                </div>
                                <div className="flex items-center space-x-4 pt-4">
                                    <button type="submit" className="w-full px-6 py-3 bg-cyan-600 text-white font-bold rounded-lg hover:bg-cyan-500 transition-all shadow-[0_0_15px_rgba(6,182,212,0.4)] disabled:bg-gray-600 disabled:cursor-not-allowed" disabled={loading}>
                                        {loading ? 'Processing...' : (selectedItem ? 'Update Item' : 'Save Item')}
                                    </button>
                                    {selectedItem && <button type="button" onClick={handleCancelEdit} className="px-6 py-3 bg-pink-600/80 text-white font-bold rounded-lg hover:bg-pink-500 transition-all">Cancel</button>}
                                </div>
                            </form>
                        </Card>
                    </div>
                    <div className="xl:col-span-2">
                        <div className="bg-gray-900/50 backdrop-blur-sm rounded-lg border border-cyan-500/30 p-4 min-h-[30rem]">
                            <div className="flex items-center space-x-2 mb-4 border-b border-cyan-500/20 pb-4">
                                {categories.map(cat => (
                                    <button
                                        key={cat}
                                        onClick={() => setCategoryFilter(cat)}
                                        className={`px-3 py-1 text-sm font-bold rounded-full transition-all ${categoryFilter === cat ? 'bg-pink-500/80 text-white' : 'bg-black/30 text-gray-400 hover:bg-pink-500/20'}`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                            {loading && menuItems.length === 0 ? (
                                <div className="flex items-center justify-center h-full min-h-[30rem]"><p className="text-cyan-400 animate-pulse text-lg tracking-widest">[ LOADING MENU DATA... ]</p></div>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 overflow-y-auto max-h-[75vh]">
                                    {filteredMenuItems.map(item => (
                                        <div key={item.id} className="bg-black/20 rounded-lg border border-cyan-500/10 relative overflow-hidden group">
                                            <img src={item.imageUrl || 'https://placehold.co/256x256/111827/ec4899?text=N/A'} alt={item.name} className="w-full h-40 object-cover" />
                                            <div className="p-4">
                                                <div className="flex justify-between items-start">
                                                    <div>
                                                        <h4 className="text-lg font-bold text-white font-orbitron">{item.name}</h4>
                                                        <p className="text-sm text-gray-400">{item.category}</p>
                                                    </div>
                                                    <p className="text-xl font-mono text-cyan-300"><FallingNumber value={item.price} /> ₵</p>
                                                </div>
                                                <p className="text-xs text-gray-500 mt-2 h-10">{item.description}</p>
                                                <div className="flex justify-between items-center mt-4">
                                                    <span className={`px-3 py-1 text-xs font-bold rounded-full ${item.available ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                                                        {item.available ? 'AVAILABLE' : 'UNAVAILABLE'}
                                                    </span>
                                                    <div className="space-x-2">
                                                        <button onClick={() => handleEdit(item)} className="text-cyan-400 hover:text-cyan-200 text-sm font-bold transition-all hover:drop-shadow-[0_0_5px_rgba(6,182,212,0.8)]">Edit</button>
                                                        <button onClick={() => openDeleteModal(item)} className="text-pink-400 hover:text-pink-200 text-sm font-bold transition-all hover:drop-shadow-[0_0_5px_rgba(236,72,153,0.8)]">Delete</button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default FoodMenuPage;