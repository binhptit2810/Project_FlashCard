import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import axiosClient from "../apis/axiosClient";

// Định nghĩa kiểu dữ liệu cho một từ vựng
export interface VocabItem {
  id?: number | string;
  word: string;
  meaning: string;
  categoryId?: string | number;
  categoryName?: string;
}

// Kiểu dữ liệu tham số khi gọi API lấy danh sách từ vựng
export interface VocabFetchParams {
  search?: string;
  categoryId?: string | number | "all";
}

// Kiểu dữ liệu lưu trữ state của vocab trong Redux
interface VocabsState {
  items: VocabItem[];
  loading: boolean;
  total: number;
  search: string;
  categoryFilter: string | number | "all";
  error: string | null;
}

// Giá trị khởi tạo ban đầu cho state
const initialState: VocabsState = {
  items: [],
  loading: false,
  total: 0,
  search: "",
  categoryFilter: "all",
  error: null,
};

// Gọi API lấy danh sách từ vựng có lọc theo từ khóa hoặc danh mục
export const fetchVocabs = createAsyncThunk(
  "vocabs/fetch",
  async (
    params: VocabFetchParams | undefined,
    { getState, rejectWithValue }
  ) => {
    try {
      const state = getState() as { vocabs: VocabsState };
      const search = params?.search ?? state.vocabs.search;
      const categoryId =
        params?.categoryId !== undefined
          ? params.categoryId
          : state.vocabs.categoryFilter;

      // Gọi API GET /vocabs với các tham số lọc
      const res = await axiosClient.get("/vocabs", {
        params: {
          q: search || undefined,
          categoryId:
            categoryId && categoryId !== "all" ? categoryId : undefined,
        },
      });

      // Lọc lại dữ liệu trên client (nếu có search hoặc category)
      let items = (res.data as VocabItem[]) || [];
      if (search) {
        const keyword = search.toLowerCase();
        items = items.filter(
          (v) =>
            (v.word || "").toLowerCase().includes(keyword) ||
            (v.meaning || "").toLowerCase().includes(keyword)
        );
      }
      if (categoryId && categoryId !== "all") {
        items = items.filter(
          (v) => String(v.categoryId) === String(categoryId)
        );
      }

      return { items, total: items.length, search, categoryId };
    } catch (e) {
      return rejectWithValue("Không tải được danh sách từ vựng");
    }
  }
);

// Gọi API thêm từ vựng mới, có kiểm tra trùng từ trước khi gửi
export const createVocab = createAsyncThunk(
  "vocabs/create",
  async (payload: Omit<VocabItem, "id">, { getState, rejectWithValue }) => {
    try {
      const state = getState() as { vocabs: { items: VocabItem[] } };
      const existing = state.vocabs.items.find(
        (v) => v.word.trim().toLowerCase() === payload.word.trim().toLowerCase()
      );

      if (existing) {
        return rejectWithValue("Từ vựng này đã tồn tại!");
      }

      const res = await axiosClient.post("/vocabs", payload);
      return res.data as VocabItem;
    } catch (e) {
      return rejectWithValue("Thêm từ vựng thất bại");
    }
  }
);

// Gọi API cập nhật từ vựng, có kiểm tra trùng từ trước khi sửa
export const updateVocab = createAsyncThunk(
  "vocabs/update",
  async (payload: VocabItem, { getState, rejectWithValue }) => {
    try {
      const { id, word, ...rest } = payload;
      const state = getState() as { vocabs: { items: VocabItem[] } };
      const existing = state.vocabs.items.find(
        (v) =>
          v.word.trim().toLowerCase() === word.trim().toLowerCase() &&
          v.id !== id
      );

      if (existing) {
        return rejectWithValue("Từ vựng này đã tồn tại!");
      }

      const res = await axiosClient.patch(`/vocabs/${id}`, { word, ...rest });
      return res.data as VocabItem;
    } catch (e) {
      return rejectWithValue("Cập nhật từ vựng thất bại");
    }
  }
);

// Gọi API xóa từ vựng theo id
export const deleteVocab = createAsyncThunk(
  "vocabs/delete",
  async (id: number | string, { rejectWithValue }) => {
    try {
      await axiosClient.delete(`/vocabs/${id}` as string);
      return id;
    } catch (e) {
      return rejectWithValue("Xoá từ vựng thất bại");
    }
  }
);

// Slice quản lý state của vocab và xử lý action từ các async thunk
const vocabsSlice = createSlice({
  name: "vocabs",
  initialState,
  reducers: {
    // Cập nhật giá trị tìm kiếm trong state
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload;
    },
    // Cập nhật bộ lọc danh mục hiện tại
    setCategoryFilter(state, action: PayloadAction<string | number | "all">) {
      state.categoryFilter = action.payload;
    },
  },
  // Xử lý kết quả của các async thunk (pending / fulfilled / rejected)
  extraReducers: (builder) => {
    builder
      .addCase(fetchVocabs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchVocabs.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.items;
        state.total = action.payload.total;
        state.search = action.payload.search;
        state.categoryFilter = action.payload.categoryId ?? "all";
      })
      .addCase(fetchVocabs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(createVocab.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
        state.total += 1;
      })
      .addCase(updateVocab.fulfilled, (state, action) => {
        const idx = state.items.findIndex((v) => v.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(deleteVocab.fulfilled, (state, action) => {
        state.items = state.items.filter((v) => v.id !== action.payload);
        state.total = Math.max(0, state.total - 1);
      });
  },
});

// Xuất các action và reducer để sử dụng trong app
export const { setSearch, setCategoryFilter } = vocabsSlice.actions;
export default vocabsSlice.reducer;
