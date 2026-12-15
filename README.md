# Além do Prompt

**Como Ontologias, Contexto e Processos Transformam LLMs em IA Corporativa**

Tech Leads Club, 17 de dezembro de 2026. Glaucia Lemos, Pedro Mello e Alexandre Nascimento, da Qwantyco. São 40 minutos de fala e 5 minutos de margem.

**[Abrir os slides](https://glaucia86.github.io/alem-do-prompt/)** · **[Mapa dos 30 slides](https://glaucia86.github.io/alem-do-prompt/?mapa=1)** · **[Testes e referências](GUIA.md)**

**O que um agente de IA precisa saber antes de agir?** A chamada de reembolso passa na validação de tipos e aponta para quem atendeu o pedido. A venda identifica outra pessoa como compradora. O caso seguinte exige conciliar CRM, Faturamento, Suporte e Contratos para saber a quem cabe uma compensação e se ela ainda é devida.

A [ontologia](https://glaucia86.github.io/alem-do-prompt/#/ontologia) define a relação que importa. O [grafo](https://glaucia86.github.io/alem-do-prompt/#/grafo) liga as entidades concretas. A [ontologia de contexto](https://glaucia86.github.io/alem-do-prompt/#/semantica) explicita quais circunstâncias podem alterar a decisão. No [ciclo do agente](https://glaucia86.github.io/alem-do-prompt/#/loop), o serviço consulta os fatos atuais, aplica a política e devolve o resultado que orienta a próxima ação.

As simulações usam dados fictícios e rodam localmente. As propostas e as falas do agente são exemplos fixos. O código executa as verificações sem chamar uma LLM nem movimentar dinheiro. O cenário corporativo e os diagramas foram criados para ensino.

## Assistir

Baixe a pasta completa e abra `index.html` no Chrome ou no Edge. Todas as dependências visuais estão no projeto, inclusive o Reveal.js 6.0.2 e as fontes em WOFF2. Para a experiência completa de apresentação, rode localmente com Node.js 20 ou superior.

```sh
git clone https://github.com/glaucia86/alem-do-prompt.git
cd alem-do-prompt
npm start
```

Abra [a apresentação local](http://127.0.0.1:4173/). Use as setas para avançar ou voltar, **F** para tela cheia, **M** para escolher um capítulo e **Esc** para ver o conjunto de slides. A apresentação acompanha a preferência de movimento reduzido do navegador. Também é possível imprimir o conjunto pelo navegador em formato paisagem, com margens zero e gráficos de fundo.

### Duração e capítulos

| Tempo | Slides | Quem conduz | Tema |
| --- | --- | --- | --- |
| [00:00–06:00](https://glaucia86.github.io/alem-do-prompt/#/inicio) | 1–5 | Glaucia Lemos | O JSON válido, o papel errado, RAG e o teste de texto para SQL |
| [06:00–14:00](https://glaucia86.github.io/alem-do-prompt/#/cliente) | 6–10 | Glaucia Lemos | Cliente em quatro sistemas, ontologia, grafo, contexto e arquitetura |
| [14:00–26:00](https://glaucia86.github.io/alem-do-prompt/#/abordagem) | 11–19 | Pedro Mello | Loop, interceptação, contrato, estados, idempotência, retorno e testes |
| [26:00–35:00](https://glaucia86.github.io/alem-do-prompt/#/conclusao) | 20–25 | Alexandre Nascimento | Quando formalizar, grafo virtual, MCP, custo de um atraso, deploy e reembolso |
| [35:00–40:00](https://glaucia86.github.io/alem-do-prompt/#/modelo) | 26–30 | Alexandre Nascimento | RAG, Olív-IA, contas a pagar, contato e agradecimento |

As passagens de voz acompanham a seta para a direita. No fim da arquitetura, o círculo do agente abre a parte de Pedro. Depois dos quatro testes da multa, o indicador de página abre a parte do Alexandre. No fechamento, a Olív-IA aparece no exemplo de contas a pagar. O QR code de contato permanece na tela durante o agradecimento. Use **M** para voltar a qualquer trecho. O movimento pode ser reduzido nas preferências de acessibilidade do sistema.

O [mapa da palestra](https://glaucia86.github.io/alem-do-prompt/?mapa=1) reúne as prévias, os horários e os links para cada slide.

### Diagramas e transições

Os diagramas vetoriais em SVG acompanham os avanços da apresentação. Nas sequências com *morph*, o Reveal.js usa `data-auto-animate` e `data-id` para manter a mesma referência visual entre duas telas. Nas três aberturas, a trama ao redor do número foi projetada com Three.js e salva em SVG. O navegador anima o vetor com CSS.

- Nos [slides 7 e 8](https://glaucia86.github.io/alem-do-prompt/#/ontologia), siga a seta tracejada da filial até o contrato. No grafo, avance duas vezes. Luísa representa a Filial Sul, mas é a relação “C9 cobre F2” que identifica a beneficiária.
- A partir da [arquitetura](https://glaucia86.github.io/alem-do-prompt/#/camadas), acompanhe a passagem para o Pedro e o [ciclo do agente](https://glaucia86.github.io/alem-do-prompt/#/loop). A cada avanço, compare a linha de código destacada com a etapa do ciclo.
- No [slide 14](https://glaucia86.github.io/alem-do-prompt/#/api), localize `pedido: 42`. Avance uma vez para o [slide 15](https://glaucia86.github.io/alem-do-prompt/#/contrato). O agente mantém o ID do pedido e o serviço consulta a venda para obter o destinatário e o valor.
- Da [máquina de estados](https://glaucia86.github.io/alem-do-prompt/#/estados) até a [segunda tentativa de crédito](https://glaucia86.github.io/alem-do-prompt/#/repeticao), observe quando a carteira confirma o lançamento. No slide 17, pressione **R** para ver todas as etapas e novamente para reiniciar.
- Do [slide 26](https://glaucia86.github.io/alem-do-prompt/#/modelo) para o [27](https://glaucia86.github.io/alem-do-prompt/#/olivia), a imagem da Olív-IA entra automaticamente. A seta seguinte mostra *Token Free*. A [abertura](js/abertura.js) usa Three.js e respeita a preferência de movimento reduzido.

## Reproduzir a decisão

No [slide 13](https://glaucia86.github.io/alem-do-prompt/#/simulacao), selecione um cenário pelos botões ou pressione **D**. O destaque acompanha o cenário escolhido. Todas as chamadas têm tipos válidos. Observe o que muda na comparação com a venda.

| Cenário | Decisão | Motivo |
| --- | --- | --- |
| Bruno | Bloquear | A proposta aponta para o atendente. |
| Ana | Prosseguir | A pessoa e o valor coincidem com a venda elegível. |
| Sem comprador | Revisar | Falta a relação necessária para identificar o destino. |
| Já creditado | Encerrar | A carteira já recebeu o lançamento. |

No [slide 16](https://glaucia86.github.io/alem-do-prompt/#/estados), avance três vezes com a seta para a direita. A chamada do agente para a entrega E12 fica igual. A função [avaliarCompensacao](exemplos/compensacao.js) executa a política nos quatro cenários.

| O que o serviço conseguiu verificar | Retorno | Próximo passo do agente |
| --- | --- | --- |
| Falta confirmação da assinatura. | `REVISAR` | Solicitar verificação. |
| A dispensa vale para E12. | `DISPENSADA` | Explicar por que não há multa. |
| A ausência de dispensa foi confirmada e o Financeiro aprovou a versão atual. | `AUTORIZADA` | Aguardar a confirmação da carteira antes de afirmar que houve crédito. |
| Uma nova tentativa encontra o lançamento. | `REPETIDO` | Informar o crédito existente e encerrar. |

No [slide 18](https://glaucia86.github.io/alem-do-prompt/#/resposta), use **D** para comparar quatro retornos da mesma ferramenta. O agente pode informar um crédito existente, pedir revisão, aguardar a confirmação do registro ou interromper a ação por falta de acesso.

No [slide 25](https://glaucia86.github.io/alem-do-prompt/#/revisao), peça à plateia que preveja o destino dos R$ 100 antes de cada avanço. Ao trocar Bruno por Bia no atendimento, Ana continua sendo a destinatária. Ao trocar a compradora por Clara em outra venda simulada, o destino passa a ser Clara. A seta para a esquerda refaz cada etapa.

Em [decisao.js](js/decisao.js), `decidir` verifica a proposta completa. Na segunda interface, `preparar` recebe o ID e usa o registro confiável e o contexto de acesso fornecidos pelo serviço. Em produção, o servidor precisa resolver esses dados, revalidar as condições de escrita e impor unicidade na carteira. O código no navegador serve para explorar a política.

### Executar os testes de domínio

Os [testes em Node.js](tests/decisao.test.js) incluem mudanças isoladas de atendente, comprador, escopo de autorização e estado da venda.

```sh
npm test
```

### Executar o exemplo semântico

Em um ambiente virtual Python, rode os comandos abaixo. Essa etapa é opcional para assistir à apresentação.

```sh
python -m pip install rdflib==7.6.0 pyshacl==0.40.2 owlrl==7.6.2
python exemplos/verificar.py
```

O apêndice técnico separa a [ontologia](exemplos/ontologia.ttl) e os [fatos](exemplos/fatos.ttl) para facilitar a leitura. Um grafo pode representar ambos. O [script](exemplos/verificar.py) aplica inferência RDFS, testa a consulta SPARQL e verifica a [restrição SHACL](exemplos/pedido.shacl.ttl) com zero, um ou dois compradores. Por fim, tenta o mesmo crédito duas vezes em SQLite e confere que o saldo creditado totaliza 10.000 centavos. A garantia local vale para uma carteira em que o lançamento na tabela é o próprio crédito.

## Conduzir a apresentação

Pressione **S** durante a apresentação para abrir uma segunda janela com as falas dos 30 slides, orientações de palco, tempos, transições e respostas extras para consulta. O destaque acompanha os avanços e a tecla **D** nas demonstrações. Qualquer visitante pode acessar o [roteiro aprovado](js/falas.js). O painel marca a frase em que você deve avançar. A seção **Apoio para o ensaio** traz explicações extras para consulta. A projeção e o mapa público continuam sem as falas.

**Compartilhe somente a janela dos slides.** Se a segunda janela não abrir, permita pop-ups para o site e pressione **S** novamente. As setas horizontais movem os slides e as etapas dos diagramas. No leitor, as setas verticais rolam a fala e **A−** e **A+** ajustam o tamanho da fonte. O cronômetro muda de cor ao atingir o horário previsto para a troca de slide.

| Tecla | Ação |
| --- | --- |
| 1 | Vinheta de Glaucia Lemos |
| 2 | Vinheta de Pedro Mello |
| 3 | Vinheta de Alexandre Nascimento |
| 0 | Ocultar a vinheta |
| R | Mostrar ou reiniciar o diagrama no slide 17 |
| D | Alternar cenários nos slides 13 e 18 |
| ← e → | Percorrer os diagramas e os testes dos slides 16, 19 e 25 |
| Shift + S | Abrir a janela nativa do Reveal.js quando servido por HTTP |

Em **Configurar**, também é possível associar uma entrada ao slide selecionado e escolher um retrato local. As escolhas ficam na sessão atual. As três aberturas de fase já identificam quem assume a fala. Os slides 24 e 30 mostram os três participantes juntos. Quando falta uma foto, o círculo mostra as iniciais. Selecionar um retrato no leitor também atualiza a abertura da fase e os dois retratos coletivos.

Para gerar a edição pública offline, execute `npm run build:palco`. O resultado fica em `local/Alem-do-Prompt.publico.html`. Para ensaiar com notas próprias, use **Configurar** no painel ou execute `npm run build:palco -- /caminho/externo/notas.json`. O arquivo `local/Alem-do-Prompt.palco.html` contém as notas e deve ficar fora da publicação.

## Leituras e créditos

O [guia de estudos e testes](GUIA.md) reúne as fontes por tema, incluindo o experimento de Syed Humair e as referências para MCP, autorização e grafos virtuais.

O caso adapta uma discussão de Frank Coyle sobre um agente que confunde o comprador com quem prestou atendimento. Os nomes, os pedidos, a política de carteira e a implementação são específicos desta palestra. Os tempos indicam trechos aproximados.

- Frank Coyle, UC Berkeley, [Why Agentic Systems Need Ontologies](https://ai.engineer/talks/Sir59K8ZDPU-ontologies-for-agentic-systems). [Modelo de domínio, 05:23](https://youtu.be/Sir59K8ZDPU?t=323) e [tipos e restrições, 17:43](https://youtu.be/Sir59K8ZDPU?t=1063).
- Frank Coyle, UC Berkeley, [Ontologies as Guardrails for Agents](https://ai.engineer/talks/438fSpJ-FjE-ontologies-as-guardrails-agents). [Inferência, 21:06](https://youtu.be/438fSpJ-FjE?t=1266) e [grafo e validação, 24:05](https://youtu.be/438fSpJ-FjE?t=1445).
- [Hogan et al., Knowledge Graphs](https://kgbook.org/), [Lewis et al. sobre RAG](https://arxiv.org/abs/2005.11401) e [Martin Fowler sobre contextos delimitados](https://martinfowler.com/bliki/BoundedContext.html).
- [Wang et al., Ontology Based Context Modeling and Reasoning Using OWL](https://doi.org/10.1109/PERCOMW.2004.1276898) e [W3C, OWL 2](https://www.w3.org/TR/owl-overview/).
- W3C sobre [RDF 1.1](https://www.w3.org/TR/rdf11-concepts/), [RDF Schema](https://www.w3.org/TR/rdf-schema/), [SPARQL 1.1](https://www.w3.org/TR/sparql11-query/) e [SHACL](https://www.w3.org/TR/shacl/).
- [SQLite UPSERT](https://www.sqlite.org/lang_upsert.html) e [AWS Builders’ Library](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) sobre operações idempotentes.
- [Qwantyco](https://www.qwantyco.com/) fornece a apresentação pública da Olív-IA e a marca. A página [IA corporativa personalizada](https://qwantyco.com/ia-corporativa-personalizada/) descreve o exemplo de contas a pagar e o processo de implantação. As imagens dos slides 27 e 29 vêm do site oficial. O QR code abre o [formulário de contato](https://qwantyco.com/contato/). O fone vermelho e prata é uma ilustração gerada para o exemplo fictício do pedido 42. Os retratos vêm dos perfis de [Glaucia Lemos](https://www.linkedin.com/in/glaucialemos/) e [Alexandre Nascimento](https://www.linkedin.com/in/nascimento-alexandre/).
- [Reveal.js](https://github.com/hakimel/reveal.js/releases/tag/6.0.2) sob [licença MIT](vendor/reveal/LICENSE). Fontes [Space Grotesk](assets/fonts/SpaceGrotesk-OFL.txt), [IBM Plex Sans](assets/fonts/IBMPlexSans-OFL.txt) e [JetBrains Mono](assets/fonts/JetBrainsMono-OFL.txt) sob a SIL Open Font License. As marcas e os retratos pertencem a seus respectivos titulares.

## Conferência visual

Instale Python 3.10 ou superior, além do Node.js, para rodar a conferência no Chromium.

```sh
python -m pip install playwright
python -m playwright install chromium
npm run qa
```

O comando percorre todos os slides, fragmentos e escolhas das duas demonstrações em 1280 × 720 e 1920 × 1080. Verifica as margens de 10%, os limites de texto, os cruzamentos entre traços e rótulos, o contraste e a largura do código. A contagem considera o título e o corpo, inclusive o código. Ignora a paginação e as notas. Para guardar uma captura por etapa e o relatório, use `npm run qa -- --screenshots local/quadros --out local/qa.json`.

Confira os movimentos também com as setas, com a redução de movimento desativada. No slide 12, o arco deve percorrer as quatro posições junto com o foco em `data-line-numbers`. O controlador lê os intervalos no avanço do Reveal e mantém uma única cópia do código no DOM. Nos slides 14 e 15, siga o campo `pedido: 42` nos dois sentidos. A impressão e o mapa mostram o último estágio de cada diagrama.
