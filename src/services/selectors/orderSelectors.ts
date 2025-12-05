import { RootState } from '../store';
import { TOrder } from '@utils-types';

export const getOrder = (state: RootState): TOrder | null =>
  state.order?.order ?? null;

export const getOrderLoading = (state: RootState): boolean =>
  state.order?.isLoading ?? false;

export const getOrderError = (state: RootState): string | null =>
  state.order?.error ?? null;
