import React, { useState, useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductsRequest, deleteProductRequest } from '../../store/products/actions';
import { fetchCategoriesRequest } from '../../store/categories/actions';
import type { RootState } from '../../store/rootReducer';
import type { Product } from '../../api';
import type { ProductsPageProps } from '../../_types/pages/products/ProductsPage.types';
import PageHeader from '../../components/PageHeader';
import StatCard from '../../components/StatCard';
import DeleteConfirmationModal from '../../components/DeleteConfirmationModal';
import { ProductIcon, UsersIcon, AnalyticsIcon } from '../../components/Icons';
import FallingNumber from '../../components/FallingNumber';

const ProductsPage: React.FC<ProductsPageProps> = ({ triggerSignalLoss }) => {
    const dispatch = useDispatch();
    const { products, loading: productsLoading } = useSelector((state: RootState) => state.products);
    const { categories, loading: categoriesLoading } = useSelector((state: RootState) => state.categories);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [productToDelete, setProductToDelete] = useState<Product | null>(null);

    useEffect(() => {
        dispatch(fetchProductsRequest());
        dispatch(fetchCategoriesRequest());
    }, [dispatch]);

    const openDeleteModal = (product: Product) => {
        setProductToDelete(product);
        setIsModalOpen(true);
    };

    const confirmDelete = () => {
        if (!productToDelete) return;
        dispatch(deleteProductRequest(productToDelete.id));
        setIsModalOpen(false);
        setProductToDelete(null);
        triggerSignalLoss();
    };
    
    const stats = useMemo(() => {
        const totalProducts = products.length;
        const totalCategories = categories.length;
        const outOfStock = products.filter(p => p.status === 'Out of Stock').length;
        return { totalProducts, totalCategories, outOfStock };
    }, [products, categories]);
    
    const loading = productsLoading || categoriesLoading;

    const getStatusChip = (status: Product['status']) => {
        switch (status) {
            case 'In Stock': return 'bg-green-500/20 text-green-400';
            case 'Low Stock': return 'bg-yellow-500/20 text-yellow-400';
            case 'Out of Stock': return 'bg-red-500/20 text-red-400';
            default: return 'bg-gray-500/20 text-gray-400';
        }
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
                    Are you sure you want to delete the product "<strong className="text-pink-400">{productToDelete?.name}</strong>"? This is irreversible.
                </p>
            </DeleteConfirmationModal>
            <div className="p-8">
                <PageHeader title="Product Inventory" subtitle="Manage all available products and cyberware" />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <StatCard title="Total Products" value={loading && products.length === 0 ? '...' : <FallingNumber value={stats.totalProducts} />} isPositive icon={<ProductIcon className="h-8 w-8" />} />
                    <StatCard title="Total Categories" value={loading && categories.length === 0 ? '...' : <FallingNumber value={stats.totalCategories} />} isPositive icon={<AnalyticsIcon className="h-8 w-8" />} />
                    <StatCard title="Out of Stock" value={loading && products.length === 0 ? '...' : <FallingNumber value={stats.outOfStock} />} isPositive={stats.outOfStock === 0} icon={<UsersIcon className="h-8 w-8" />} />
                </div>

                <div className="bg-gray-900/50 backdrop-blur-sm rounded-lg border border-cyan-500/30 overflow-hidden min-h-[30rem]">
                    {loading && products.length === 0 ? (
                        <div className="flex items-center justify-center h-full min-h-[30rem]">
                            <p className="text-cyan-400 animate-pulse text-lg tracking-widest">[ ACCESSING INVENTORY DATABASE... ]</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left min-w-[768px]">
                                <thead className="bg-black/30">
                                    <tr>
                                        <th scope="col" className="p-4 text-sm font-bold text-cyan-400 tracking-wider">Product</th>
                                        <th scope="col" className="p-4 text-sm font-bold text-cyan-400 tracking-wider">Category</th>
                                        <th scope="col" className="p-4 text-sm font-bold text-cyan-400 tracking-wider text-center">Price</th>
                                        <th scope="col" className="p-4 text-sm font-bold text-cyan-400 tracking-wider text-center">Stock</th>
                                        <th scope="col" className="p-4 text-sm font-bold text-cyan-400 tracking-wider text-center">Status</th>
                                        <th scope="col" className="p-4 text-sm font-bold text-cyan-400 tracking-wider text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {products.map((product) => (
                                        <tr key={product.id} className="border-t border-cyan-500/10 hover:bg-pink-500/10 transition-colors">
                                            <td className="p-4 text-white">
                                                <div className="flex items-center space-x-4">
                                                    <img src={product.imageUrl} alt={product.name} className="w-12 h-12 object-cover rounded-md border-2 border-cyan-500/30" />
                                                    <span>{product.name}</span>
                                                </div>
                                            </td>
                                            <td className="p-4 text-gray-400">{product.category}</td>
                                            <td className="p-4 text-gray-300 text-center font-mono"><FallingNumber value={product.price} /> ₵</td>
                                            <td className="p-4 text-white text-center font-mono"><FallingNumber value={product.stock} /></td>
                                            <td className="p-4 text-center">
                                                <span className={`px-3 py-1 text-xs font-bold rounded-full ${getStatusChip(product.status)}`}>
                                                    {product.status.toUpperCase()}
                                                </span>
                                            </td>
                                            <td className="p-4 text-right">
                                                <button className="text-cyan-400 hover:text-cyan-200 text-sm font-bold transition-all hover:drop-shadow-[0_0_5px_rgba(6,182,212,0.8)]">Edit</button>
                                                <button onClick={() => openDeleteModal(product)} className="ml-4 text-pink-400 hover:text-pink-200 text-sm font-bold transition-all hover:drop-shadow-[0_0_5px_rgba(236,72,153,0.8)]">Delete</button>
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

export default ProductsPage;