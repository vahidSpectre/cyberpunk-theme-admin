import type { Story, GeneratedStoryData } from '../../api';
import * as actionTypes from './actionTypes';
import type {
    FetchStoriesRequestAction, FetchStoriesSuccessAction, FetchStoriesFailureAction,
    DeleteStoryRequestAction, DeleteStorySuccessAction, DeleteStoryFailureAction,
    GenerateStoryRequestAction, GenerateStorySuccessAction, GenerateStoryFailureAction,
    SaveStoryRequestAction, SaveStorySuccessAction, SaveStoryFailureAction,
    DiscardGeneratedStoryAction,
} from '../../_types/store/stories/types';

// Fetch
export const fetchStoriesRequest = (): FetchStoriesRequestAction => ({ type: actionTypes.FETCH_STORIES_REQUEST });
export const fetchStoriesSuccess = (stories: Story[]): FetchStoriesSuccessAction => ({ type: actionTypes.FETCH_STORIES_SUCCESS, payload: stories });
export const fetchStoriesFailure = (error: string): FetchStoriesFailureAction => ({ type: actionTypes.FETCH_STORIES_FAILURE, payload: error });

// Delete
export const deleteStoryRequest = (id: string): DeleteStoryRequestAction => ({ type: actionTypes.DELETE_STORY_REQUEST, payload: id });
export const deleteStorySuccess = (id: string): DeleteStorySuccessAction => ({ type: actionTypes.DELETE_STORY_SUCCESS, payload: id });
export const deleteStoryFailure = (error: string): DeleteStoryFailureAction => ({ type: actionTypes.DELETE_STORY_FAILURE, payload: error });

// Generate
export const generateStoryRequest = (prompt: string, genre: string): GenerateStoryRequestAction => ({ type: actionTypes.GENERATE_STORY_REQUEST, payload: { prompt, genre } });
export const generateStorySuccess = (story: GeneratedStoryData): GenerateStorySuccessAction => ({ type: actionTypes.GENERATE_STORY_SUCCESS, payload: story });
export const generateStoryFailure = (error: string): GenerateStoryFailureAction => ({ type: actionTypes.GENERATE_STORY_FAILURE, payload: error });

// Save
export const saveStoryRequest = (storyData: GeneratedStoryData, genre: string, coverArtUrl?: string): SaveStoryRequestAction => ({
  type: actionTypes.SAVE_STORY_REQUEST,
  payload: { storyData, genre, coverArtUrl },
});
export const saveStorySuccess = (story: Story): SaveStorySuccessAction => ({ type: actionTypes.SAVE_STORY_SUCCESS, payload: story });
export const saveStoryFailure = (error: string): SaveStoryFailureAction => ({ type: actionTypes.SAVE_STORY_FAILURE, payload: error });

// Discard
export const discardGeneratedStory = (): DiscardGeneratedStoryAction => ({ type: actionTypes.DISCARD_GENERATED_STORY });
