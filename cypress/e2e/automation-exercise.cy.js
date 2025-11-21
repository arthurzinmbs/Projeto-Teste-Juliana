// ======================================================
// Testes E2E - Automation Exercise
// ======================================================
import { faker } from '@faker-js/faker';

describe('Automation Exercise - Testes E2E', () => {
  
  const nome = faker.person.firstName();
  const sobrenome = faker.person.lastName();
  const email = 'macio451@gmail.com';
  const senha = '12345678';

  // ======================================================
  // TC01 - Cadastrar Usuário
  // ======================================================
  it('TC01 - Cadastrar Usuário', () => {
    cy.visit('https://automationexercise.com/');
    cy.get('a[href="/login"]').click();

    cy.get('input[data-qa="signup-name"]').type(nome);
    cy.get('input[data-qa="signup-email"]').type(email);
    cy.get('button[data-qa="signup-button"]').click();

    cy.get('#id_gender1').check();
    cy.get('#password').type(senha);
    cy.get('#days').select('10');
    cy.get('#months').select('May');
    cy.get('#years').select('2000');
    cy.get('#newsletter').check();
    cy.get('#optin').check();
    cy.get('input[data-qa="first_name"]').type(nome);
    cy.get('input[data-qa="last_name"]').type(sobrenome);
    cy.get('input[data-qa="address"]').type('Rua das Flores, 123');
    cy.get('select[data-qa="country"]').select('Canada');
    cy.get('input[data-qa="state"]').type('PE');
    cy.get('input[data-qa="city"]').type('Recife');
    cy.get('input[data-qa="zipcode"]').type('55000');
    cy.get('input[data-qa="mobile_number"]').type('81999999999');

    cy.get('button[data-qa="create-account"]').click();
    cy.get('h2[data-qa="account-created"]').should('contain', 'Account Created');
  });

  // ======================================================
  // TC02 - Login Usuário Existente
  // ======================================================
  it('TC02 - Login Usuário Existente', () => {
    cy.visit('https://automationexercise.com/');
    cy.get('a[href="/login"]').click();

    cy.get('input[data-qa="login-email"]').type(email);
    cy.get('input[data-qa="login-password"]').type(senha);
    cy.get('button[data-qa="login-button"]').click();

    cy.contains(`Logged in as ${nome}`).should('be.visible');
  });

  // ======================================================
  // TC03 - Login com credenciais incorretas
  // ======================================================
  it('TC03 - Login com falha', () => {
    cy.visit('https://automationexercise.com/');
    cy.get('a[href="/login"]').click();

    cy.get('input[data-qa="login-email"]').type('email@errado.com');
    cy.get('input[data-qa="login-password"]').type('senhaerrada');
    cy.get('button[data-qa="login-button"]').click();

    cy.contains('Your email or password is incorrect!').should('be.visible');
  });

  // ======================================================
  // TC04 - Logout após login
  // ======================================================
  it('TC04 - Logout Usuário', () => {
    cy.visit('https://automationexercise.com/');
    cy.get('a[href="/login"]').click();

    cy.get('input[data-qa="login-email"]').type(email);
    cy.get('input[data-qa="login-password"]').type(senha);
    cy.get('button[data-qa="login-button"]').click();

    cy.contains(`Logged in as ${nome}`).should('be.visible');

    cy.get('a[href="/logout"]').first().click();
    cy.url().should('include', '/login');
  });

  // ======================================================
  // TC05 - Registrar novo usuário com e-mail existente
  // ======================================================
  it('TC05 - Cadastro com e-mail existente', () => {
    cy.visit('https://automationexercise.com/');
    cy.get('a[href="/login"]').click();

    cy.get('input[data-qa="signup-name"]').type('Joao');
    cy.get('input[data-qa="signup-email"]').type(email);
    cy.get('button[data-qa="signup-button"]').click();

    cy.contains('Email Address already exist!').should('be.visible');
  });

  // ======================================================
  // TC06 - Contato via formulário
  // ======================================================
  it('TC06 - Formulário de Contato', () => {
    cy.visit('https://automationexercise.com/');
    cy.contains('Contact us').click();

    cy.get('input[data-qa="name"]').type('Arthur');
    cy.get('input[data-qa="email"]').type('arthur@test.com');
    cy.get('input[data-qa="subject"]').type('Dúvida');
    cy.get('textarea[data-qa="message"]').type('Mensagem de teste.');

    cy.get('input[data-qa="submit-button"]').click();
    cy.contains('Success! Your details have been submitted successfully.').should('be.visible');
  });

  // ======================================================
  // TC08 - Verificar produtos
  // ======================================================
  it('TC08 - Listar Produtos', () => {
    cy.visit('https://automationexercise.com/');
    cy.get('a[href="/products"]').click();

    cy.contains('All Products').should('be.visible');
    cy.get('.product-image-wrapper').should('have.length.greaterThan', 1);
  });

  // ======================================================
  // TC09 - Pesquisar Produto
  // ======================================================
  it('TC09 - Buscar Produto', () => {
    cy.visit('https://automationexercise.com/products');

    cy.get('#search_product').type('dress');
    cy.get('#submit_search').click();

    cy.contains('Searched Products').should('be.visible');
    cy.get('.product-image-wrapper').should('exist');
  });

  // ======================================================
  // TC10 - Visualização detalhada de produto
  // ======================================================
  it('TC10 - Visualizar Detalhes do Produto', () => {
    cy.visit('https://automationexercise.com/products');

    cy.get('.choose > .nav > li > a').first().click();
    cy.get('.product-information').should('be.visible');
  });

  // ======================================================
  // TC15 - Adicionar Produto ao Carrinho
  // ======================================================
  it('TC15 - Adicionar Produto ao Carrinho', () => {
    cy.visit('https://automationexercise.com/products');

    cy.contains('Add to cart').first().click();
    cy.contains('Continue Shopping').click();

    // Clique no primeiro link do carrinho para evitar erro de múltiplos elementos
    cy.get('a[href="/view_cart"]').first().click();
    cy.get('.cart_quantity').should('exist');
  });

});
