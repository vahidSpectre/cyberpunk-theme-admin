import type { Story, GeneratedStoryData } from '../../../api';
import * as actionTypes from '../../../store/stories/actionTypes';

export interface StoriesState {
    readonly loading: boolean;
    readonly stories: Story[];
    readonly error: string | null;
    readonly isGenerating: boolean;
    readonly generatedStory: GeneratedStoryData | null;
    readonly generationError: string | null;
}

// FETCH
export interface FetchStoriesRequestAction {
    type: typeof actionTypes.FETCH_STORIES_REQUEST;
}
export interface FetchStoriesSuccessAction {
    type: typeof actionTypes.FETCH_STORIES_SUCCESS;
    payload: Story[];
}
export interface FetchStoriesFailureAction {
    type: typeof actionTypes.FETCH_STORIES_FAILURE;
    payload: string;
}

// DELETE
export interface DeleteStoryRequestAction {
    type: typeof actionTypes.DELETE_STORY_REQUEST;
    payload: string; // storyId
}
export interface DeleteStorySuccessAction {
    type: typeof actionTypes.DELETE_STORY_SUCCESS;
    payload: string; // storyId
}
export interface DeleteStoryFailureAction {
    type: typeof actionTypes.DELETE_STORY_FAILURE;
    payload: string;
}

// GENERATE
export interface GenerateStoryRequestAction {
    type: typeof actionTypes.GENERATE_STORY_REQUEST;
    payload: { prompt: string; genre: string };
}
export interface GenerateStorySuccessAction {
    type: typeof actionTypes.GENERATE_STORY_SUCCESS;
    payload: GeneratedStoryData;
}
export interface GenerateStoryFailureAction {
    type: typeof actionTypes.GENERATE_STORY_FAILURE;
    payload: string;
}

// SAVE
export interface SaveStoryRequestAction {
    type: typeof actionTypes.SAVE_STORY_REQUEST;
    payload: { storyData: GeneratedStoryData; genre: string, coverArtUrl?: string; };
}
export interface SaveStorySuccessAction {
    type: typeof actionTypes.SAVE_STORY_SUCCESS;
    payload: Story;
}
export interface SaveStoryFailureAction {
    type: typeof actionTypes.SAVE_STORY_FAILURE;
    payload: string;
}

// DISCARD
export interface DiscardGeneratedStoryAction {
    type: typeof actionTypes.DISCARD_GENERATED_STORY;
}


export type StoriesAction =
    | FetchStoriesRequestAction
    | FetchStoriesSuccessAction
    | FetchStoriesFailureAction
    | DeleteStoryRequestAction
    | DeleteStorySuccessAction
    | DeleteStoryFailureAction
    | GenerateStoryRequestAction
    | GenerateStorySuccessAction
    | GenerateStoryFailureAction
    | SaveStoryRequestAction
    | SaveStorySuccessAction
    | SaveStoryFailureAction
    | DiscardGeneratedStoryAction;
