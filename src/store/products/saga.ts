import { call, put, takeEvery, all, fork } from 'redux-saga/effects';
import * as api from '../../api';
import * as actions from './actions';
import * as actionTypes from './actionTypes';
import type { CreateProductRequestAction, UpdateProductRequestAction, DeleteProductRequestAction } from '../../_types/store/products/types';

function* fetchProductsSaga() {
    try {
        const products: api.Product[] = yield call(api.getProducts);
        yield put(actions.fetchProductsSuccess(products));
    } catch (e: any) {
        yield put(actions.fetchProductsFailure(e.message));
    }
}

function* createProductSaga(action: CreateProductRequestAction) {
    try {
        const newProduct: api.Product = yield call(api.createProduct, action.payload);
        yield put(actions.createProductSuccess(newProduct));
    } catch (e: any) {
        yield put(actions.createProductFailure(e.message));
    }
}

function* updateProductSaga(action: UpdateProductRequestAction) {
    try {
        const updatedProduct: api.Product = yield call(api.updateProduct, action.payload.id, action.payload.data);
        yield put(actions.updateProductSuccess(updatedProduct));
    } catch (e: any) {
        yield put(actions.updateProductFailure(e.message));
    }
}

function* deleteProductSaga(action: DeleteProductRequestAction) {
    try {
        yield call(api.deleteProduct, action.payload);
        yield put(actions.deleteProductSuccess(action.payload));
    } catch (e: any) {
        yield put(actions.deleteProductFailure(e.message));
    }
}


function* watchFetchProducts() {
    yield takeEvery(actionTypes.FETCH_PRODUCTS_REQUEST, fetchProductsSaga);
}
function* watchCreateProduct() {
    yield takeEvery(actionTypes.CREATE_PRODUCT_REQUEST, createProductSaga);
}
function* watchUpdateProduct() {
    yield takeEvery(actionTypes.UPDATE_PRODUCT_REQUEST, updateProductSaga);
}
function* watchDeleteProduct() {
    yield takeEvery(actionTypes.DELETE_PRODUCT_REQUEST, deleteProductSaga);
}

export function* productsSaga() {
    yield all([
        fork(watchFetchProducts),
        fork(watchCreateProduct),
        fork(watchUpdateProduct),
        fork(watchDeleteProduct),
    ]);
}