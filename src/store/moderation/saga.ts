import { call, put, takeEvery, all, fork } from 'redux-saga/effects';
import * as api from '../../api';
import * as actions from './actions';
import * as actionTypes from './actionTypes';
import type { ApproveStoryRequestAction, WarnUserRequestAction, DeleteFlaggedStoryRequestAction } from '../../_types/store/moderation/types';

function* fetchModerationQueueSaga() {
    try {
        const queue: api.FlaggedStory[] = yield call(api.getFlaggedStories);
        yield put(actions.fetchModerationQueueSuccess(queue));
    } catch (e: any) {
        yield put(actions.fetchModerationQueueFailure(e.message));
    }
}

function* approveStorySaga(action: ApproveStoryRequestAction) {
    try {
        // In a real app, this would be an API call to un-flag a story
        yield call(() => new Promise(res => setTimeout(res, 500)));
        yield put(actions.approveStorySuccess(action.payload));
    } catch (e: any) {
        yield put(actions.approveStoryFailure(e.message));
    }
}

function* warnUserSaga(action: WarnUserRequestAction) {
    try {
        // In a real app, this would be an API call to warn a user and delete the story
        yield call(api.deleteStory, action.payload.storyId);
        yield call(() => new Promise(res => setTimeout(res, 500))); // mock warn
        yield put(actions.warnUserSuccess(action.payload.storyId));
    } catch (e: any) {
        yield put(actions.warnUserFailure(e.message));
    }
}

function* deleteFlaggedStorySaga(action: DeleteFlaggedStoryRequestAction) {
    try {
        yield call(api.deleteStory, action.payload);
        yield put(actions.deleteFlaggedStorySuccess(action.payload));
    } catch (e: any) {
        yield put(actions.deleteFlaggedStoryFailure(e.message));
    }
}


function* watchFetchModerationQueue() {
    yield takeEvery(actionTypes.FETCH_MODERATION_QUEUE_REQUEST, fetchModerationQueueSaga);
}
function* watchApproveStory() {
    yield takeEvery(actionTypes.APPROVE_STORY_REQUEST, approveStorySaga);
}
function* watchWarnUser() {
    yield takeEvery(actionTypes.WARN_USER_REQUEST, warnUserSaga);
}
function* watchDeleteFlaggedStory() {
    yield takeEvery(actionTypes.DELETE_FLAGGED_STORY_REQUEST, deleteFlaggedStorySaga);
}

export function* moderationSaga() {
    yield all([
        fork(watchFetchModerationQueue),
        fork(watchApproveStory),
        fork(watchWarnUser),
        fork(watchDeleteFlaggedStory),
    ]);
}