import * as actionTypes from './actionTypes';
import type { ProductsState, ProductsAction } from '../../_types/store/products/types';

const initialState: ProductsState = {
    loading: false,
    products: [],
    error: null,
};

export const productsReducer = (state = initialState, action: ProductsAction): ProductsState => {
    switch (action.type) {
        case actionTypes.FETCH_PRODUCTS_REQUEST:
        case actionTypes.CREATE_PRODUCT_REQUEST:
        case actionTypes.UPDATE_PRODUCT_REQUEST:
        case actionTypes.DELETE_PRODUCT_REQUEST:
            return { ...state, loading: true, error: null };

        case actionTypes.FETCH_PRODUCTS_SUCCESS:
            return { ...state, loading: false, products: action.payload };
        
        case actionTypes.CREATE_PRODUCT_SUCCESS:
            return { ...state, loading: false, products: [...state.products, action.payload] };

        case actionTypes.UPDATE_PRODUCT_SUCCESS:
            return {
                ...state,
                loading: false,
                products: state.products.map(p => p.id === action.payload.id ? action.payload : p)
            };

        case actionTypes.DELETE_PRODUCT_SUCCESS:
            return {
                ...state,
                loading: false,
                products: state.products.filter(p => p.id !== action.payload)
            };
        
        case actionTypes.FETCH_PRODUCTS_FAILURE:
        case actionTypes.CREATE_PRODUCT_FAILURE:
        case actionTypes.UPDATE_PRODUCT_FAILURE:
        case actionTypes.DELETE_PRODUCT_FAILURE:
            return { ...state, loading: false, error: action.payload };
        
        default:
            return state;
    }
};