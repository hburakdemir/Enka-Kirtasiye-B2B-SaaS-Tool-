import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { authApi } from "../api/services";
import toast from "react-hot-toast";

export const loginUser = createAsyncThunk("auth/login", async (data, { rejectWithValue }) => {
  try {
    const res = await authApi.login(data);
    return res.data.data.user;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Giriş başarısız.");
  }
});

export const registerUser = createAsyncThunk("auth/register", async (data, { rejectWithValue }) => {
  try {
    await authApi.register(data);
    return true;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Kayıt başarısız.");
  }
});

export const logoutUser = createAsyncThunk("auth/logout", async (_, { rejectWithValue }) => {
  try {
    await authApi.logout();
  } catch (err) {
    return rejectWithValue(err.response?.data?.message);
  }
});

// Raw fetch kullanıyoruz — axios interceptor'ın refresh döngüsüne girmesin
export const fetchMe = createAsyncThunk("auth/fetchMe", async (_, { rejectWithValue }) => {
  try {
    const res = await fetch("/api/auth/me", { credentials: "include" });
    if (!res.ok) return rejectWithValue(null);
    const data = await res.json();
    return data.data.user;
  } catch {
    return rejectWithValue(null);
  }
});

export const forgotPassword = createAsyncThunk("auth/forgotPassword", async (data, { rejectWithValue }) => {
  try {
    const res = await authApi.forgotPassword(data);
    return res.data.message;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "İşlem başarısız.");
  }
});

export const resetPassword = createAsyncThunk("auth/resetPassword", async (data, { rejectWithValue }) => {
  try {
    const res = await authApi.resetPassword(data);
    return res.data.message;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "İşlem başarısız.");
  }
});

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    isAuthenticated: false,
    isLoading: false,
    isInitializing: true,
    error: null,
  },
  reducers: {
    clearError: (state) => { state.error = null; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => { state.isLoading = true; state.error = null; })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
        toast.success("Giriş başarılı!");
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
        toast.error(action.payload);
      });

    builder
      .addCase(registerUser.pending, (state) => { state.isLoading = true; state.error = null; })
      .addCase(registerUser.fulfilled, (state) => {
        state.isLoading = false;
        toast.success("Kayıt başarılı! Giriş yapabilirsiniz.");
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
        toast.error(action.payload);
      });

    builder
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.isAuthenticated = false;
        toast.success("Çıkış yapıldı.");
      });

    builder
      .addCase(fetchMe.pending, (state) => { state.isInitializing = true; })
      .addCase(fetchMe.fulfilled, (state, action) => {
        state.isInitializing = false;
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(fetchMe.rejected, (state) => {
        state.isInitializing = false;
        state.user = null;
        state.isAuthenticated = false;
      });

    builder
      .addCase(forgotPassword.fulfilled, (_, action) => { toast.success(action.payload || "Email gönderildi."); })
      .addCase(forgotPassword.rejected, (_, action) => { toast.error(action.payload); });

    builder
      .addCase(resetPassword.fulfilled, (_, action) => { toast.success(action.payload || "Şifreniz güncellendi."); })
      .addCase(resetPassword.rejected, (_, action) => { toast.error(action.payload); });
  },
});

export const { clearError } = authSlice.actions;
export default authSlice.reducer;