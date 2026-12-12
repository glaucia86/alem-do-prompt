const test = require('node:test');
const assert = require('node:assert/strict');
const {decidir} = require('../js/decisao.js');
const cenarios = [
  ['40 reservadas', {}, {livre:60, falta:20, custo:240000, rota:'GERENCIA'}],
  ['20 reservadas', {reservado:20}, {livre:80, falta:0, custo:0, rota:'SEM_COMPRA'}],
  ['30 reservadas', {reservado:30}, {livre:70, falta:10, custo:120000, rota:'COORDENACAO'}],
  ['reserva ausente', {reservado:null}, {rota:'REVALIDAR'}],
  ['zero é uma informação', {reservado:0}, {livre:100, falta:0, custo:0, rota:'SEM_COMPRA'}],
  ['reserva negativa', {reservado:-1}, {rota:'REVALIDAR'}],
  ['saldo incoerente', {reservado:101}, {rota:'REVALIDAR'}],
  ['acesso negado antes do cálculo', {escopo:false, reservado:null}, {rota:'NEGAR'}],
  ['depósito errado', {deposito:'D2'}, {rota:'NEGAR'}],
  ['outro código de peça', {item:'R8'}, {rota:'NEGAR'}],
  ['tempo excedido', {idadeMin:6}, {rota:'REVALIDAR'}],
  ['limite de vigência inclusive', {idadeMin:5}, {livre:60, falta:20, custo:240000, rota:'GERENCIA'}],
  ['exatamente R$ 2.000', {preco:10000}, {livre:60, falta:20,custo:200000,rota:'COORDENACAO'}],
  ['prazo incompatível', {entregaATempo:false}, {livre:60, falta:20,rota:'REVER_OFERTA'}]
];
for(const [nome, entrada, esperado] of cenarios)
  test(nome,()=>assert.deepEqual(decidir(entrada), esperado));
test('para cada uma das 101 reservas possíveis, falta e saldo fecham', () => {
  for(let i=0;i<=100;i++){
    const r=decidir({reservado:i});
    assert.equal(r.livre+i,100);
    assert.equal(r.falta, Math.max(0,i-20));
    assert.equal(r.custo,r.falta*12000);
    assert.equal(r.rota, i<=20?'SEM_COMPRA':i<=36?'COORDENACAO':'GERENCIA');
  }
});
