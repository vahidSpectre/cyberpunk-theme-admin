import * as actionTypes from './actionTypes';
import type { ModerationState, ModerationAction } from '../../_types/store/moderation/types';

const initialState: ModerationState = {
    loading: false,
    queue: [],
    error: null,
};

const removeFromQueue = (queue: ModerationState['queue'], storyId: string) => {
    return queue.filter(item => item.id !== storyId);
};

export const moderationReducer = (state = initialState, action: ModerationAction): ModerationState => {
    switch (action.type) {
        case actionTypes.FETCH_MODERATION_QUEUE_REQUEST:
            return { ...state, loading: true, error: null };
        case actionTypes.FETCH_MODERATION_QUEUE_SUCCESS:
            return { ...state, loading: false, queue: action.payload };

        case actionTypes.APPROVE_STORY_SUCCESS:
        case actionTypes.WARN_USER_SUCCESS:
        case actionTypes.DELETE_FLAGGED_STORY_SUCCESS:
            return {
                ...state,
                loading: false,
                queue: removeFromQueue(state.queue, action.payload)
            };
        
        case actionTypes.FETCH_MODERATION_QUEUE_FAILURE:
        case actionTypes.APPROVE_STORY_FAILURE:
        case actionTypes.WARN_USER_FAILURE:
        case actionTypes.DELETE_FLAGGED_STORY_FAILURE:
            return { ...state, loading: false, error: action.payload };
        
        default:
            return state;
    }
};