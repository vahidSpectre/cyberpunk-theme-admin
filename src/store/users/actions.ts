import type { User } from '../api/index';
import * as actionTypes from './actionTypes';
import type {
    FetchUsersRequestAction, FetchUsersSuccessAction, FetchUsersFailureAction,
    BanUserRequestAction, BanUserSuccessAction, BanUserFailureAction,
    UnbanUserRequestAction, UnbanUserSuccessAction, UnbanUserFailureAction,
    DeleteUserRequestAction, DeleteUserSuccessAction, DeleteUserFailureAction
} from '../../_types/store/users/types';

// Fetch
export const fetchUsersRequest = (): FetchUsersRequestAction => ({ type: actionTypes.FETCH_USERS_REQUEST });
export const fetchUsersSuccess = (users: User[]): FetchUsersSuccessAction => ({ type: actionTypes.FETCH_USERS_SUCCESS, payload: users });
export const fetchUsersFailure = (error: string): FetchUsersFailureAction => ({ type: actionTypes.FETCH_USERS_FAILURE, payload: error });

// Ban
export const banUserRequest = (id: string): BanUserRequestAction => ({ type: actionTypes.BAN_USER_REQUEST, payload: id });
export const banUserSuccess = (id: string): BanUserSuccessAction => ({ type: actionTypes.BAN_USER_SUCCESS, payload: id });
export const banUserFailure = (error: string): BanUserFailureAction => ({ type: actionTypes.BAN_USER_FAILURE, payload: error });

// Unban
export const unbanUserRequest = (id: string): UnbanUserRequestAction => ({ type: actionTypes.UNBAN_USER_REQUEST, payload: id });
export const unbanUserSuccess = (id: string): UnbanUserSuccessAction => ({ type: actionTypes.UNBAN_USER_SUCCESS, payload: id });
export const unbanUserFailure = (error: string): UnbanUserFailureAction => ({ type: actionTypes.UNBAN_USER_FAILURE, payload: error });

// Delete
export const deleteUserRequest = (id: string): DeleteUserRequestAction => ({ type: actionTypes.DELETE_USER_REQUEST, payload: id });
export const deleteUserSuccess = (id: string): DeleteUserSuccessAction => ({ type: actionTypes.DELETE_USER_SUCCESS, payload: id });
export const deleteUserFailure = (error: string): DeleteUserFailureAction => ({ type: actionTypes.DELETE_USER_FAILURE, payload: error });