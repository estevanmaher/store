import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface User {
    id: string;
    name: string;
    email: string;
    avatar?: string;
}

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    loading: boolean;
    error: string | null;
}

const initialState: AuthState = {
    user: null,
    isAuthenticated: false,
    loading: false,
    error: null,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        loginStart(state: AuthState) {
            state.loading = true;
            state.error = null;
        },
        loginSuccess(state: AuthState, action: PayloadAction<User>) {
            state.loading = false;
            state.user = action.payload;
            state.isAuthenticated = true;
            state.error = null;
        },
        loginFailure(state: AuthState, action: PayloadAction<string>) {
            state.loading = false;
            state.error = action.payload;
        },
        logout(state: AuthState) {
            state.user = null;
            state.isAuthenticated = false;
            state.error = null;
        },
        updateUser(state: AuthState, action: PayloadAction<Partial<User>>) {
            if (state.user) {
                state.user = { ...state.user, ...action.payload };
            }
        },
    },
});

export const { loginStart, loginSuccess, loginFailure, logout, updateUser } = authSlice.actions;
export default authSlice.reducer;
