import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import Cookies from "js-cookie";

const apiBaseUrl = import.meta.env.VITE_APIBASEURLWEB;

export const fetchCartData = createAsyncThunk(
  "cart/fetchCartData",
  async (_, { rejectWithValue }) => {
    try {
      const token = Cookies.get("TOKENID"); 

      if (!token) {
        return rejectWithValue("User not logged in");
      }

      const { data } = await axios.post(`${apiBaseUrl}cart/view-cart`,{},{
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return data?.cart || data?.data || [];
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.msg || "Unable to load cart"
      );
    }
  }
);

const cartSlice = createSlice({
  name: "cart",

  initialState: {
    cart: [],
    loading: false,
    error: null,
  },

  reducers: {
    addToCartBox: (state, action) => {
      state.cart.push(action.payload);
    },

    deleteCart: (state, action) => {
      const id = action.payload;
      state.cart = state.cart.filter(
        (item) => item._id !== id && item.id !== id
      );
    },

    clearCart: (state) => {
      state.cart = [];
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchCartData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchCartData.fulfilled, (state, action) => {
        state.loading = false;
        state.cart = Array.isArray(action.payload) ? action.payload : [];
      })

      .addCase(fetchCartData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const {
  addToCartBox,
  deleteCart,
  clearCart
} = cartSlice.actions;

export default cartSlice.reducer;
