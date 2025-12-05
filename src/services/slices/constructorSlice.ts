import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TIngredient, TConstructorIngredient } from '@utils-types';
import { v4 as uuidv4 } from 'uuid';

type TConstructorState = {
  bun: TIngredient | null;
  ingredients: TConstructorIngredient[];
};

const initialState: TConstructorState = {
  bun: null,
  ingredients: []
};

const constructorSlice = createSlice({
  name: 'burgerConstructor',
  initialState,
  reducers: {
    addBun: (state, action: PayloadAction<TIngredient>) => {
      state.bun = action.payload;
    },
    addIngredient: (state, action: PayloadAction<TIngredient>) => {
      const newIngredient: TConstructorIngredient = {
        ...action.payload,
        id: uuidv4()
      };
      state.ingredients.push(newIngredient);
    },
    removeIngredient: (state, action: PayloadAction<string>) => {
      state.ingredients = state.ingredients.filter(
        (item) => item.id !== action.payload
      );
    },
    moveIngredient: (
      state,
      action: PayloadAction<{ dragIndex: number; hoverIndex: number }>
    ) => {
      const { dragIndex, hoverIndex } = action.payload;

      if (
        dragIndex >= 0 &&
        hoverIndex >= 0 &&
        dragIndex < state.ingredients.length &&
        hoverIndex < state.ingredients.length &&
        dragIndex !== hoverIndex
      ) {
        const draggedItem = state.ingredients[dragIndex];
        state.ingredients.splice(dragIndex, 1);
        state.ingredients.splice(hoverIndex, 0, draggedItem);
      } else {
        state.ingredients = [...state.ingredients];
      }
    },
    clearConstructor: (state) => {
      state.bun = null;
      state.ingredients = [];
    }
  }
});

export const constructorReducer = constructorSlice.reducer;
export const constructorActions = constructorSlice.actions;
