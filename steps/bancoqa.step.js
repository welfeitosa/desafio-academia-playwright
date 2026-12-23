import { expect } from '@playwright/test';
import { Then } from '../support/bdd.js';
import { BancoQAPage } from '../pages/Modulos/BancoQApage.js';



Then('depositaar o valor de {string} reais', async ({ page }, valor) => {
  const BancoQA = new BancoQAPage(page);
  await BancoQA.depositar(valor);
});

Then('o usuário conofere que a mensagem de {string} apareceu na tela', async ({ page }, mensagem) => {
  const BancoQA = new BancoQAPage(page);
  await BancoQA.validarMensagem(mensagem);
});