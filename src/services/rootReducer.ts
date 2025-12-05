import { combineReducers } from '@reduxjs/toolkit';
import { ingredientsReducer } from './slices/ingredientsSlice';
import { userReducer } from './slices/userSlice';
import { feedsReducer } from './slices/feedsSlice';
import { ordersReducer } from './slices/ordersSlice';
import { constructorReducer } from './slices/constructorSlice';
import { orderReducer } from './slices/orderSlice';
import { orderInfoReducer } from './slices/orderInfoSlice';

export const rootReducer = combineReducers({
  ingredients: ingredientsReducer,
  user: userReducer,
  feeds: feedsReducer,
  orders: ordersReducer,
  burgerConstructor: constructorReducer,
  order: orderReducer,
  orderInfo: orderInfoReducer
});
