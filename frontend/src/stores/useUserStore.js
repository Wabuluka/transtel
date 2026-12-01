import { create } from "zustand";
import axios from "../lib/axios";
import { toast } from "react-hot-toast";

export const useUserStore = create((set) => ({
  user: null,
  loading: false,
  checkingAuth: true,
  isAdmin: false,
  signup: async ({ name, email, password, confirmPassword }) => {
    set({ loading: true });

    if (password !== confirmPassword) {
      set({ loading: false });
      return toast.error("Passwords do not match");
    }

    try {
      const res = await axios.post("/auth/signup", { name, email, password });
      set({ user: res.data, loading: false });
      //   localStorage.setItem("user", JSON.stringify(res.data));
    } catch (error) {
      toast.error(error?.response?.data?.message || "An error occurred");
    } finally {
      set({ loading: false });
    }
  },
  signin: async (email, password) => {
    set({ loading: true });
    try {
      const res = await axios.post("/auth/signin", { email, password });

      set({ user: res.data, loading: false });
      //   localStorage.setItem("user", JSON.stringify(res.data));
    } catch (error) {
      toast.error(error?.response?.data?.message || "An error occurred");
    } finally {
      set({ loading: false });
    }
  },
  checkAuth: async () => {
    set({ checkingAuth: true });
    try {
      const res = await axios.get("/auth/profile");
      set({ user: res.data, checkingAuth: false });
    } catch (error) {
      // toast.error(error?.response?.data?.message || "An error occurred");
      set({ checkingAuth: false, user: null });
    }
  },
  logout: async () => {
    try {
      await axios.post("/auth/signout");
      set({ user: null });
    } catch (error) {
      console.log(error);
      toast.error(error.response?.message || "An error occurred during logout");
    }
  },
}));
