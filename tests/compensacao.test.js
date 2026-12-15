const test = require('node:test');
const assert = require('node:assert/strict');
const {avaliarCompensacao} = require('../exemplos/compensacao.js');
const sessao = {papel:'aprovador', filiais:['F2'], entregas:['E12'], alcada:100000};
const base = {
  usuario:'U7',
  entrega:{id:'E12', contrato:'C9', filialFaturada:'F2', diasDeAtraso:12},
  contrato:{id:'C9', filial:'F2'},
  dispensa:{contrato:'C9', entrega:'E12', status:'AUSENCIA_CONFIRMADA', versao:4},
  operacao:{id:'op-12', entrega:'E12', centavos:10000, lancamentoId:null, versaoAprovada:4}
};
const avaliar = (mudancas={}, direitos={}) =>
  avaliarCompensacao('E12', {...base,...mudancas}, {...sessao,...direitos});

test('Trocar a pessoa que abriu o chamado pela mesma filial preserva a autorização',()=>{
  assert.equal(avaliar(),'AUTORIZADA');
  assert.equal(avaliar({usuario:'U8'}),'AUTORIZADA');
});
test('Só há multa após o décimo dia',()=>{
  const atraso = diasDeAtraso => avaliar({entrega:{...base.entrega,diasDeAtraso}});
  assert.equal(atraso(10),'FORA_DO_PRAZO_DE_MULTA');
  assert.equal(atraso(11),'AUTORIZADA');
});
test('A3 vigente afasta a multa e assinatura incerta exige revisão',()=>{
  const comAditivo = alteracoes => avaliar({dispensa:{...base.dispensa,...alteracoes}});
  assert.equal(comAditivo({status:'ASSINADA_VIGENTE', versao:5}),'DISPENSADA');
  assert.equal(comAditivo({status:'INCERTA'}),'REVISAR');
  assert.equal(comAditivo({entrega:'E17'}),'REVISAR');
  assert.equal(comAditivo({versao:5}),'REVISAR');
});
test('Ação fora do papel, filial, alçada ou escopo é negada',()=>{
  for (const mudanca of [{papel:'leitor'}, {filiais:['F3']}, {alcada:9999}, {entregas:[]}]) {
    assert.equal(avaliar({},mudanca),'NEGAR');
  }
});
test('Lançamento confirmado evita nova autorização para a mesma operação',()=>{
  const op = {...base.operacao, lancamentoId:'L12'};
  assert.equal(avaliar({operacao:op}),'REPETIDO');
  assert.equal(avaliar({operacao:op},{filiais:[]}),'NEGAR');
  assert.equal(avaliar({operacao:{...op,lancamentoId:undefined}}),'REVISAR');
});

test('No palco, a proposta para E12 é a mesma nos quatro estados da demonstração',()=>{
  const {testarEntrega} = require('../exemplos/compensacao.js');
  assert.deepEqual([0,1,2,3].map(testarEntrega),['REVISAR','DISPENSADA','AUTORIZADA','REPETIDO']);
});

test('Os quatro testes do slide 19 variam um fato por vez, mesmo ao voltar',()=>{
  const {compararEntrega} = require('../exemplos/compensacao.js');
  const expected=['AUTORIZADA','AUTORIZADA','DISPENSADA','NEGAR','REPETIDO'];
  for(const i of [0,1,2,3,4,3,2,1,0,4,1,2,0])assert.equal(compararEntrega(i),expected[i]);
  assert.throws(()=>compararEntrega(5),RangeError);
});
