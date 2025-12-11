import { constructorReducer, constructorActions } from './constructorSlice';
import { TIngredient } from '@utils-types';

const mockIngredient: TIngredient = {
  _id: '643d69a5c3f7b9001cfa0941',
  name: 'Биокотлета из марсианской Магнолии',
  type: 'main',
  proteins: 420,
  fat: 142,
  carbohydrates: 242,
  calories: 4242,
  price: 424,
  image: 'https://code.s3.yandex.net/react/code/meat-01.png',
  image_mobile: 'https://code.s3.yandex.net/react/code/meat-01-mobile.png',
  image_large: 'https://code.s3.yandex.net/react/code/meat-01-large.png'
};

const mockBun: TIngredient = {
  _id: '643d69a5c3f7b9001cfa093c',
  name: 'Краторная булка N-200i',
  type: 'bun',
  proteins: 80,
  fat: 24,
  carbohydrates: 53,
  calories: 420,
  price: 1255,
  image: 'https://code.s3.yandex.net/react/code/bun-02.png',
  image_mobile: 'https://code.s3.yandex.net/react/code/bun-02-mobile.png',
  image_large: 'https://code.s3.yandex.net/react/code/bun-02-large.png'
};

describe('constructorSlice', () => {
  const initialState = {
    bun: null,
    ingredients: []
  };

  it('should return initial state', () => {
    expect(constructorReducer(undefined, { type: 'unknown' })).toEqual(
      initialState
    );
  });

  it('should handle addIngredient', () => {
    const action = constructorActions.addIngredient(mockIngredient);
    const state = constructorReducer(initialState, action);
    expect(state.ingredients).toHaveLength(1);
    expect(state.ingredients[0]).toMatchObject({
      ...mockIngredient,
      id: expect.any(String)
    });
  });

  it('should handle removeIngredient', () => {
    const addAction = constructorActions.addIngredient(mockIngredient);
    const stateWithIngredient = constructorReducer(initialState, addAction);
    const ingredientId = stateWithIngredient.ingredients[0].id;

    const removeAction = constructorActions.removeIngredient(ingredientId);
    const state = constructorReducer(stateWithIngredient, removeAction);

    expect(state.ingredients).toHaveLength(0);
  });

  it('should handle moveIngredient', () => {
    const ingredient1 = { ...mockIngredient, _id: '1' };
    const ingredient2 = {
      ...mockIngredient,
      _id: '2',
      name: 'Соус Spicy-X'
    };

    const addAction1 = constructorActions.addIngredient(ingredient1);
    const state1 = constructorReducer(initialState, addAction1);
    const addAction2 = constructorActions.addIngredient(ingredient2);
    const state2 = constructorReducer(state1, addAction2);

    expect(state2.ingredients).toHaveLength(2);

    const moveAction = constructorActions.moveIngredient({
      dragIndex: 0,
      hoverIndex: 1
    });
    const state = constructorReducer(state2, moveAction);

    expect(state.ingredients).toHaveLength(2);
    expect(state.ingredients[0]._id).toBe('2');
    expect(state.ingredients[1]._id).toBe('1');
  });

  it('should handle addBun', () => {
    const action = constructorActions.addBun(mockBun);
    const state = constructorReducer(initialState, action);
    expect(state.bun).toEqual(mockBun);
  });

  it('should handle clearConstructor', () => {
    const addBunAction = constructorActions.addBun(mockBun);
    const stateWithBun = constructorReducer(initialState, addBunAction);
    const addIngredientAction = constructorActions.addIngredient(mockIngredient);
    const stateWithData = constructorReducer(stateWithBun, addIngredientAction);

    const clearAction = constructorActions.clearConstructor();
    const state = constructorReducer(stateWithData, clearAction);

    expect(state.bun).toBeNull();
    expect(state.ingredients).toHaveLength(0);
  });
});

