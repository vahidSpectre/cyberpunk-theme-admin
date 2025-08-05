import * as actionTypes from './actionTypes';
import type { FoodMenuState, FoodMenuAction } from '../../_types/store/foodMenu/types';

const initialState: FoodMenuState = {
    loading: false,
    items: [],
    error: null,
};

export const foodMenuReducer = (state = initialState, action: FoodMenuAction): FoodMenuState => {
    switch (action.type) {
        case actionTypes.FETCH_FOOD_MENU_REQUEST:
        case actionTypes.CREATE_FOOD_ITEM_REQUEST:
        case actionTypes.UPDATE_FOOD_ITEM_REQUEST:
        case actionTypes.DELETE_FOOD_ITEM_REQUEST:
            return { ...state, loading: true, error: null };

        case actionTypes.FETCH_FOOD_MENU_SUCCESS:
            return { ...state, loading: false, items: action.payload };

        case actionTypes.CREATE_FOOD_ITEM_SUCCESS:
            return { ...state, loading: false, items: [action.payload, ...state.items] };

        case actionTypes.UPDATE_FOOD_ITEM_SUCCESS:
            return {
                ...state,
                loading: false,
                items: state.items.map(item => item.id === action.payload.id ? action.payload : item)
            };

        case actionTypes.DELETE_FOOD_ITEM_SUCCESS:
            return {
                ...state,
                loading: false,
                items: state.items.filter(item => item.id !== action.payload)
            };

        case actionTypes.FETCH_FOOD_MENU_FAILURE:
        case actionTypes.CREATE_FOOD_ITEM_FAILURE:
        case actionTypes.UPDATE_FOOD_ITEM_FAILURE:
        case actionTypes.DELETE_FOOD_ITEM_FAILURE:
            return { ...state, loading: false, error: action.payload };

        default:
            return state;
    }
};