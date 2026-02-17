import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Product } from './productsSlice';

export interface CartItem extends Product {
    quantity: number;
}

interface CartState {
    items: CartItem[];
    totalQuantity: number;
    totalAmount: number;
    isOpen: boolean;
}

const initialState: CartState = {
    items: [],
    totalQuantity: 0,
    totalAmount: 0,
    isOpen: false,
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart(state: CartState, action: PayloadAction<Product>) {
            const newItem = action.payload;
            const existingItem = state.items.find((item: CartItem) => item.id === newItem.id);
            state.totalQuantity++;
            if (!existingItem) {
                state.items.push({ ...newItem, quantity: 1 });
            } else {
                existingItem.quantity++;
            }
            state.totalAmount += newItem.price;
        },
        removeFromCart(state: CartState, action: PayloadAction<string>) {
            const id = action.payload;
            const existingItem = state.items.find((item: CartItem) => item.id === id);
            if (existingItem) {
                state.totalQuantity--;
                if (existingItem.quantity === 1) {
                    state.items = state.items.filter((item: CartItem) => item.id !== id);
                } else {
                    existingItem.quantity--;
                }
                state.totalAmount -= existingItem.price;
            }
        },
        clearCart(state: CartState) {
            state.items = [];
            state.totalQuantity = 0;
            state.totalAmount = 0;
        },
        setOpen(state: CartState, action: PayloadAction<boolean>) {
            state.isOpen = action.payload;
        },
        toggleCart(state: CartState) {
            state.isOpen = !state.isOpen;
        },
    },
});

export const { addToCart, removeFromCart, clearCart, setOpen, toggleCart } = cartSlice.actions;
export default cartSlice.reducer;
