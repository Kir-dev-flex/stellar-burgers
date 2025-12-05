import { RootState } from '../store';
import { TUser } from '@utils-types';

export const getUser = (state: RootState): TUser | null =>
  state.user?.user ?? null;

export const getIsAuthChecked = (state: RootState): boolean =>
  state.user?.isAuthChecked ?? false;

export const getUserLoading = (state: RootState): boolean =>
  state.user?.isLoading ?? false;

export const getUserError = (state: RootState): string | null =>
  state.user?.error ?? null;
