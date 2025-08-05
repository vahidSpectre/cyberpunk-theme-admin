import { call, put, takeEvery, all, fork } from 'redux-saga/effects';
import * as api from '../../api';
import * as actions from './actions';
import * as actionTypes from './actionTypes';
import type { CreateCategoryRequestAction, UpdateCategoryRequestAction, DeleteCategoryRequestAction } from '../../_types/store/categories/types';

function* fetchCategoriesSaga() {
    try {
        const categories: api.Category[] = yield call(api.getCategories);
        yield put(actions.fetchCategoriesSuccess(categories));
    } catch (e: any) {
        yield put(actions.fetchCategoriesFailure(e.message));
    }
}

function* createCategorySaga(action: CreateCategoryRequestAction) {
    try {
        const newCategory: api.Category = yield call(api.createCategory, action.payload);
        yield put(actions.createCategorySuccess(newCategory));
    } catch (e: any) {
        yield put(actions.createCategoryFailure(e.message));
    }
}

function* updateCategorySaga(action: UpdateCategoryRequestAction) {
    try {
        // Mocked as api file does not have updateCategory
        yield call(() => new Promise(res => setTimeout(res, 500)));
        // const updatedCategory: api.Category = yield call(api.updateCategory, action.payload.id, action.payload.data);
        const { id, data } = action.payload;
        const updatedCategory = { id, name: data.name!, description: data.description!, productCount: 0 }; // Mock
        yield put(actions.updateCategorySuccess(updatedCategory));
    } catch (e: any) {
        yield put(actions.updateCategoryFailure(e.message));
    }
}

function* deleteCategorySaga(action: DeleteCategoryRequestAction) {
    try {
        // Mocked as api file does not have deleteCategory
        yield call(() => new Promise(res => setTimeout(res, 500)));
        // yield call(api.deleteCategory, action.payload);
        yield put(actions.deleteCategorySuccess(action.payload));
    } catch (e: any) {
        yield put(actions.deleteCategoryFailure(e.message));
    }
}

function* watchFetchCategories() {
    yield takeEvery(actionTypes.FETCH_CATEGORIES_REQUEST, fetchCategoriesSaga);
}
function* watchCreateCategory() {
    yield takeEvery(actionTypes.CREATE_CATEGORY_REQUEST, createCategorySaga);
}
function* watchUpdateCategory() {
    yield takeEvery(actionTypes.UPDATE_CATEGORY_REQUEST, updateCategorySaga);
}
function* watchDeleteCategory() {
    yield takeEvery(actionTypes.DELETE_CATEGORY_REQUEST, deleteCategorySaga);
}


export function* categoriesSaga() {
    yield all([
        fork(watchFetchCategories),
        fork(watchCreateCategory),
        fork(watchUpdateCategory),
        fork(watchDeleteCategory),
    ]);
}