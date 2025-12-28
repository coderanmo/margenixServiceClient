import { createSlice } from "@reduxjs/toolkit";
import Cookies from "js-cookie";

const getParsedUser = () => {
  try {
    const userCookie = Cookies.get("USERID");
    if (!userCookie || userCookie === "undefined" || userCookie === "null") {
      return null;
    }
    return JSON.parse(userCookie);
  } catch (err) {
    console.error("Invalid USER cookie JSON:", err);
    Cookies.remove("USERID");
    return null;
  }
};

const initialState = {
  userClient: getParsedUser(),
  tokenClient: Cookies.get("TOKENID") || ""
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    getUser: (state, action) => {
      const { userClient, tokenClient } = action.payload;

      state.userClient = userClient;
      state.tokenClient = tokenClient;

      Cookies.set("USERID", JSON.stringify(userClient), { expires: 7 });
      Cookies.set("TOKENID", tokenClient, { expires: 7 });
    },

    logout: (state) => {
      state.userClient = null;
      state.tokenClient = "";

      Cookies.remove("USERID");
      Cookies.remove("TOKENID");
    }
  }
});

export const { getUser, logout } = userSlice.actions;
export default userSlice.reducer;
