// Hipóteses do caso fictício E12. Só o ID vem da ferramenta.
// O serviço já autenticou a sessão e resolveu os registros das fontes autorizadas.
// Esta função ilustra uma decisão de domínio. Ela não efetua o lançamento.
function avaliarCompensacao(entregaId, fatos, sessao) {
  const {entrega, contrato, dispensa, operacao} = fatos;
  if (!sessao?.entregas?.includes(entregaId)) return 'NEGAR';
  if (entrega?.id !== entregaId || !contrato?.id || contrato.id !== entrega.contrato ||
      !contrato.filial || contrato.filial !== entrega.filialFaturada) return 'REVISAR';
  if (sessao.papel !== 'aprovador' || !sessao.filiais?.includes(contrato.filial) ||
      !Number.isSafeInteger(sessao.alcada) || !Number.isSafeInteger(operacao?.centavos) ||
      operacao.centavos <= 0 || operacao.centavos > sessao.alcada) return 'NEGAR';

  if (!operacao.id || operacao.entrega !== entregaId) return 'REVISAR';
  if (operacao.lancamentoId) return 'REPETIDO';
  if (operacao.lancamentoId !== null || !Number.isSafeInteger(entrega.diasDeAtraso)) return 'REVISAR';
  if (entrega.diasDeAtraso <= 10) return 'FORA_DO_PRAZO_DE_MULTA';

  // O cadastro deve distinguir ausência confirmada de indisponibilidade.
  if (!dispensa?.versao || dispensa.contrato !== contrato.id ||
      dispensa.entrega !== entregaId) return 'REVISAR';
  if (dispensa.status === 'ASSINADA_VIGENTE') return 'DISPENSADA';
  if (dispensa.status !== 'AUSENCIA_CONFIRMADA') return 'REVISAR';
  if (operacao.versaoAprovada !== dispensa.versao) return 'REVISAR';
  return 'AUTORIZADA';
}

module.exports = {avaliarCompensacao};
