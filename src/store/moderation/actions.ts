import type { FlaggedStory } from '../../api';
import * as actionTypes from './actionTypes';
import type {
    FetchModerationQueueRequestAction, FetchModerationQueueSuccessAction, FetchModerationQueueFailureAction,
    ApproveStoryRequestAction, ApproveStorySuccessAction, ApproveStoryFailureAction,
    WarnUserRequestAction, WarnUserSuccessAction, WarnUserFailureAction,
    DeleteFlaggedStoryRequestAction, DeleteFlaggedStorySuccessAction, DeleteFlaggedStoryFailureAction
} from '../../_types/store/moderation/types';

// Fetch
export const fetchModerationQueueRequest = (): FetchModerationQueueRequestAction => ({ type: actionTypes.FETCH_MODERATION_QUEUE_REQUEST });
export const fetchModerationQueueSuccess = (queue: FlaggedStory[]): FetchModerationQueueSuccessAction => ({ type: actionTypes.FETCH_MODERATION_QUEUE_SUCCESS, payload: queue });
export const fetchModerationQueueFailure = (error: string): FetchModerationQueueFailureAction => ({ type: actionTypes.FETCH_MODERATION_QUEUE_FAILURE, payload: error });

// Approve
export const approveStoryRequest = (storyId: string): ApproveStoryRequestAction => ({ type: actionTypes.APPROVE_STORY_REQUEST, payload: storyId });
export const approveStorySuccess = (storyId: string): ApproveStorySuccessAction => ({ type: actionTypes.APPROVE_STORY_SUCCESS, payload: storyId });
export const approveStoryFailure = (error: string): ApproveStoryFailureAction => ({ type: actionTypes.APPROVE_STORY_FAILURE, payload: error });

// Warn
export const warnUserRequest = (storyId: string, userId: string): WarnUserRequestAction => ({ type: actionTypes.WARN_USER_REQUEST, payload: { storyId, userId } });
export const warnUserSuccess = (storyId: string): WarnUserSuccessAction => ({ type: actionTypes.WARN_USER_SUCCESS, payload: storyId });
export const warnUserFailure = (error: string): WarnUserFailureAction => ({ type: actionTypes.WARN_USER_FAILURE, payload: error });

// Delete
export const deleteFlaggedStoryRequest = (storyId: string): DeleteFlaggedStoryRequestAction => ({ type: actionTypes.DELETE_FLAGGED_STORY_REQUEST, payload: storyId });
export const deleteFlaggedStorySuccess = (storyId: string): DeleteFlaggedStorySuccessAction => ({ type: actionTypes.DELETE_FLAGGED_STORY_SUCCESS, payload: storyId });
export const deleteFlaggedStoryFailure = (error: string): DeleteFlaggedStoryFailureAction => ({ type: actionTypes.DELETE_FLAGGED_STORY_FAILURE, payload: error });