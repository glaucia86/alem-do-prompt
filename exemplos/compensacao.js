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

// No palco, a mesma solicitação recebe uma fotografia diferente dos fatos a cada avanço.
// Nas três primeiras, só a confirmação da dispensa varia. A última simula a repetição.
function dadosDaEntrega(etapa) {
  const status=['INCERTA','ASSINADA_VIGENTE','AUSENCIA_CONFIRMADA','AUSENCIA_CONFIRMADA'][etapa];
  const sessao={papel:'aprovador',filiais:['F2'],entregas:['E12'],alcada:100000};
  const fatos={
    entrega:{id:'E12',contrato:'C9',filialFaturada:'F2',diasDeAtraso:12},
    contrato:{id:'C9',filial:'F2'},
    dispensa:{contrato:'C9',entrega:'E12',versao:4,status},
    operacao:{id:'op-12',entrega:'E12',centavos:10000,versaoAprovada:4,lancamentoId:etapa===3?'L12':null}
  };
  return {fatos, sessao};
}

function testarEntrega(etapa) {
  const {fatos,sessao}=dadosDaEntrega(etapa);
  return avaliarCompensacao('E12',fatos,sessao);
}

// Cada teste parte da mesma entrega com aprovação válida e sem dispensa.
function compararEntrega(teste) {
  if(!Number.isInteger(teste) || teste<0 || teste>4) throw new RangeError('Teste de entrega inexistente');
  const {fatos,sessao}=dadosDaEntrega(2);
  fatos.usuario=teste===1?'U8':'U7';
  if(teste===2)fatos.dispensa.status='ASSINADA_VIGENTE';
  if(teste===3)sessao.filiais=['F3'];
  if(teste===4)fatos.operacao.lancamentoId='L12';
  return avaliarCompensacao('E12',fatos,sessao);
}

if (typeof module!=='undefined' && module.exports) module.exports={avaliarCompensacao,testarEntrega,compararEntrega};
else window.Compensacao=Object.freeze({testarEntrega,compararEntrega});
