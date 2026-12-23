import { expect } from '@playwright/test';
import { Then } from '../support/bdd.js';
import { HomePage } from '../pages/HomePage.js';

// Steps que servem para várias features

Then('vejo a mensagem {string}', async ({ page }, mensagem) => {
  await expect(page.getByText(mensagem)).toBeVisible();
});

Then('vejo a saudação com o meu nome', async ({ page, ctx }) => {
  const homePage = new HomePage(page);
  await expect(homePage.saudacao).toHaveText(`Bem-vindo, ${ctx.usuario.nome}!`);
});

Then('verifica que está na tela inicial da plataforma', async ({ page }) => {
  const homePage = new HomePage(page);
  await expect(homePage.titulo).toBeVisible();
});

Then('abrir o {string}', async ({ page }, modulo) => {
  const homePage = new HomePage(page);
  await homePage.clicarModulo(modulo);

});



