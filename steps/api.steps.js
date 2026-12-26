import { expect } from '@playwright/test';
import { Given, When, Then } from '../support/bdd.js';
import { UsuariosApi } from '../api/UsuariosApi.js';
import { ContaApi } from '../api/ContaApi.js';
import { gerarUsuario } from '../support/dados.js';
import { BancoQAApi } from '../api/Modulos/BancoQAApi.js';

Given('que cadastrei um novo usuário pela API', async ({ request, ctx }) => {
  ctx.usuario = gerarUsuario();
  const usuariosApi = new UsuariosApi(request);
  const resposta = await usuariosApi.cadastrar(ctx.usuario);
  expect(resposta.status()).toBe(201);
});

When('cadastro um novo usuário pela API', async ({ request, ctx }) => {
  ctx.usuario = gerarUsuario();
  const usuariosApi = new UsuariosApi(request);
  ctx.resposta = await usuariosApi.cadastrar(ctx.usuario);
  ctx.corpo = await ctx.resposta.json();
});

When('cadastro o mesmo usuário novamente pela API', async ({ request, ctx }) => {
  const usuariosApi = new UsuariosApi(request);
  ctx.resposta = await usuariosApi.cadastrar(ctx.usuario);
  ctx.corpo = await ctx.resposta.json();
});

When('faço login pela API', async ({ request, ctx }) => {
  const usuariosApi = new UsuariosApi(request);
  ctx.resposta = await usuariosApi.login(ctx.usuario.email, ctx.usuario.senha);
  ctx.corpo = await ctx.resposta.json();
  ctx.token = ctx.corpo.accessToken;
});

When('consulto a minha conta pela API', async ({ request, ctx }) => {
  const contaApi = new ContaApi(request);
  ctx.resposta = await contaApi.consultar(ctx.token);
  ctx.corpo = await ctx.resposta.json();
});

When('consulto a conta pela API sem token', async ({ request, ctx }) => {
  const contaApi = new ContaApi(request);
  ctx.resposta = await contaApi.consultarSemToken();
  ctx.corpo = await ctx.resposta.json();
});

Then('a API responde com o status {int}', async ({ ctx }, status) => {
  expect(ctx.resposta.status()).toBe(status);
});

Then('a resposta traz a mensagem {string}', async ({ ctx }, mensagem) => {
  expect(ctx.corpo.message).toBe(mensagem);
});

Then('a resposta traz um token de acesso', async ({ ctx }) => {
  expect(ctx.corpo.accessToken).toBeTruthy();
});

Then('o saldo da conta é {int}', async ({ ctx }, saldo) => {
  expect(ctx.corpo.account.balance).toBe(saldo);
});

Given('que faço login na API com o meu usuário do arquivo .env', async ({ request, ctx }) => {
  const apiPage = new UsuariosApi(request);
  const response = await apiPage.login(process.env.USUARIO_EMAIL, process.env.USUARIO_SENHA);

  expect(response.status()).toBe(200);

  const body = await response.json();
  ctx.token = body.accessToken;

});

When('depositar {string} pela API', async ({ request, ctx }, valor) => {
  const banco_QA_Api = new BancoQAApi(request)
  const response = await banco_QA_Api.depositarApi(ctx.token, valor)

  ctx.resposta = response;
  ctx.body = await response.json();
  
});

Then('confere o status {string} e a mensagem {string}', async ({ ctx }, status, mensagem) => {
  expect(ctx.resposta.status()).toBe(Number(status));
  expect(ctx.body.message).toBe(mensagem);
});

