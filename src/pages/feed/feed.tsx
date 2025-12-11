import { useEffect } from 'react';
import { Preloader } from '@ui';
import { FeedUI } from '@ui-pages';
import { FC } from 'react';
import { useDispatch, useSelector } from '../../services/store';
import { fetchFeeds } from '../../services/slices/feedsSlice';
import {
  getFeeds,
  getFeedsLoading
} from '../../services/selectors/feedsSelectors';

export const Feed: FC = () => {
  const dispatch = useDispatch();
  const orders = useSelector(getFeeds);
  const isLoading = useSelector(getFeedsLoading);

  useEffect(() => {
    dispatch(fetchFeeds());
  }, [dispatch]);

  if (isLoading && orders.length === 0) {
    return <Preloader />;
  }

  return (
    <FeedUI orders={orders} handleGetFeeds={() => dispatch(fetchFeeds())} />
  );
};
