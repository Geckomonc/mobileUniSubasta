import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";

export const useAuthStore = create((set) => ({
  user: null,
  token: null,
  isCheckingAuth: true,
  isLoading: false,

  setToken: async (token) => {
    await AsyncStorage.setItem("token", token);
    set({ token });
  },

  setUser: async (user) => {
    await AsyncStorage.setItem("user", JSON.stringify(user));
    set({ user });
  },

  setLoading: (value) => {
    set({ isLoading: value });
  },

  checkAuth: async () => {
    try {
      const token = await AsyncStorage.getItem("token");
      const userJson = await AsyncStorage.getItem("user");

      set({
        token,
        user: userJson ? JSON.parse(userJson) : null,
      });
    } catch (err) {
      console.log("checkAuth error:", err);
    } finally {
      set({ isCheckingAuth: false });
    }
  },

  logout: async () => {
    await AsyncStorage.removeItem("token");
    await AsyncStorage.removeItem("user");
    set({ token: null, user: null });
  },
}));





