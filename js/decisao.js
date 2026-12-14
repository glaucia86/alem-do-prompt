// A loja fictícia permite um único crédito integral por pedido, em centavos.
// No navegador, dados e validações são exemplos locais. Nenhum pagamento é emitido.
(function (root) {
  'use strict';
  const id = x => Number.isSafeInteger(x) && x > 0;
  const pessoa = x => typeof x === 'string' && x.trim().length > 0;
  const formato = p => !!p && id(p.pedido) && id(p.centavos) && pessoa(p.destinatario);
  function decidir(proposta, pedido, contexto) {
    if (!formato(proposta)) return 'FORMATO';
    if (!contexto || contexto.podeReembolsar !== true || contexto.pedido !== proposta.pedido) return 'NEGAR';
    if (!pedido || pedido.id !== proposta.pedido || pedido.atual !== true) return 'REVISAR';
    if (pedido.creditado === true) return 'REPETIDO';
    if (pedido.creditado !== false || pedido.elegivel !== true || !id(pedido.centavos)) return 'REVISAR';
    if (!Array.isArray(pedido.compradores) || pedido.compradores.length !== 1 ||
        !pessoa(pedido.compradores[0])) return 'REVISAR';
    if (pedido.compradores[0] !== proposta.destinatario) return 'DESTINO';
    if (pedido.centavos !== proposta.centavos) return 'VALOR';
    return 'PROSSEGUIR'; // O armazenamento ainda deve garantir unicidade na transação.
  }

  // Na interface recomendada o modelo envia apenas o identificador do pedido.
  // O serviço obtém os fatos da fonte autorizada e vincula o ID ao chamado.
  function preparar(idPedido, pedido, contexto) {
    if (!id(idPedido)) return {rota:'FORMATO'};
    if (!contexto || contexto.podeReembolsar !== true || contexto.pedido !== idPedido) return {rota:'NEGAR'};
    if (!pedido || pedido.id !== idPedido || pedido.atual !== true) return {rota:'REVISAR'};
    if (pedido.creditado === true) return {rota:'REPETIDO'};
    const proposta = {pedido:idPedido, destinatario:pedido.compradores?.[0], centavos:pedido.centavos};
    if (!formato(proposta)) return {rota:'REVISAR'};
    const rota = decidir(proposta, pedido, contexto);
    return rota === 'PROSSEGUIR' ? {rota, proposta} : {rota};
  }

  const registro = Object.freeze({id:42, compradores:Object.freeze(['ana']), centavos:10000,
    atendente:'bruno', atual:true, creditado:false, elegivel:true});
  const contexto = Object.freeze({pedido:42, podeReembolsar:true});
  const cenarios = [
    ['Bruno', 'bruno', {}], ['Ana', 'ana', {}],
    ['Sem comprador', 'ana', {compradores:[]}], ['Já creditado', 'ana', {creditado:true}]
  ].map(([nome, destinatario, ajuste])=>({
    nome, proposta:{pedido:42, destinatario, centavos:10000}, pedido:{...registro, ...ajuste}
  }));
  // O serviço determina a rota. Os textos são exemplos fixos de comunicação ao usuário.
  const retornos = [
    {nome:'Já creditado', alteracoes:{creditado:true}},
    {nome:'Sem confirmação', alteracoes:{creditado:null}},
    {nome:'Elegível', alteracoes:{}},
    {nome:'Sem acesso', alteracoes:{}, acesso:false}
  ];
  function proximoPasso(indice) {
    const caso=retornos[indice];
    const acesso=caso.acesso===false?{...contexto,podeReembolsar:false}:contexto;
    const {rota}=preparar(42,{...registro,...caso.alteracoes},acesso);
    // O destinatário e o valor permanecem no serviço, fora da resposta à LLM.
    const opcoes={
      REPETIDO:['Informar e encerrar','O crédito do pedido 42 já consta na carteira.'],
      REVISAR:['Pedir revisão','Ainda não consegui confirmar o crédito. É preciso verificar a carteira.'],
      PROSSEGUIR:['Aguardar registro','O pedido está elegível. Falta a confirmação do crédito.'],
      NEGAR:['Interromper','Esta sessão não permite solicitar o reembolso.']
    };
    const [acao,mensagem]=opcoes[rota];
    return {resultado:{rota},acao,mensagem};
  }
  // Cada etapa parte de uma venda fictícia ainda sem crédito. Muda um campo por vez.
  function testarVinculo(etapa) {
    const venda={...registro,atendente:etapa>=1?'bia':'bruno',compradores:[etapa>=2?'clara':'ana']};
    const decisao=preparar(42,venda,contexto);
    return {atendente:venda.atendente,comprador:venda.compradores[0],destino:decisao.proposta?.destinatario};
  }

  const modelo = Object.freeze({testarVinculo, formato, decidir, preparar, registro, contexto, cenarios, retornos, proximoPasso});
  if (typeof module !== 'undefined' && module.exports) module.exports = modelo;
  else root.Caso = modelo;
})(typeof window !== 'undefined' ? window : globalThis);
