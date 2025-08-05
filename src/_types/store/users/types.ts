import type { User } from '../../../api';
import * as actionTypes from '../../../store/users/actionTypes';

export interface UsersState {
    readonly loading: boolean;
    readonly users: User[];
    readonly error: string | null;
}

// FETCH
export interface FetchUsersRequestAction { type: typeof actionTypes.FETCH_USERS_REQUEST; }
export interface FetchUsersSuccessAction { type: typeof actionTypes.FETCH_USERS_SUCCESS; payload: User[]; }
export interface FetchUsersFailureAction { type: typeof actionTypes.FETCH_USERS_FAILURE; payload: string; }

// BAN
export interface BanUserRequestAction { type: typeof actionTypes.BAN_USER_REQUEST; payload: string; } // userId
export interface BanUserSuccessAction { type: typeof actionTypes.BAN_USER_SUCCESS; payload: string; } // userId
export interface BanUserFailureAction { type: typeof actionTypes.BAN_USER_FAILURE; payload: string; }

// UNBAN
export interface UnbanUserRequestAction { type: typeof actionTypes.UNBAN_USER_REQUEST; payload: string; } // userId
export interface UnbanUserSuccessAction { type: typeof actionTypes.UNBAN_USER_SUCCESS; payload: string; } // userId
export interface UnbanUserFailureAction { type: typeof actionTypes.UNBAN_USER_FAILURE; payload: string; }

// DELETE
export interface DeleteUserRequestAction { type: typeof actionTypes.DELETE_USER_REQUEST; payload: string; } // userId
export interface DeleteUserSuccessAction { type: typeof actionTypes.DELETE_USER_SUCCESS; payload: string; } // userId
export interface DeleteUserFailureAction { type: typeof actionTypes.DELETE_USER_FAILURE; payload: string; }


export type UsersAction =
    | FetchUsersRequestAction
    | FetchUsersSuccessAction
    | FetchUsersFailureAction
    | BanUserRequestAction
    | BanUserSuccessAction
    | BanUserFailureAction
    | UnbanUserRequestAction
    | UnbanUserSuccessAction
    | UnbanUserFailureAction
    | DeleteUserRequestAction
    | DeleteUserSuccessAction
    | DeleteUserFailureAction;