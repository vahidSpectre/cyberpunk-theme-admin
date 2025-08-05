import type { Product } from '../../../api';
import * as actionTypes from '../../../store/products/actionTypes';

export interface ProductsState {
    readonly loading: boolean;
    readonly products: Product[];
    readonly error: string | null;
}

// FETCH
export interface FetchProductsRequestAction { type: typeof actionTypes.FETCH_PRODUCTS_REQUEST; }
export interface FetchProductsSuccessAction { type: typeof actionTypes.FETCH_PRODUCTS_SUCCESS; payload: Product[]; }
export interface FetchProductsFailureAction { type: typeof actionTypes.FETCH_PRODUCTS_FAILURE; payload: string; }

// CREATE
export interface CreateProductRequestAction { type: typeof actionTypes.CREATE_PRODUCT_REQUEST; payload: Omit<Product, 'id' | 'status'>; }
export interface CreateProductSuccessAction { type: typeof actionTypes.CREATE_PRODUCT_SUCCESS; payload: Product; }
export interface CreateProductFailureAction { type: typeof actionTypes.CREATE_PRODUCT_FAILURE; payload: string; }

// UPDATE
export interface UpdateProductRequestAction { type: typeof actionTypes.UPDATE_PRODUCT_REQUEST; payload: { id: string, data: Partial<Omit<Product, 'id'>> }; }
export interface UpdateProductSuccessAction { type: typeof actionTypes.UPDATE_PRODUCT_SUCCESS; payload: Product; }
export interface UpdateProductFailureAction { type: typeof actionTypes.UPDATE_PRODUCT_FAILURE; payload: string; }

// DELETE
export interface DeleteProductRequestAction { type: typeof actionTypes.DELETE_PRODUCT_REQUEST; payload: string; } // productId
export interface DeleteProductSuccessAction { type: typeof actionTypes.DELETE_PRODUCT_SUCCESS; payload: string; } // productId
export interface DeleteProductFailureAction { type: typeof actionTypes.DELETE_PRODUCT_FAILURE; payload: string; }


export type ProductsAction =
    | FetchProductsRequestAction
    | FetchProductsSuccessAction
    | FetchProductsFailureAction
    | CreateProductRequestAction
    | CreateProductSuccessAction
    | CreateProductFailureAction
    | UpdateProductRequestAction
    | UpdateProductSuccessAction
    | UpdateProductFailureAction
    | DeleteProductRequestAction
    | DeleteProductSuccessAction
    | DeleteProductFailureAction;