import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../store';
import { TOrder } from '@utils-types';

const selectOrdersState = (state: RootState) => state.orders;

export const getOrdersLoading = createSelector(
  [selectOrdersState],
  (orders) => orders?.isLoading ?? false
);

export const getOrders = createSelector(
  [selectOrdersState],
  (orders) => orders?.orders ?? []
);
