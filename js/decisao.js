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
  const modelo = Object.freeze({formato, decidir, preparar, registro, contexto, cenarios});
  if (typeof module !== 'undefined' && module.exports) module.exports = modelo;
  else root.Caso = modelo;
})(typeof window !== 'undefined' ? window : globalThis);
