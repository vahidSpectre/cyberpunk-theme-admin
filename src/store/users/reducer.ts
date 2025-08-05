import * as actionTypes from './actionTypes';
import type { UsersState, UsersAction } from '../../_types/store/users/types';

const initialState: UsersState = {
    loading: false,
    users: [],
    error: null,
};

export const usersReducer = (state = initialState, action: UsersAction): UsersState => {
    switch (action.type) {
        case actionTypes.FETCH_USERS_REQUEST:
        case actionTypes.BAN_USER_REQUEST:
        case actionTypes.UNBAN_USER_REQUEST:
        case actionTypes.DELETE_USER_REQUEST:
            return { ...state, loading: true };

        case actionTypes.FETCH_USERS_SUCCESS:
            return { ...state, loading: false, users: action.payload, error: null };
        
        case actionTypes.BAN_USER_SUCCESS:
            return {
                ...state,
                loading: false,
                users: state.users.map(u =>
                    u.id === action.payload ? { ...u, status: 'Banned' } : u
                )
            };
        
        case actionTypes.UNBAN_USER_SUCCESS:
            return {
                ...state,
                loading: false,
                users: state.users.map(u =>
                    u.id === action.payload ? { ...u, status: 'Active' } : u
                )
            };
        
        case actionTypes.DELETE_USER_SUCCESS:
            return {
                ...state,
                loading: false,
                users: state.users.filter(u => u.id !== action.payload)
            };

        case actionTypes.FETCH_USERS_FAILURE:
        case actionTypes.BAN_USER_FAILURE:
        case actionTypes.UNBAN_USER_FAILURE:
        case actionTypes.DELETE_USER_FAILURE:
            return { ...state, loading: false, error: action.payload };
            
        default:
            return state;
    }
};