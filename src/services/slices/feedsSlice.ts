import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { TOrder, TOrdersData } from '@utils-types';
import { getFeedsApi } from '@api';

type TFeedsState = {
  orders: TOrder[];
  total: number;
  totalToday: number;
  isLoading: boolean;
  error: string | null;
};

const initialState: TFeedsState = {
  orders: [],
  total: 0,
  totalToday: 0,
  isLoading: false,
  error: null
};

export const fetchFeeds = createAsyncThunk('feeds/fetch', async () => {
  const response = await getFeedsApi();
  return {
    orders: response.orders,
    total: response.total,
    totalToday: response.totalToday
  };
});

const feedsSlice = createSlice({
  name: 'feeds',
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder.addCase(fetchFeeds.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });

    builder.addCase(
      fetchFeeds.fulfilled,
      (state, action: PayloadAction<TOrdersData>) => {
        state.isLoading = false;
        state.orders = action.payload.orders.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        state.total = action.payload.total;
        state.totalToday = action.payload.totalToday;
        state.error = null;
      }
    );

    builder.addCase(fetchFeeds.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.error.message || 'Ошибка загрузки ленты заказов';
      state.orders = [];
      state.total = 0;
      state.totalToday = 0;
    });
  }
});

export const feedsReducer = feedsSlice.reducer;

export const feedsActions = feedsSlice.actions;
