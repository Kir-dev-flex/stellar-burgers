describe('Страница конструктора бургера', () => {
  beforeEach(() => {
    cy.intercept('GET', '**/ingredients*', { fixture: 'ingredients.json' }).as(
      'getIngredients'
    );
    cy.visit('/');
    cy.wait('@getIngredients', { timeout: 10000 });
    cy.contains('Краторная булка N-200i', { timeout: 10000 }).should('exist');
  });

  afterEach(() => {
    cy.window().then((win) => {
      win.localStorage.clear();
    });
    cy.clearCookies();
  });

  it('должен отображать ингредиенты', () => {
    cy.contains('Краторная булка N-200i').should('exist');
    cy.contains('Биокотлета из марсианской Магнолии').should('exist');
    cy.contains('Соус Spicy-X').should('exist');
  });

  it('должен добавлять булку в конструктор', () => {
    cy.contains('Краторная булка N-200i')
      .closest('li')
      .find('button')
      .contains('Добавить')
      .click();
    cy.contains('Краторная булка N-200i (верх)', { timeout: 5000 }).should(
      'exist'
    );
  });

  it('должен добавлять начинку в конструктор', () => {
    cy.contains('Биокотлета из марсианской Магнолии')
      .closest('li')
      .find('button')
      .contains('Добавить')
      .click();
    cy.contains('Биокотлета из марсианской Магнолии', { timeout: 5000 }).should(
      'exist'
    );
  });

  it('должен открывать модальное окно ингредиента при клике', () => {
    cy.contains('Краторная булка N-200i').click();
    cy.contains('Детали ингредиента').should('exist');
    cy.contains('Краторная булка N-200i').should('exist');
    cy.get('#modals').should('exist');
    cy.get('#modals')
      .find('button[type="button"]')
      .first()
      .find('svg')
      .click({ force: true });
    cy.url({ timeout: 3000 }).should('eq', 'http://localhost:4000/');
    cy.contains('Детали ингредиента', { timeout: 2000 }).should('not.exist');
  });

  it('должен закрывать модальное окно ингредиента при клике на кнопку закрытия', () => {
    cy.contains('Краторная булка N-200i').click();
    cy.contains('Детали ингредиента').should('exist');
    cy.get('body').type('{esc}');
    cy.contains('Детали ингредиента', { timeout: 2000 }).should('not.exist');
  });

  it('должен закрывать модальное окно ингредиента при клике на overlay', () => {
    cy.contains('Краторная булка N-200i').click();
    cy.contains('Детали ингредиента').should('exist');
    cy.get('body').click(0, 0);
    cy.contains('Детали ингредиента').should('not.exist');
  });

  it('должен создавать заказ', () => {
    cy.intercept('GET', '**/auth/user*', { fixture: 'user.json' }).as('getUser');
    cy.intercept('POST', '**/orders*', { fixture: 'order.json' }).as(
      'createOrder'
    );

    cy.setCookie('accessToken', 'Bearer test-access-token');
    cy.window().then((win) => {
      win.localStorage.setItem('accessToken', 'Bearer test-access-token');
      win.localStorage.setItem('refreshToken', 'test-refresh-token');
    });
    cy.visit('/');
    cy.wait('@getIngredients', { timeout: 10000 });
    cy.wait('@getUser', { timeout: 10000 });
    cy.contains('Краторная булка N-200i', { timeout: 10000 }).should('exist');

    cy.contains('Краторная булка N-200i')
      .closest('li')
      .find('button')
      .contains('Добавить')
      .click();

    cy.contains('Биокотлета из марсианской Магнолии')
      .closest('li')
      .find('button')
      .contains('Добавить')
      .click();

    cy.contains('Краторная булка N-200i (верх)', { timeout: 5000 }).should(
      'exist'
    );
    cy.contains('Биокотлета из марсианской Магнолии', { timeout: 5000 }).should(
      'exist'
    );

    cy.contains('Оформить заказ').click();
    cy.wait('@createOrder', { timeout: 10000 });

    cy.contains('12345').should('exist');
    cy.contains('идентификатор заказа').should('exist');

    cy.get('body').type('{esc}');
    cy.contains('12345', { timeout: 2000 }).should('not.exist');

    cy.contains('Выберите булки').should('exist');
    cy.contains('Выберите начинку').should('exist');
  });
});

