import * as actionTypes from './actionTypes';
import type { CategoriesState, CategoriesAction } from '../../_types/store/categories/types';

const initialState: CategoriesState = {
    loading: false,
    categories: [],
    error: null,
};

export const categoriesReducer = (state = initialState, action: CategoriesAction): CategoriesState => {
    switch (action.type) {
        case actionTypes.FETCH_CATEGORIES_REQUEST:
        case actionTypes.CREATE_CATEGORY_REQUEST:
        case actionTypes.UPDATE_CATEGORY_REQUEST:
        case actionTypes.DELETE_CATEGORY_REQUEST:
            return { ...state, loading: true, error: null };

        case actionTypes.FETCH_CATEGORIES_SUCCESS:
            return { ...state, loading: false, categories: action.payload };
        
        case actionTypes.CREATE_CATEGORY_SUCCESS:
            return { ...state, loading: false, categories: [...state.categories, action.payload] };

        case actionTypes.UPDATE_CATEGORY_SUCCESS:
            return {
                ...state,
                loading: false,
                categories: state.categories.map(c => c.id === action.payload.id ? action.payload : c)
            };

        case actionTypes.DELETE_CATEGORY_SUCCESS:
            return {
                ...state,
                loading: false,
                categories: state.categories.filter(c => c.id !== action.payload)
            };
        
        case actionTypes.FETCH_CATEGORIES_FAILURE:
        case actionTypes.CREATE_CATEGORY_FAILURE:
        case actionTypes.UPDATE_CATEGORY_FAILURE:
        case actionTypes.DELETE_CATEGORY_FAILURE:
            return { ...state, loading: false, error: action.payload };
        
        default:
            return state;
    }
};