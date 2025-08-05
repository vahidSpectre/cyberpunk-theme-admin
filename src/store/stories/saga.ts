import { call, put, takeEvery, all, fork } from 'redux-saga/effects';
import * as api from '../../api';
import * as actions from './actions';
import * as actionTypes from './actionTypes';
import type { DeleteStoryRequestAction, GenerateStoryRequestAction, SaveStoryRequestAction } from '../../_types/store/stories/types';

function* fetchStoriesSaga() {
    try {
        const stories: api.Story[] = yield call(api.getStories);
        yield put(actions.fetchStoriesSuccess(stories));
    } catch (e: any) {
        yield put(actions.fetchStoriesFailure(e.message));
    }
}

function* deleteStorySaga(action: DeleteStoryRequestAction) {
    try {
        yield call(api.deleteStory, action.payload);
        yield put(actions.deleteStorySuccess(action.payload));
    } catch (e: any) {
        yield put(actions.deleteStoryFailure(e.message));
    }
}

function* generateStorySaga(action: GenerateStoryRequestAction) {
    try {
        const { prompt, genre } = action.payload;
        const result: api.GeneratedStoryData = yield call(api.generateStory, prompt, genre);
        if (result.title.startsWith('Error:')) {
            throw new Error(result.content);
        }
        yield put(actions.generateStorySuccess(result));
    } catch (e: any) {
        yield put(actions.generateStoryFailure(e.message));
    }
}

function* saveStorySaga(action: SaveStoryRequestAction) {
    try {
        const { storyData, genre, coverArtUrl } = action.payload;
        // This is a mock; in a real app, you'd call a createStory API
        // const newStory: api.Story = yield call(api.createStory, { ... })
        const newStory: api.Story = {
            id: `story_${Date.now()}`,
            title: storyData.title,
            author: 'Story AI', // In a real app, this would be the logged-in user
            genre: genre,
            date: new Date().toISOString().split('T')[0],
            coverArtUrl: coverArtUrl,
        };
        yield put(actions.saveStorySuccess(newStory));
    } catch (e: any) {
        yield put(actions.saveStoryFailure(e.message));
    }
}

function* watchFetchStories() {
    yield takeEvery(actionTypes.FETCH_STORIES_REQUEST, fetchStoriesSaga);
}
function* watchDeleteStory() {
    yield takeEvery(actionTypes.DELETE_STORY_REQUEST, deleteStorySaga);
}
function* watchGenerateStory() {
    yield takeEvery(actionTypes.GENERATE_STORY_REQUEST, generateStorySaga);
}
function* watchSaveStory() {
    yield takeEvery(actionTypes.SAVE_STORY_REQUEST, saveStorySaga);
}


export function* storiesSaga() {
    yield all([
        fork(watchFetchStories),
        fork(watchDeleteStory),
        fork(watchGenerateStory),
        fork(watchSaveStory),
    ]);
}