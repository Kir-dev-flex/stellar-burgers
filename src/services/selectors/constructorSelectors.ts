import { RootState } from '../store';
import { TIngredient, TConstructorIngredient } from '@utils-types';

export const getConstructorBun = (state: RootState): TIngredient | null =>
  state.burgerConstructor?.bun ?? null;

export const getConstructorIngredients = (
  state: RootState
): TConstructorIngredient[] => state.burgerConstructor?.ingredients ?? [];
