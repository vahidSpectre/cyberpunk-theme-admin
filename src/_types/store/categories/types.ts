import type { Category } from '../../../api';
import * as actionTypes from '../../../store/categories/actionTypes';

export interface CategoriesState {
    readonly loading: boolean;
    readonly categories: Category[];
    readonly error: string | null;
}

// FETCH
export interface FetchCategoriesRequestAction { type: typeof actionTypes.FETCH_CATEGORIES_REQUEST; }
export interface FetchCategoriesSuccessAction { type: typeof actionTypes.FETCH_CATEGORIES_SUCCESS; payload: Category[]; }
export interface FetchCategoriesFailureAction { type: typeof actionTypes.FETCH_CATEGORIES_FAILURE; payload: string; }

// CREATE
export interface CreateCategoryRequestAction { type: typeof actionTypes.CREATE_CATEGORY_REQUEST; payload: Omit<Category, 'id' | 'productCount'>; }
export interface CreateCategorySuccessAction { type: typeof actionTypes.CREATE_CATEGORY_SUCCESS; payload: Category; }
export interface CreateCategoryFailureAction { type: typeof actionTypes.CREATE_CATEGORY_FAILURE; payload: string; }

// UPDATE
export interface UpdateCategoryRequestAction { type: typeof actionTypes.UPDATE_CATEGORY_REQUEST; payload: { id: string, data: Partial<Omit<Category, 'id'>> }; }
export interface UpdateCategorySuccessAction { type: typeof actionTypes.UPDATE_CATEGORY_SUCCESS; payload: Category; }
export interface UpdateCategoryFailureAction { type: typeof actionTypes.UPDATE_CATEGORY_FAILURE; payload: string; }

// DELETE
export interface DeleteCategoryRequestAction { type: typeof actionTypes.DELETE_CATEGORY_REQUEST; payload: string; } // categoryId
export interface DeleteCategorySuccessAction { type: typeof actionTypes.DELETE_CATEGORY_SUCCESS; payload: string; } // categoryId
export interface DeleteCategoryFailureAction { type: typeof actionTypes.DELETE_CATEGORY_FAILURE; payload: string; }


export type CategoriesAction =
    | FetchCategoriesRequestAction
    | FetchCategoriesSuccessAction
    | FetchCategoriesFailureAction
    | CreateCategoryRequestAction
    | CreateCategorySuccessAction
    | CreateCategoryFailureAction
    | UpdateCategoryRequestAction
    | UpdateCategorySuccessAction
    | UpdateCategoryFailureAction
    | DeleteCategoryRequestAction
    | DeleteCategorySuccessAction
    | DeleteCategoryFailureAction;