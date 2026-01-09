import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Blog } from "../../lib/supabase";

interface BlogState {
  list: Blog[];
  currentPage: number;
  totalPages: number;
  totalCount: number;
  loading: boolean;
  error: string | null;
}

const initialState: BlogState = {
  list: [],
  currentPage: 1,
  totalPages: 1,
  totalCount: 0,
  loading: false,
  error: null,
};

const blogSlice = createSlice({
  name: "blogs",
  initialState,
  reducers: {
    setBlogsList(
      state,
      action: PayloadAction<{
        blogs: Blog[];
        totalPages: number;
        totalCount: number;
      }>
    ) {
      state.list = action.payload.blogs;
      state.totalPages = action.payload.totalPages;
      state.totalCount = action.payload.totalCount;
      state.loading = false;
      state.error = null;
    },
    setCurrentPage(state, action: PayloadAction<number>) {
      state.currentPage = action.payload;
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    setError(state, action: PayloadAction<string>) {
      state.error = action.payload;
      state.loading = false;
    },
    clearBlogs(state) {
      state.list = [];
      state.currentPage = 1;
      state.totalPages = 1;
      state.totalCount = 0;
    },
  },
});

export const {
  setBlogsList,
  setCurrentPage,
  setLoading,
  setError,
  clearBlogs,
} = blogSlice.actions;
export default blogSlice.reducer;
