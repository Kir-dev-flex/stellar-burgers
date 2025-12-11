import { rootReducer } from './rootReducer';

describe('rootReducer', () => {
  it('should return correct initial state when called with undefined state and unknown action', () => {
    const state = rootReducer(undefined, { type: 'UNKNOWN_ACTION' });
    expect(state).toHaveProperty('ingredients');
    expect(state).toHaveProperty('user');
    expect(state).toHaveProperty('feeds');
    expect(state).toHaveProperty('orders');
    expect(state).toHaveProperty('burgerConstructor');
    expect(state).toHaveProperty('order');
    expect(state).toHaveProperty('orderInfo');
  });

  it('should have correct initial state for ingredients', () => {
    const state = rootReducer(undefined, { type: '@@INIT' });
    expect(state.ingredients).toEqual({
      ingredients: [],
      isLoading: false,
      error: null
    });
  });

  it('should have correct initial state for user', () => {
    const state = rootReducer(undefined, { type: '@@INIT' });
    expect(state.user).toEqual({
      user: null,
      isAuthChecked: false,
      isLoading: false,
      error: null
    });
  });

  it('should have correct initial state for burgerConstructor', () => {
    const state = rootReducer(undefined, { type: '@@INIT' });
    expect(state.burgerConstructor).toEqual({
      bun: null,
      ingredients: []
    });
  });
});

