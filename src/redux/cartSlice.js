// Redux cart state management

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cart: JSON.parse(localStorage.getItem("cart")) || [],
};

const cartSlice = createSlice({
  name: "cart",

  initialState,

  // Add product or update quantity

  reducers: {
    addToCart: (state, action) => {
      const exist = state.cart.find((item) => item.id === action.payload.id);

      if (exist) {
        exist.qty += action.payload.qty;
      } else {
        state.cart.push(action.payload);
      }

      localStorage.setItem(
        "cart",

        JSON.stringify(state.cart),
      );
    },

    removeFromCart: (state, action) => {
      state.cart = state.cart.filter((item) => item.id !== action.payload);

      localStorage.setItem(
        "cart",

        JSON.stringify(state.cart),
      );
    },

    setCart: (state, action) => {
      state.cart = action.payload;

      localStorage.setItem(
        "cart",

        JSON.stringify(action.payload),
      );
    },
  },
});


export const {
  addToCart,

  removeFromCart,

  setCart,
} = cartSlice.actions;

export const selectCart = (state) => state.cart.cart;

export default cartSlice.reducer;
