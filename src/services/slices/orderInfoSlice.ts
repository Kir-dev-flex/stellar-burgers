import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { TOrder } from '@utils-types';
import { getOrderByNumberApi } from '@api';

type TOrderInfoState = {
  order: TOrder | null;
  isLoading: boolean;
  error: string | null;
};

const initialState: TOrderInfoState = {
  order: null,
  isLoading: false,
  error: null
};

export const fetchOrderByNumber = createAsyncThunk(
  'orderInfo/fetch',
  async (number: number) => {
    const response = await getOrderByNumberApi(number);
    if (response.success) {
      return response.orders[0];
    }
    return Promise.reject(new Error('Заказ не найден'));
  }
);

const orderInfoSlice = createSlice({
  name: 'orderInfo',
  initialState,
  reducers: {
    clearOrderInfo: (state) => {
      state.order = null;
      state.error = null;
      state.isLoading = false;
    }
  },

  extraReducers: (builder) => {
    builder.addCase(fetchOrderByNumber.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });

    builder.addCase(
      fetchOrderByNumber.fulfilled,
      (state, action: PayloadAction<TOrder>) => {
        state.isLoading = false;
        state.order = action.payload;
        state.error = null;
      }
    );

    builder.addCase(fetchOrderByNumber.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.error.message || 'Ошибка загрузки заказа';
      state.order = null;
    });
  }
});

export const orderInfoReducer = orderInfoSlice.reducer;

export const orderInfoActions = orderInfoSlice.actions;
