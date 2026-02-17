import { configureStore } from '@reduxjs/toolkit'

import productsReducer from './slices/productsSlice';
import cartReducer from './slices/cartSlice';
import searchReducer from './slices/searchSlice';
import authReducer from './slices/authSlice';
import wishlistReducer from './slices/wishlistSlice';

export const store = configureStore({
    reducer: {
        products: productsReducer,
        cart: cartReducer,
        search: searchReducer,
        auth: authReducer,
        wishlist: wishlistReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
