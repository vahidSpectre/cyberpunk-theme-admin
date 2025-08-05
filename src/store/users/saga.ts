import { call, put, takeEvery, all, fork } from 'redux-saga/effects';
import * as api from '../../api';
import * as actions from './actions';
import * as actionTypes from './actionTypes';
import type { BanUserRequestAction, UnbanUserRequestAction, DeleteUserRequestAction } from '../../_types/store/users/types';

function* fetchUsersSaga() {
    try {
        const users: api.User[] = yield call(api.getUsers);
        yield put(actions.fetchUsersSuccess(users));
    } catch (e: any) {
        yield put(actions.fetchUsersFailure(e.message));
    }
}

function* banUserSaga(action: BanUserRequestAction) {
    try {
        yield call(api.banUser, action.payload);
        yield put(actions.banUserSuccess(action.payload));
    } catch (e: any) {
        yield put(actions.banUserFailure(e.message));
    }
}

function* unbanUserSaga(action: UnbanUserRequestAction) {
    try {
        yield call(api.unbanUser, action.payload);
        yield put(actions.unbanUserSuccess(action.payload));
    } catch (e: any) {
        yield put(actions.unbanUserFailure(e.message));
    }
}

function* deleteUserSaga(action: DeleteUserRequestAction) {
    try {
        yield call(api.deleteUser, action.payload);
        yield put(actions.deleteUserSuccess(action.payload));
    } catch (e: any) {
        yield put(actions.deleteUserFailure(e.message));
    }
}

function* watchFetchUsers() {
    yield takeEvery(actionTypes.FETCH_USERS_REQUEST, fetchUsersSaga);
}
function* watchBanUser() {
    yield takeEvery(actionTypes.BAN_USER_REQUEST, banUserSaga);
}
function* watchUnbanUser() {
    yield takeEvery(actionTypes.UNBAN_USER_REQUEST, unbanUserSaga);
}
function* watchDeleteUser() {
    yield takeEvery(actionTypes.DELETE_USER_REQUEST, deleteUserSaga);
}


export function* usersSaga() {
    yield all([
        fork(watchFetchUsers),
        fork(watchBanUser),
        fork(watchUnbanUser),
        fork(watchDeleteUser),
    ]);
}