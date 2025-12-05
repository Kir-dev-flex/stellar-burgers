import { useEffect } from 'react';
import { FC } from 'react';
import { useDispatch, useSelector } from '../../services/store';
import { fetchOrders } from '../../services/slices/ordersSlice';
import {
  getOrders,
  getOrdersLoading
} from '../../services/selectors/ordersSelectors';
import { ProfileOrdersUI } from '@ui-pages';

export const ProfileOrders: FC = () => {
  const dispatch = useDispatch();
  const orders = useSelector(getOrders);
  const isLoading = useSelector(getOrdersLoading);

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  if (isLoading && orders.length === 0) {
    return null;
  }

  return <ProfileOrdersUI orders={orders} />;
};
