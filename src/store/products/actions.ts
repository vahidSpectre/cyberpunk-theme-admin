import type { Product } from '../../api';
import * as actionTypes from './actionTypes';
import type {
    FetchProductsRequestAction, FetchProductsSuccessAction, FetchProductsFailureAction,
    CreateProductRequestAction, CreateProductSuccessAction, CreateProductFailureAction,
    UpdateProductRequestAction, UpdateProductSuccessAction, UpdateProductFailureAction,
    DeleteProductRequestAction, DeleteProductSuccessAction, DeleteProductFailureAction,
} from '../../_types/store/products/types';

// Fetch
export const fetchProductsRequest = (): FetchProductsRequestAction => ({ type: actionTypes.FETCH_PRODUCTS_REQUEST });
export const fetchProductsSuccess = (products: Product[]): FetchProductsSuccessAction => ({ type: actionTypes.FETCH_PRODUCTS_SUCCESS, payload: products });
export const fetchProductsFailure = (error: string): FetchProductsFailureAction => ({ type: actionTypes.FETCH_PRODUCTS_FAILURE, payload: error });

// Create
export const createProductRequest = (data: Omit<Product, 'id' | 'status'>): CreateProductRequestAction => ({ type: actionTypes.CREATE_PRODUCT_REQUEST, payload: data });
export const createProductSuccess = (product: Product): CreateProductSuccessAction => ({ type: actionTypes.CREATE_PRODUCT_SUCCESS, payload: product });
export const createProductFailure = (error: string): CreateProductFailureAction => ({ type: actionTypes.CREATE_PRODUCT_FAILURE, payload: error });

// Update
export const updateProductRequest = (id: string, data: Partial<Omit<Product, 'id'>>): UpdateProductRequestAction => ({ type: actionTypes.UPDATE_PRODUCT_REQUEST, payload: { id, data } });
export const updateProductSuccess = (product: Product): UpdateProductSuccessAction => ({ type: actionTypes.UPDATE_PRODUCT_SUCCESS, payload: product });
export const updateProductFailure = (error: string): UpdateProductFailureAction => ({ type: actionTypes.UPDATE_PRODUCT_FAILURE, payload: error });

// Delete
export const deleteProductRequest = (id: string): DeleteProductRequestAction => ({ type: actionTypes.DELETE_PRODUCT_REQUEST, payload: id });
export const deleteProductSuccess = (id: string): DeleteProductSuccessAction => ({ type: actionTypes.DELETE_PRODUCT_SUCCESS, payload: id });
export const deleteProductFailure = (error: string): DeleteProductFailureAction => ({ type: actionTypes.DELETE_PRODUCT_FAILURE, payload: error });