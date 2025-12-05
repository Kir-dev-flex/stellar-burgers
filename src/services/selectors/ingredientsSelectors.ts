import { RootState } from '../store';
import { TIngredient } from '@utils-types';

export const getIngredientsLoading = (state: RootState): boolean =>
  state.ingredients?.isLoading ?? false;

export const getIngredients = (state: RootState): TIngredient[] =>
  state.ingredients?.ingredients ?? [];
