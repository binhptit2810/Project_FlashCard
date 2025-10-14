import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosClient from "../apis/axiosClient";

export interface Flashcard {
  id?: number | string;
  word: string;
  meaning: string;
  isLearned?: boolean;
  categoryId?: number | string;
}

interface FlashcardState {
  items: Flashcard[];
  loading: boolean;
  error: string | null;
  currentIndex: number;
}

const initialState: FlashcardState = {
  items: [],
  loading: false,
  error: null,
  currentIndex: 0,
};

// Lấy toàn bộ danh sách từ vựng (GET /vocabs)
export const fetchFlashcards = createAsyncThunk(
  "flashcards/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosClient.get("/vocabs");
      return res.data as Flashcard[];
    } catch (e) {
      return rejectWithValue("Không thể tải danh sách flashcard");
    }
  }
);

// Cập nhật trạng thái đã học (PATCH /vocabs/:id)
// export const markAsLearned = createAsyncThunk(
//   "flashcards/markAsLearned",
//   async (id: number | string, { rejectWithValue }) => {
//     try {
//       const res = await axiosClient.patch(`/vocabs/${id}`, { isLearned: true });
//       return res.data as Flashcard;
//     } catch (e) {
//       return rejectWithValue("Cập nhật trạng thái học thất bại");
//     }
//   }
// );
export const markAsLearned = createAsyncThunk(
  "flashcards/markAsLearned",
  async (
    {
      id,
      currentStatus,
    }: { id: number | string; currentStatus: boolean | undefined },
    { rejectWithValue }
  ) => {
    try {
      const updated = !currentStatus; // Đảo trạng thái học
      const res = await axiosClient.patch(`/vocabs/${id}`, {
        isLearned: updated,
      });
      return res.data as Flashcard;
    } catch (e) {
      return rejectWithValue("Cập nhật trạng thái học thất bại");
    }
  }
);

const flashcardSlice = createSlice({
  name: "flashcards",
  initialState,
  reducers: {
    nextCard(state) {
      if (state.items.length > 0) {
        state.currentIndex = (state.currentIndex + 1) % state.items.length;
      }
    },
    prevCard(state) {
      if (state.items.length > 0) {
        state.currentIndex =
          (state.currentIndex - 1 + state.items.length) % state.items.length;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFlashcards.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFlashcards.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchFlashcards.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(markAsLearned.fulfilled, (state, action) => {
        const idx = state.items.findIndex((f) => f.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      });
  },
});

export const { nextCard, prevCard } = flashcardSlice.actions;
export default flashcardSlice.reducer;
