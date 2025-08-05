import type { FoodItem } from '../../../api';
import * as actionTypes from '../../../store/foodMenu/actionTypes';

export interface FoodMenuState {
    readonly loading: boolean;
    readonly items: FoodItem[];
    readonly error: string | null;
}

// FETCH
export interface FetchFoodMenuRequestAction { type: typeof actionTypes.FETCH_FOOD_MENU_REQUEST; }
export interface FetchFoodMenuSuccessAction { type: typeof actionTypes.FETCH_FOOD_MENU_SUCCESS; payload: FoodItem[]; }
export interface FetchFoodMenuFailureAction { type: typeof actionTypes.FETCH_FOOD_MENU_FAILURE; payload: string; }

// CREATE
export interface CreateFoodItemRequestAction { type: typeof actionTypes.CREATE_FOOD_ITEM_REQUEST; payload: FoodItem; }
export interface CreateFoodItemSuccessAction { type: typeof actionTypes.CREATE_FOOD_ITEM_SUCCESS; payload: FoodItem; }
export interface CreateFoodItemFailureAction { type: typeof actionTypes.CREATE_FOOD_ITEM_FAILURE; payload: string; }

// UPDATE
export interface UpdateFoodItemRequestAction { type: typeof actionTypes.UPDATE_FOOD_ITEM_REQUEST; payload: FoodItem; }
export interface UpdateFoodItemSuccessAction { type: typeof actionTypes.UPDATE_FOOD_ITEM_SUCCESS; payload: FoodItem; }
export interface UpdateFoodItemFailureAction { type: typeof actionTypes.UPDATE_FOOD_ITEM_FAILURE; payload: string; }

// DELETE
export interface DeleteFoodItemRequestAction { type: typeof actionTypes.DELETE_FOOD_ITEM_REQUEST; payload: string; } // itemId
export interface DeleteFoodItemSuccessAction { type: typeof actionTypes.DELETE_FOOD_ITEM_SUCCESS; payload: string; } // itemId
export interface DeleteFoodItemFailureAction { type: typeof actionTypes.DELETE_FOOD_ITEM_FAILURE; payload: string; }


export type FoodMenuAction =
    | FetchFoodMenuRequestAction
    | FetchFoodMenuSuccessAction
    | FetchFoodMenuFailureAction
    | CreateFoodItemRequestAction
    | CreateFoodItemSuccessAction
    | CreateFoodItemFailureAction
    | UpdateFoodItemRequestAction
    | UpdateFoodItemSuccessAction
    | UpdateFoodItemFailureAction
    | DeleteFoodItemRequestAction
    | DeleteFoodItemSuccessAction
    | DeleteFoodItemFailureAction;