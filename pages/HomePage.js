export class HomePage {
  constructor(page) {
    this.page = page;
    this.titulo = page.getByRole('heading', { name: 'Bem-vindo ao Testa aí QA' });
    this.saudacao = page.getByTestId('header-user-name');
    this.modulos = page.locator('.module-card');
  }
  async clicarModulo(modulo){
   await this.modulos.filter({hasText: modulo}).getByRole('button',{name: 'Acessar'}).click() 
  }
}
