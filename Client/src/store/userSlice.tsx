import {
    createSlice,
    createAsyncThunk,
    type PayloadAction,
} from "@reduxjs/toolkit";


import api from "../api/axios";
import axios from "axios";
import toast from "react-hot-toast";

export interface User {
    id: number;
    name: string;
    email: string;
}

export interface AuthState {
    user: User | null;
    accessToken: string | null;
    isAuthenticated: boolean;
    loading: boolean;
}


const initialState: AuthState = {

    user: null,

    accessToken: null,

    isAuthenticated: false,

    loading: false

};


// LOGIN

export const loginUser = createAsyncThunk(

    "auth/login",

    async (
        credentials: {
            email: string;
            password: string;
        },{rejectWithValue}
    ) => {

       try{
            const response = await api.post(
                "/auth/login",
                credentials
            );

            return response.data;
       }
       catch(err){
             if (axios.isAxiosError(err)) {
                return rejectWithValue(err.response?.data?.error ?? err.message);
            }
            return rejectWithValue('Login failed');
       }

    }

);


// REGISTER

export const registerUser = createAsyncThunk(

    "auth/register",

    async (data: {
        name: string;
        email: string;
        password: string;
    },{rejectWithValue}) => {
        try{
             const response = await api.post(
                "/auth/register",
                data
            );

            return response.data;
        }
        catch(err){
             if (axios.isAxiosError(err)) {
                return rejectWithValue(err.response?.data?.error ?? err.message);
            }
            return rejectWithValue('Login failed');
        }
       

    }

);


// INITIALIZE AUTHENTICATION

export const initializeAuth = createAsyncThunk(

    "auth/initialize",

    async () => {

        const refreshResponse = await api.get(
            "/auth/rotate-token"
        );

        const accessToken = refreshResponse.data.accessToken;

        const userResponse = await api.get(
            "/auth/getme",
            {
                headers: {
                    Authorization: `Bearer ${accessToken}`
                }
            }
        );

        return {
            accessToken,
            user: userResponse.data.user
        };

    }

);


// LOGOUT

export const logout = createAsyncThunk(

    "auth/logout",

    async () => {

        await api.get("/auth/logout");

    }

);


const authSlice = createSlice({

    name: "auth",

    initialState,

    reducers: {

        setAccessToken: (
            state,
            action: PayloadAction<string>
        ) => {

            state.accessToken = action.payload;

            state.isAuthenticated = true;

        },

        logoutUser: (state) => {

            state.user = null;

            state.accessToken = null;

            state.isAuthenticated = false;

        }

    },

    extraReducers: (builder) => {

        builder

            // LOGIN

            .addCase(loginUser.pending, (state) => {

                state.loading = true;

            })

            .addCase(loginUser.fulfilled, (state, action) => {

                state.loading = false;

                state.user = action.payload.user;

                state.accessToken = action.payload.accessToken;

                state.isAuthenticated = true;

                toast.success(action.payload.message)

            })

            .addCase(loginUser.rejected, (state,action) => {
                state.loading = false;
                toast.error(action.payload as string);
            })


            // REGISTER

            .addCase(registerUser.fulfilled, (state, action) => {

                state.loading = false;

                state.user = action.payload.user;

                state.accessToken = action.payload.accessToken;

                state.isAuthenticated = true;

                toast.success(action.payload.message)

            })

            .addCase(registerUser.pending, (state, action) => {

                //  toast.success(action.payload.message);
                state.loading = true;

            })

            .addCase(registerUser.rejected, (state, action) => {

                 state.loading = false;
                toast.error(action.payload as string);

            })
            

            // INITIALIZE

            .addCase(initializeAuth.fulfilled, (state, action) => {

                state.user = action.payload.user;

                state.accessToken = action.payload.accessToken;

                state.isAuthenticated = true;

                state.loading = false;

            })

            .addCase(initializeAuth.pending, (state) => {

                state.loading = true;

            })

            .addCase(initializeAuth.rejected, (state) => {

                state.user = null;

                state.accessToken = null;

                state.isAuthenticated = false;

                state.loading = false;

            })


            // LOGOUT

            .addCase(logout.fulfilled, (state) => {

                state.user = null;

                state.accessToken = null;

                state.isAuthenticated = false;

            })

            .addCase(logout.rejected, (state) => {

                // Clear local authentication even if server logout fails.

                state.user = null;

                state.accessToken = null;

                state.isAuthenticated = false;

            });

    }

});


export const {
    setAccessToken,
    logoutUser
} = authSlice.actions;


export default authSlice.reducer;