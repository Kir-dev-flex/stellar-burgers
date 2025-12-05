import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../store';
import { TOrder } from '@utils-types';

const selectFeedsState = (state: RootState) => state.feeds;

export const getFeedsLoading = createSelector(
  [selectFeedsState],
  (feeds) => feeds?.isLoading ?? false
);

export const getFeeds = createSelector(
  [selectFeedsState],
  (feeds) => feeds?.orders ?? []
);

export const getFeedsTotal = createSelector(
  [selectFeedsState],
  (feeds) => feeds?.total ?? 0
);

export const getFeedsTotalToday = createSelector(
  [selectFeedsState],
  (feeds) => feeds?.totalToday ?? 0
);
