import type { FlaggedStory } from '../../../api';
import * as actionTypes from '../../../store/moderation/actionTypes';

export interface ModerationState {
    readonly loading: boolean;
    readonly queue: FlaggedStory[];
    readonly error: string | null;
}

// FETCH
export interface FetchModerationQueueRequestAction { type: typeof actionTypes.FETCH_MODERATION_QUEUE_REQUEST; }
export interface FetchModerationQueueSuccessAction { type: typeof actionTypes.FETCH_MODERATION_QUEUE_SUCCESS; payload: FlaggedStory[]; }
export interface FetchModerationQueueFailureAction { type: typeof actionTypes.FETCH_MODERATION_QUEUE_FAILURE; payload: string; }

// APPROVE
export interface ApproveStoryRequestAction { type: typeof actionTypes.APPROVE_STORY_REQUEST; payload: string; } // storyId
export interface ApproveStorySuccessAction { type: typeof actionTypes.APPROVE_STORY_SUCCESS; payload: string; } // storyId
export interface ApproveStoryFailureAction { type: typeof actionTypes.APPROVE_STORY_FAILURE; payload: string; }

// WARN
export interface WarnUserRequestAction { type: typeof actionTypes.WARN_USER_REQUEST; payload: { storyId: string; userId: string; }; }
export interface WarnUserSuccessAction { type: typeof actionTypes.WARN_USER_SUCCESS; payload: string; } // storyId
export interface WarnUserFailureAction { type: typeof actionTypes.WARN_USER_FAILURE; payload: string; }

// DELETE
export interface DeleteFlaggedStoryRequestAction { type: typeof actionTypes.DELETE_FLAGGED_STORY_REQUEST; payload: string; } // storyId
export interface DeleteFlaggedStorySuccessAction { type: typeof actionTypes.DELETE_FLAGGED_STORY_SUCCESS; payload: string; } // storyId
export interface DeleteFlaggedStoryFailureAction { type: typeof actionTypes.DELETE_FLAGGED_STORY_FAILURE; payload: string; }


export type ModerationAction =
    | FetchModerationQueueRequestAction
    | FetchModerationQueueSuccessAction
    | FetchModerationQueueFailureAction
    | ApproveStoryRequestAction
    | ApproveStorySuccessAction
    | ApproveStoryFailureAction
    | WarnUserRequestAction
    | WarnUserSuccessAction
    | WarnUserFailureAction
    | DeleteFlaggedStoryRequestAction
    | DeleteFlaggedStorySuccessAction
    | DeleteFlaggedStoryFailureAction;