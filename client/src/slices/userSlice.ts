import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosClient from "../apis/axiosClient";

interface User {
  id?: number;
  firstName?: string;
  lastName?: string;
  email: string;
  password: string;
  role?: string;
}

interface UserState {
  user: User | null;
  loading: boolean;
  error: string | null;
}

const initialState: UserState = {
  user: JSON.parse(localStorage.getItem("currentUser") || "null"),
  loading: false,
  error: null,
};

//  REGISTER
export const registerUser = createAsyncThunk(
  "user/register",
  async (userData: User, { rejectWithValue }) => {
    try {
      const res = await axiosClient.post("/users", userData);
      return res.data;
    } catch {
      return rejectWithValue("Đăng ký thất bại");
    }
  }
);

//  LOGIN
export const loginUser = createAsyncThunk(
  "user/login",
  async (
    credentials: { email: string; password: string },
    { rejectWithValue }
  ) => {
    try {
      const res = await axiosClient.get("/users", {
        params: { email: credentials.email },
      });
      const user = res.data[0];

      if (!user) return rejectWithValue("Email không tồn tại");
      if (user.password !== credentials.password)
        return rejectWithValue("Mật khẩu không đúng");

      // Lưu vào localStorage
      localStorage.setItem("currentUser", JSON.stringify(user));
      localStorage.setItem("role", user.role || "user");
      return user;
    } catch {
      return rejectWithValue("Đăng nhập thất bại");
    }
  }
);
const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      localStorage.removeItem("currentUser");
      localStorage.removeItem("role");
    },
  },
  extraReducers: (builder) => {
    builder
      // REGISTER
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { logout } = userSlice.actions;
export default userSlice.reducer;
