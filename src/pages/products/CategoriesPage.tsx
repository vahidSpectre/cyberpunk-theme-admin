import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategoriesRequest, deleteCategoryRequest } from '../../store/categories/actions';
import { Link } from 'react-router-dom';
import type { RootState } from '../../store/rootReducer';
import type { Category } from '../../api';
import type { CategoriesPageProps } from '../../_types/pages/products/CategoriesPage.types';
import PageHeader from '../../components/PageHeader';
import Card from '../../components/Card';
import DeleteConfirmationModal from '../../components/DeleteConfirmationModal';
import FallingNumber from '../../components/FallingNumber';

const CategoriesPage: React.FC<CategoriesPageProps> = ({ triggerSignalLoss }) => {
    const dispatch = useDispatch();
    const { categories, loading } = useSelector((state: RootState) => state.categories);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [categoryToDelete, setCategoryToDelete] = useState<Category | null>(null);

    useEffect(() => {
        dispatch(fetchCategoriesRequest());
    }, [dispatch]);

    const openDeleteModal = (category: Category) => {
        setCategoryToDelete(category);
        setIsModalOpen(true);
    };

    const confirmDelete = () => {
        if (!categoryToDelete) return;
        dispatch(deleteCategoryRequest(categoryToDelete.id));
        setIsModalOpen(false);
        setCategoryToDelete(null);
        triggerSignalLoss();
    };

    return (
        <>
            <DeleteConfirmationModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onConfirm={confirmDelete}
                title="Confirm Deletion"
            >
                <p className="text-gray-300">
                    Are you sure you want to delete the category "<strong className="text-pink-400">{categoryToDelete?.name}</strong>"? This may affect existing products.
                </p>
            </DeleteConfirmationModal>
            <div className="p-8">
                <div className="flex flex-wrap justify-between items-center gap-4">
                    <PageHeader title="Product Categories" subtitle="Organize and manage your product classifications" />
                    <Link
                        to="/products/categories/create"
                        className="px-6 py-3 bg-cyan-600 text-white font-bold rounded-lg hover:bg-cyan-500 transition-all shadow-[0_0_15px_rgba(6,182,212,0.4)] self-start"
                    >
                        + Create Category
                    </Link>
                </div>

                {loading && categories.length === 0 ? (
                    <div className="flex items-center justify-center h-full min-h-[50vh]">
                        <p className="text-cyan-400 animate-pulse text-lg tracking-widest">[ LOADING CLASSIFICATION DATA... ]</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-4">
                        {categories.map(category => (
                            <Card key={category.id} title={category.name}>
                                <div className="flex flex-col h-full">
                                    <p className="text-gray-400 flex-grow">{category.description}</p>
                                    <div className="mt-6 pt-4 border-t border-cyan-500/20">
                                        <div className="flex justify-between items-center">
                                            <span className="text-gray-300 font-mono"><FallingNumber value={category.productCount} /> Products</span>
                                            <div className="space-x-2">
                                                <button className="text-cyan-400 hover:text-cyan-200 text-sm font-bold transition-all hover:drop-shadow-[0_0_5px_rgba(6,182,212,0.8)]">Edit</button>
                                                <button onClick={() => openDeleteModal(category)} className="text-pink-400 hover:text-pink-200 text-sm font-bold transition-all hover:drop-shadow-[0_0_5px_rgba(236,72,153,0.8)]">Delete</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        ))}
                         <div className="border-2 border-dashed border-gray-700 rounded-lg flex items-center justify-center min-h-[12rem] hover:border-pink-500/50 hover:bg-pink-900/10 transition-all group">
                            <Link to="/products/categories/create" className="text-center">
                                <span className="text-5xl text-gray-600 group-hover:text-pink-400 transition-colors">+</span>
                                <p className="text-gray-500 group-hover:text-pink-300 font-bold mt-2 transition-colors">Add New Category</p>
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
};

export default CategoriesPage;