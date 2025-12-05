import { useEffect } from 'react';
import { Preloader } from '@ui';
import { FeedUI } from '@ui-pages';
import { FC } from 'react';
import { useDispatch, useSelector } from '../../services/store';
import { fetchFeeds } from '../../services/slices/feedsSlice';
import { fetchIngredients } from '../../services/slices/ingredientsSlice';
import {
  getFeeds,
  getFeedsLoading
} from '../../services/selectors/feedsSelectors';
import { getIngredients } from '../../services/selectors/ingredientsSelectors';

export const Feed: FC = () => {
  const dispatch = useDispatch();
  const orders = useSelector(getFeeds);
  const isLoading = useSelector(getFeedsLoading);
  const ingredients = useSelector(getIngredients);

  useEffect(() => {
    dispatch(fetchFeeds());
    if (ingredients.length === 0) {
      dispatch(fetchIngredients());
    }
  }, [dispatch, ingredients.length]);

  if (isLoading && orders.length === 0) {
    return <Preloader />;
  }

  return (
    <FeedUI orders={orders} handleGetFeeds={() => dispatch(fetchFeeds())} />
  );
};
