import { expect } from '@playwright/test';
export class BancoQAPage {
  constructor(page) {
    this.page = page;
    this.inputDeposito = page.getByLabel('Valor do depósito');
    this.btnaAdicionarsaldo = page.getByRole('button', { name: 'Adicionar saldo'});
    this.mensagemSucesso = page.locator('.success-message')

  }
  async depositar(valor){
    await this.inputDeposito.fill(valor);
    await this.btnaAdicionarsaldo.click();
  }
  async validarMensagem(mensagem){
    await expect(this.mensagemSucesso).toContainText(mensagem);
  }
}