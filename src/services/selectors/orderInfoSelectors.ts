import { RootState } from '../store';
import { TOrder } from '@utils-types';

export const getOrderInfo = (state: RootState): TOrder | null =>
  state.orderInfo?.order ?? null;

export const getOrderInfoLoading = (state: RootState): boolean =>
  state.orderInfo?.isLoading ?? false;

export const getOrderInfoError = (state: RootState): string | null =>
  state.orderInfo?.error ?? null;
