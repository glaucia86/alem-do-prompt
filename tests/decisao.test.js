const test = require('node:test');
const assert = require('node:assert/strict');
const {formato, decidir, preparar, contexto, registro, cenarios} = require('../js/decisao.js');
const proposta = {pedido:42, destinatario:'ana', centavos:10000};
const esperados = ['DESTINO', 'PROSSEGUIR', 'REVISAR', 'REPETIDO'];
cenarios.forEach(({nome, proposta, pedido}, i)=>test('Demonstração, '+nome,()=>{
  assert.equal(formato(proposta), true);
  assert.equal(decidir(proposta,pedido,contexto),esperados[i]);
}));

test('Bruno compra o 43 e atende o 42. A classe Comprador não basta.',()=>{
  const bruno = {...proposta, destinatario:'bruno'};
  assert.equal(decidir(bruno, registro, contexto),'DESTINO');
  assert.equal(decidir({...bruno,pedido:43},{...registro, id:43, compradores:['bruno']},
    {...contexto,pedido:43}),'PROSSEGUIR');
});
test('Trocar só o atendente não muda o crédito',()=>{
  for (const atendente of ['ana','bruno','bia',null]){
    const pedido={...registro,atendente};
    assert.deepEqual(preparar(42,pedido,contexto),{rota:'PROSSEGUIR',proposta});
  }
});
test('Trocar só o comprador muda o destinatário',()=>{
  assert.equal(preparar(42,{...registro,compradores:['bia']},contexto).proposta.destinatario,'bia');
});
test('A API reduzida não permite ao modelo escolher a pessoa',()=>{
  assert.equal(preparar({pedido:42,destinatario:'bruno'},registro,contexto).rota,'FORMATO');
});
test('O valor deve coincidir com o valor integral do pedido',()=>{
  assert.equal(decidir({...proposta,centavos:9999},registro,contexto),'VALOR');
});
test('Valores inválidos falham na validação de entrada',()=>{
  for(const centavos of [-1,0,1.2,'10000',2**54,NaN])
    assert.equal(decidir({...proposta,centavos},registro,contexto),'FORMATO');
});
test('Sem permissão, o serviço não informa o estado do pedido',()=>{
  for(const ctx of [null,{pedido:42,podeReembolsar:false},{...contexto,pedido:43}]){
    assert.equal(decidir(proposta,registro,ctx),'NEGAR');
    assert.equal(preparar(42,{...registro,creditado:true},ctx).rota,'NEGAR');
  }
});
for(const [nome,ajuste] of Object.entries({
  'dois compradores':{compradores:['ana','bia']},'pedido de outro chamado':{id:43},
  'fonte desatualizada':{atual:false},'comprador ausente':{compradores:[]},
  'estado desconhecido':{creditado:null},'sem elegibilidade confirmada':{elegivel:false}
})){
  test(nome,()=>{
    const pedido = {...registro,...ajuste};
    assert.equal(decidir(proposta,pedido,contexto),'REVISAR');
    assert.deepEqual(preparar(42,pedido,contexto),{rota:'REVISAR'});
  });
}
test('Na repetição, não há nova proposta de crédito',()=>{
  assert.deepEqual(preparar(42,{...registro,creditado:true},contexto),{rota:'REPETIDO'});
});

test('O retorno ao agente comunica a rota sem expor a venda nem prometer um crédito pendente',()=>{
  const {proximoPasso} = require('../js/decisao.js');
  ['REPETIDO','REVISAR','PROSSEGUIR','NEGAR'].forEach((rota,i)=>{
    const {resultado,acao,mensagem} = proximoPasso(i);
    assert.deepEqual(resultado,{rota});
    assert.ok(acao && mensagem);
    assert.doesNotMatch(mensagem,/\b(ana|bruno|10000)\b/i);
    if(rota === 'PROSSEGUIR') assert.match(mensagem,/Falta a confirmação/);
    if(rota === 'NEGAR') assert.doesNotMatch(mensagem,/42|carteira/);
  });
});

test('No teste do pedido 42, o crédito acompanha a compradora mesmo ao voltar um avanço',()=>{
  const {testarVinculo} = require('../js/decisao.js');
  const inicial = {atendente:'bruno',comprador:'ana',destino:'ana'};
  const turno = {...inicial,atendente:'bia'};
  const outraVenda = {atendente:'bia',comprador:'clara',destino:'clara'};
  assert.deepEqual([0,1,2,3,2,1,0].map(testarVinculo),
    [inicial,turno,outraVenda,outraVenda,outraVenda,turno,inicial]);
});
