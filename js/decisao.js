// Simulação didática. Toda quantia monetária está em centavos.
(function (root) {
  'use strict';
  const base = Object.freeze({
    fisico: 100, reservado: 40, demanda: 80, preco: 12000,
    limite: 200000, idadeMin: 1, validadeMin: 5, escopo: true,
    entregaATempo: true, deposito: 'D1', item: 'R7'
  });
  const qty = n => Number.isSafeInteger(n) && n >= 0;
  function decidir(ajustes = {}) {
    const c = {...base, ...ajustes};
    if (c.escopo !== true || c.deposito !== 'D1' || c.item !== 'R7')
      return {rota: 'NEGAR'};
    if (![c.fisico, c.reservado, c.demanda, c.idadeMin, c.validadeMin].every(qty) ||
        c.reservado > c.fisico || c.idadeMin > c.validadeMin)
      return {rota: 'REVALIDAR'};
    const livre = c.fisico - c.reservado;
    const falta = Math.max(0, c.demanda - livre);
    if (!falta) return {livre, falta, custo: 0, rota: 'SEM_COMPRA'};
    if (!qty(c.preco) || c.preco === 0 || !qty(c.limite) || !Number.isSafeInteger(falta*c.preco) || c.entregaATempo !== true)
      return {livre, falta, rota:'REVER_OFERTA'};
    const custo = falta * c.preco;
    const rota = custo <= c.limite ? 'COORDENACAO' : 'GERENCIA';
    return {livre, falta, custo, rota};
  }
  const modelo = Object.freeze({base, decidir});
  if (typeof module !== 'undefined' && module.exports) module.exports = modelo;
  else root.Caso = modelo;
})(typeof window !== 'undefined' ? window : globalThis);
