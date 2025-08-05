import type { FoodItem } from '../../api';
import * as actionTypes from './actionTypes';
import type {
    FetchFoodMenuRequestAction, FetchFoodMenuSuccessAction, FetchFoodMenuFailureAction,
    CreateFoodItemRequestAction, CreateFoodItemSuccessAction, CreateFoodItemFailureAction,
    UpdateFoodItemRequestAction, UpdateFoodItemSuccessAction, UpdateFoodItemFailureAction,
    DeleteFoodItemRequestAction, DeleteFoodItemSuccessAction, DeleteFoodItemFailureAction,
} from '../../_types/store/foodMenu/types';

// Fetch
export const fetchFoodMenuRequest = (): FetchFoodMenuRequestAction => ({ type: actionTypes.FETCH_FOOD_MENU_REQUEST });
export const fetchFoodMenuSuccess = (items: FoodItem[]): FetchFoodMenuSuccessAction => ({ type: actionTypes.FETCH_FOOD_MENU_SUCCESS, payload: items });
export const fetchFoodMenuFailure = (error: string): FetchFoodMenuFailureAction => ({ type: actionTypes.FETCH_FOOD_MENU_FAILURE, payload: error });

// Create
export const createFoodItemRequest = (item: FoodItem): CreateFoodItemRequestAction => ({ type: actionTypes.CREATE_FOOD_ITEM_REQUEST, payload: item });
export const createFoodItemSuccess = (item: FoodItem): CreateFoodItemSuccessAction => ({ type: actionTypes.CREATE_FOOD_ITEM_SUCCESS, payload: item });
export const createFoodItemFailure = (error: string): CreateFoodItemFailureAction => ({ type: actionTypes.CREATE_FOOD_ITEM_FAILURE, payload: error });

// Update
export const updateFoodItemRequest = (item: FoodItem): UpdateFoodItemRequestAction => ({ type: actionTypes.UPDATE_FOOD_ITEM_REQUEST, payload: item });
export const updateFoodItemSuccess = (item: FoodItem): UpdateFoodItemSuccessAction => ({ type: actionTypes.UPDATE_FOOD_ITEM_SUCCESS, payload: item });
export const updateFoodItemFailure = (error: string): UpdateFoodItemFailureAction => ({ type: actionTypes.UPDATE_FOOD_ITEM_FAILURE, payload: error });

// Delete
export const deleteFoodItemRequest = (id: string): DeleteFoodItemRequestAction => ({ type: actionTypes.DELETE_FOOD_ITEM_REQUEST, payload: id });
export const deleteFoodItemSuccess = (id: string): DeleteFoodItemSuccessAction => ({ type: actionTypes.DELETE_FOOD_ITEM_SUCCESS, payload: id });
export const deleteFoodItemFailure = (error: string): DeleteFoodItemFailureAction => ({ type: actionTypes.DELETE_FOOD_ITEM_FAILURE, payload: error });