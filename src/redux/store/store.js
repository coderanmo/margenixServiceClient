import { configureStore } from "@reduxjs/toolkit";

import cartReducer from "../slice/cartSlice";
import userReducer from "../slice/loginSlice";

export let store = configureStore({
    reducer: {
        myCart: cartReducer,
        user: userReducer
    }
})