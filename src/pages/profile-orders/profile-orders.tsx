import { useEffect } from 'react';
import { FC } from 'react';
import { useDispatch, useSelector } from '../../services/store';
import { fetchOrders } from '../../services/slices/ordersSlice';
import { fetchIngredients } from '../../services/slices/ingredientsSlice';
import {
  getOrders,
  getOrdersLoading
} from '../../services/selectors/ordersSelectors';
import { getIngredients } from '../../services/selectors/ingredientsSelectors';
import { ProfileOrdersUI } from '@ui-pages';

export const ProfileOrders: FC = () => {
  const dispatch = useDispatch();
  const orders = useSelector(getOrders);
  const isLoading = useSelector(getOrdersLoading);
  const ingredients = useSelector(getIngredients);

  useEffect(() => {
    dispatch(fetchOrders());
    if (ingredients.length === 0) {
      dispatch(fetchIngredients());
    }
  }, [dispatch, ingredients.length]);

  if (isLoading && orders.length === 0) {
    return null;
  }

  return <ProfileOrdersUI orders={orders} />;
};
