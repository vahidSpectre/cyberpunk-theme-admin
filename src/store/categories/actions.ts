import type { Category } from '../../api';
import * as actionTypes from './actionTypes';
import type {
    FetchCategoriesRequestAction, FetchCategoriesSuccessAction, FetchCategoriesFailureAction,
    CreateCategoryRequestAction, CreateCategorySuccessAction, CreateCategoryFailureAction,
    UpdateCategoryRequestAction, UpdateCategorySuccessAction, UpdateCategoryFailureAction,
    DeleteCategoryRequestAction, DeleteCategorySuccessAction, DeleteCategoryFailureAction,
} from '../../_types/store/categories/types';

// Fetch
export const fetchCategoriesRequest = (): FetchCategoriesRequestAction => ({ type: actionTypes.FETCH_CATEGORIES_REQUEST });
export const fetchCategoriesSuccess = (categories: Category[]): FetchCategoriesSuccessAction => ({ type: actionTypes.FETCH_CATEGORIES_SUCCESS, payload: categories });
export const fetchCategoriesFailure = (error: string): FetchCategoriesFailureAction => ({ type: actionTypes.FETCH_CATEGORIES_FAILURE, payload: error });

// Create
export const createCategoryRequest = (data: Omit<Category, 'id' | 'productCount'>): CreateCategoryRequestAction => ({ type: actionTypes.CREATE_CATEGORY_REQUEST, payload: data });
export const createCategorySuccess = (category: Category): CreateCategorySuccessAction => ({ type: actionTypes.CREATE_CATEGORY_SUCCESS, payload: category });
export const createCategoryFailure = (error: string): CreateCategoryFailureAction => ({ type: actionTypes.CREATE_CATEGORY_FAILURE, payload: error });

// Update
export const updateCategoryRequest = (id: string, data: Partial<Omit<Category, 'id'>>): UpdateCategoryRequestAction => ({ type: actionTypes.UPDATE_CATEGORY_REQUEST, payload: { id, data } });
export const updateCategorySuccess = (category: Category): UpdateCategorySuccessAction => ({ type: actionTypes.UPDATE_CATEGORY_SUCCESS, payload: category });
export const updateCategoryFailure = (error: string): UpdateCategoryFailureAction => ({ type: actionTypes.UPDATE_CATEGORY_FAILURE, payload: error });

// Delete
export const deleteCategoryRequest = (id: string): DeleteCategoryRequestAction => ({ type: actionTypes.DELETE_CATEGORY_REQUEST, payload: id });
export const deleteCategorySuccess = (id: string): DeleteCategorySuccessAction => ({ type: actionTypes.DELETE_CATEGORY_SUCCESS, payload: id });
export const deleteCategoryFailure = (error: string): DeleteCategoryFailureAction => ({ type: actionTypes.DELETE_CATEGORY_FAILURE, payload: error });