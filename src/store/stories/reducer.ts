import * as actionTypes from './actionTypes';
import type { StoriesState, StoriesAction } from '../../_types/store/stories/types';

const initialState: StoriesState = {
    loading: false,
    stories: [],
    error: null,
    isGenerating: false,
    generatedStory: null,
    generationError: null,
};

export const storiesReducer = (state = initialState, action: StoriesAction): StoriesState => {
    switch (action.type) {
        case actionTypes.FETCH_STORIES_REQUEST:
            return { ...state, loading: true };
        case actionTypes.FETCH_STORIES_SUCCESS:
            return { ...state, loading: false, stories: action.payload, error: null };
        case actionTypes.FETCH_STORIES_FAILURE:
            return { ...state, loading: false, error: action.payload };
        
        case actionTypes.DELETE_STORY_REQUEST:
            // Optional: can set a loading state for the specific item
            return { ...state, loading: true };
        case actionTypes.DELETE_STORY_SUCCESS:
            return {
                ...state,
                loading: false,
                stories: state.stories.filter(s => s.id !== action.payload)
            };
        case actionTypes.DELETE_STORY_FAILURE:
             return { ...state, loading: false, error: action.payload };

        case actionTypes.GENERATE_STORY_REQUEST:
            return { ...state, isGenerating: true, generatedStory: null, generationError: null };
        case actionTypes.GENERATE_STORY_SUCCESS:
            return { ...state, isGenerating: false, generatedStory: action.payload };
        case actionTypes.GENERATE_STORY_FAILURE:
            return { ...state, isGenerating: false, generationError: action.payload };

        case actionTypes.SAVE_STORY_SUCCESS:
             return {
                ...state,
                stories: [action.payload, ...state.stories],
                generatedStory: null,
             };

        case actionTypes.DISCARD_GENERATED_STORY:
            return { ...state, generatedStory: null, generationError: null };
            
        default:
            return state;
    }
};
