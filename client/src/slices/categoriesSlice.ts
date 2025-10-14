import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import axiosClient from "../apis/axiosClient";
// Cấu trúc 1 danh mục
export interface Category {
  id?: number | string;
  name: string;
  description?: string;
}
// Kiểu tham số truyền vào khi fetch
export interface FetchParams {
  search?: string;
}

// Cấu trúc state của categories slice
interface CategoriesState {
  items: Category[];
  loading: boolean;
  total: number;
  page: number;
  limit: number;
  search: string;
  error: string | null;
}

/*GIÁ TRỊ KHỞI TẠO*/
const initialState: CategoriesState = {
  items: [],
  loading: false,
  total: 0,
  page: 1,
  limit: 10,
  search: "",
  error: null,
};

/* fetch danh mục*/
export const fetchCategories = createAsyncThunk(
  "categories/fetch",
  async (params: FetchParams | undefined, { getState, rejectWithValue }) => {
    try {
      // Lấy search hiện tại trong store
      const state = getState() as { categories: CategoriesState };
      const search = params?.search ?? state.categories.search;
      const res = await axiosClient.get("/categories", {
        params: { name_like: search || undefined },
      });
      let items = res.data as Category[];
      if (search) {
        const keyword = search.toLowerCase();
        items = items.filter((c) =>
          (c.name || "").toLowerCase().includes(keyword)
        );
      }
      return {
        items,
        total: items.length,
        search,
      };
    } catch (e) {
      // Nếu lỗi, trả về reject để hiển thị thông báo
      return rejectWithValue("Không tải được danh mục");
    }
  }
);

/*thêm danh mục*/
export const createCategory = createAsyncThunk(
  "categories/create",
  async (payload: Omit<Category, "id">, { getState, rejectWithValue }) => {
    try {
      const state = getState() as { categories: CategoriesState };
      const existing = state.categories.items.find(
        (c) => c.name.trim().toLowerCase() === payload.name.trim().toLowerCase()
      );
      if (existing) {
        return rejectWithValue("Tên danh mục đã tồn tại!");
      }
      const res = await axiosClient.post("/categories", payload);
      return res.data as Category;
    } catch (e) {
      return rejectWithValue("Thêm danh mục thất bại");
    }
  }
);

/* cập nhật */
export const updateCategory = createAsyncThunk(
  "categories/update",
  async (payload: Category, { getState, rejectWithValue }) => {
    try {
      const { id, name, ...rest } = payload;
      const state = getState() as { categories: CategoriesState };
      const existing = state.categories.items.find(
        (c) =>
          c.name.trim().toLowerCase() === name.trim().toLowerCase() &&
          c.id !== id
      );

      if (existing) {
        return rejectWithValue("Tên danh mục đã tồn tại!");
      }
      try {
        const res = await axiosClient.patch(`/categories/${id}`, {
          name,
          ...rest,
        });
        return res.data as Category;
      } catch (err: any) {
        if (err?.response?.status === 404) {
          const altId = typeof id === "string" ? Number(id) : String(id);
          const res = await axiosClient.patch(`/categories/${altId}`, {
            name,
            ...rest,
          });
          return res.data as Category;
        }
        throw err;
      }
    } catch (e) {
      return rejectWithValue("Cập nhật danh mục thất bại");
    }
  }
);

/*xóa danh mục*/
export const deleteCategory = createAsyncThunk(
  "categories/delete",
  async (id: number | string, { rejectWithValue }) => {
    try {
      try {
        // Xóa danh mục theo id
        await axiosClient.delete(`/categories/${id}`);
        return id;
      } catch (err: any) {
        if (err?.response?.status === 404) {
          const altId = typeof id === "string" ? Number(id) : String(id);
          await axiosClient.delete(`/categories/${altId}`);
          return id;
        }
        throw err;
      }
    } catch (e) {
      return rejectWithValue("Xoá danh mục thất bại");
    }
  }
);

/*tạo slice*/
const categoriesSlice = createSlice({
  name: "categories",
  initialState,
  reducers: {
    // tìm kiếm
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload;
    },
    // Cập nhật trang hiện tại (phân trang)
    setPage(state, action: PayloadAction<number>) {
      state.page = action.payload;
    },
    // Cập nhật giới hạn số dòng hiển thị
    setLimit(state, action: PayloadAction<number>) {
      state.limit = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.items;
        state.total = action.payload.total;
        state.search = action.payload.search;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      /* Create Category */
      .addCase(createCategory.fulfilled, (state, action) => {
        // Thêm danh mục mới vào đầu danh sách
        state.items.unshift(action.payload);
        state.total += 1;
      })

      /* Update Category */
      .addCase(updateCategory.fulfilled, (state, action) => {
        // Tìm vị trí của danh mục cũ và thay thế bằng dữ liệu mới
        const idx = state.items.findIndex((c) => c.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      })

      /*Delete Category */
      .addCase(deleteCategory.fulfilled, (state, action) => {
        // Xóa danh mục có id tương ứng khỏi danh sách
        state.items = state.items.filter((c) => c.id !== action.payload);
        state.total = Math.max(0, state.total - 1);
      });
  },
});

export const { setSearch, setPage, setLimit } = categoriesSlice.actions;
export default categoriesSlice.reducer;
