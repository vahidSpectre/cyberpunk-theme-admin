import { call, put, takeEvery, all, fork } from 'redux-saga/effects';
import * as api from '../../api';
import * as actions from './actions';
import * as actionTypes from './actionTypes';
import type { CreateFoodItemRequestAction, UpdateFoodItemRequestAction, DeleteFoodItemRequestAction } from '../../_types/store/foodMenu/types';

function* fetchFoodMenuSaga() {
    try {
        const items: api.FoodItem[] = yield call(api.getFoodMenu);
        yield put(actions.fetchFoodMenuSuccess(items));
    } catch (e: any) {
        yield put(actions.fetchFoodMenuFailure(e.message));
    }
}

function* createFoodItemSaga(action: CreateFoodItemRequestAction) {
    try {
        const newItem: api.FoodItem = yield call(api.createFoodItem, action.payload);
        yield put(actions.createFoodItemSuccess(newItem));
    } catch (e: any) {
        yield put(actions.createFoodItemFailure(e.message));
    }
}

function* updateFoodItemSaga(action: UpdateFoodItemRequestAction) {
    try {
        const updatedItem: api.FoodItem = yield call(api.updateFoodItem, action.payload.id, action.payload);
        yield put(actions.updateFoodItemSuccess(updatedItem));
    } catch (e: any) {
        yield put(actions.updateFoodItemFailure(e.message));
    }
}

function* deleteFoodItemSaga(action: DeleteFoodItemRequestAction) {
    try {
        yield call(api.deleteFoodItem, action.payload);
        yield put(actions.deleteFoodItemSuccess(action.payload));
    } catch (e: any) {
        yield put(actions.deleteFoodItemFailure(e.message));
    }
}

function* watchFetchFoodMenu() {
    yield takeEvery(actionTypes.FETCH_FOOD_MENU_REQUEST, fetchFoodMenuSaga);
}
function* watchCreateFoodItem() {
    yield takeEvery(actionTypes.CREATE_FOOD_ITEM_REQUEST, createFoodItemSaga);
}
function* watchUpdateFoodItem() {
    yield takeEvery(actionTypes.UPDATE_FOOD_ITEM_REQUEST, updateFoodItemSaga);
}
function* watchDeleteFoodItem() {
    yield takeEvery(actionTypes.DELETE_FOOD_ITEM_REQUEST, deleteFoodItemSaga);
}

export function* foodMenuSaga() {
    yield all([
        fork(watchFetchFoodMenu),
        fork(watchCreateFoodItem),
        fork(watchUpdateFoodItem),
        fork(watchDeleteFoodItem),
    ]);
}