import { FC, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { TConstructorIngredient } from '@utils-types';
import { BurgerConstructorUI } from '@ui';
import { useDispatch, useSelector } from '../../services/store';
import { fetchFeeds } from '../../services/slices/feedsSlice';
import {
  getConstructorBun,
  getConstructorIngredients
} from '../../services/selectors/constructorSelectors';
import {
  getOrder,
  getOrderLoading
} from '../../services/selectors/orderSelectors';
import { createOrder } from '../../services/slices/orderSlice';
import { orderActions } from '../../services/slices/orderSlice';
import { constructorActions } from '../../services/slices/constructorSlice';
import { getUser } from '../../services/selectors/userSelectors';
import { fetchOrders } from '../../services/slices/ordersSlice';

export const BurgerConstructor: FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const bun = useSelector(getConstructorBun);
  const ingredients = useSelector(getConstructorIngredients);
  const order = useSelector(getOrder);
  const orderRequest = useSelector(getOrderLoading);
  const user = useSelector(getUser);

  const constructorItems = {
    bun: bun || null,
    ingredients: ingredients || []
  };

  const onOrderClick = () => {
    if (!bun || orderRequest) return;

    if (!user) {
      navigate('/login');
      return;
    }

    const orderIngredients = [
      bun._id,
      ...(ingredients || []).map((item) => item._id),
      bun._id
    ];

    dispatch(createOrder(orderIngredients))
      .unwrap()
      .then(() => {
        dispatch(fetchFeeds());
        dispatch(fetchOrders());
      });
  };

  const closeOrderModal = () => {
    dispatch(orderActions.clearOrder());
    dispatch(constructorActions.clearConstructor());
  };

  const price = useMemo(
    () =>
      (bun ? bun.price * 2 : 0) +
      (ingredients || []).reduce(
        (s: number, v: TConstructorIngredient) => s + v.price,
        0
      ),
    [bun, ingredients]
  );

  return (
    <BurgerConstructorUI
      price={price}
      orderRequest={orderRequest}
      constructorItems={constructorItems}
      orderModalData={order}
      onOrderClick={onOrderClick}
      closeOrderModal={closeOrderModal}
    />
  );
};
