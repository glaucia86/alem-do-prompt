# Além do Prompt

**Como Ontologias, Contexto e Processos Transformam LLMs em IA Corporativa**

Tech Leads Club, 17 de dezembro de 2026. Sessão de 60 minutos, com 45 minutos de palestra e 15 para perguntas. Com Glaucia Lemos, Pedro Mello e Alexandre Nascimento, da Qwantyco.

**[Abrir a palestra no GitHub Pages](https://glaucia86.github.io/alem-do-prompt/)** · [Ontologia e grafo lado a lado](https://glaucia86.github.io/alem-do-prompt/#/comparacao) · [Testar o reembolso](https://glaucia86.github.io/alem-do-prompt/#/simulacao)

Ana comprou um fone de R$ 100. Bruno abriu o chamado de reembolso. A IA sugere creditar Bruno. O pedido existe, o valor está certo e Bruno também é cliente. **Que teste detecta o erro antes de o dinheiro sair?**

A política desta loja fictícia prevê um único crédito integral na carteira de quem fez o pedido. Os slides acompanham a mesma decisão em quatro níveis.

| Pergunta | Como o exemplo responde |
| --- | --- |
| O que significa fazer um pedido? | A [ontologia em RDFS](exemplos/ontologia.ttl) permite inferir que alguém que fez um pedido é comprador. |
| Que relações o grafo registra? | Nos [fatos em RDF](exemplos/fatos.ttl), Ana fez o pedido 42 e Bruno o atendeu. Ele comprou no pedido 43. |
| Quem comprou neste caso? | O contexto do chamado autorizado fixa o pedido 42. A [consulta SPARQL](exemplos/comprador.rq) retorna Ana. |
| Quando o crédito pode seguir? | O [serviço didático](js/decisao.js) verifica acesso, consistência dos dados, elegibilidade, destinatário, valor e crédito anterior. |

O grafo pode reunir os fatos e os próprios axiomas da ontologia. Os arquivos separam essas duas funções para facilitar a leitura. A simulação local não chama uma LLM nem movimenta dinheiro. A arquitetura e os dados foram criados para estudo.

## Assistir

Baixe a pasta completa e abra `index.html` no Chrome ou no Edge. Todas as dependências visuais estão no projeto, inclusive Reveal.js 6.0.2 e as fontes. Para a experiência completa de apresentação, rode localmente com Node.js 20 ou superior.

```sh
git clone https://github.com/glaucia86/alem-do-prompt.git
cd alem-do-prompt
npm start
```

Abra [a apresentação local](http://127.0.0.1:4173/). Use as setas para avançar ou voltar, **F** para tela cheia, **M** para escolher um capítulo e **Esc** para ver o conjunto de slides. O número no rodapé também abre o índice. A apresentação acompanha a preferência de movimento reduzido do navegador. Também é possível imprimir o conjunto pelo navegador em formato paisagem, com margens zero e gráficos de fundo.

### Duração e capítulos

| Minuto | Slides | Conteúdo |
| --- | --- | --- |
| [00:00](https://glaucia86.github.io/alem-do-prompt/#/inicio) | 1–5 | Uma chamada válida para a pessoa errada e os limites da busca |
| [08:00](https://glaucia86.github.io/alem-do-prompt/#/ontologia) | 6–10 | Ontologia, grafo de conhecimento, RDF e inferência RDFS |
| [18:30](https://glaucia86.github.io/alem-do-prompt/#/escopo) | 11–14 | Contexto, SPARQL, SHACL e a regra que detecta o erro |
| [29:00](https://glaucia86.github.io/alem-do-prompt/#/processo) | 15–19 | Processo, simulação, API, idempotência e testes |
| [40:30](https://glaucia86.github.io/alem-do-prompt/#/escolha) | 20–22 | Decisões de arquitetura e referências de Frank Coyle |
| [45:00](https://glaucia86.github.io/alem-do-prompt/#/perguntas) | 23 | Perguntas até 60:00 |

## Reproduzir a decisão

No [slide 16](https://glaucia86.github.io/alem-do-prompt/#/simulacao), clique nos cenários ou pressione **D**. Todas as chamadas têm tipos válidos. Observe o que muda na comparação com a venda.

| Cenário | Decisão | Motivo |
| --- | --- | --- |
| Bruno | Bloquear | A proposta aponta para o atendente. |
| Ana | Prosseguir | A pessoa e o valor coincidem com a venda elegível. |
| Sem comprador | Revisar | Falta a relação necessária para identificar o destino. |
| Já creditado | Encerrar | A carteira já recebeu o lançamento. |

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

O [script](exemplos/verificar.py) aplica inferência RDFS, testa a consulta SPARQL e verifica a [restrição SHACL](exemplos/pedido.shacl.ttl) com zero, um ou dois compradores. Por fim, tenta o mesmo crédito duas vezes em SQLite e confere que o saldo creditado totaliza 10.000 centavos. A garantia local vale para uma carteira em que o lançamento na tabela é o próprio crédito.

## Conduzir a apresentação

**S** abre uma janela separada com o tempo, o próximo título, o controle das vinhetas e um leitor de roteiro. Compartilhe somente a janela dos slides. A edição pública não inclui as falas dos apresentadores. Com um roteiro local compatível, abra **Configurar** e carregue o JSON na janela de leitura. O intervalo no topo mostra quando aquele slide começa e termina no roteiro de uma hora. Se você ultrapassar o horário previsto, o cronômetro muda de cor. Ajuste a fonte com **A−** ou **A+**. Use as setas verticais no leitor para rolar a explicação sem trocar de slide.

| Tecla | Ação |
| --- | --- |
| 1 | Vinheta de Glaucia Lemos |
| 2 | Vinheta de Pedro Mello |
| 3 | Vinheta de Alexandre Nascimento |
| 0 | Ocultar a vinheta |
| D | Alternar cenários no slide 16 |
| Shift + S | Abrir a janela nativa do Reveal.js quando servido por HTTP |

Em **Configurar**, também é possível associar uma entrada ao slide selecionado e escolher um retrato local. As escolhas ficam na sessão atual. Não há uma divisão fixa entre apresentadores. A imagem circular mostra as iniciais quando não há retrato.

Para criar uma cópia HTML autônoma a partir do projeto, use `npm run build:palco`. Para incluir um roteiro previamente salvo pelo leitor, rode `npm run build:palco -- local/roteiro.json`. O resultado fica em `local/Alem-do-Prompt.palco.html`. Mantenha a cópia com falas fora da distribuição pública, pois qualquer pessoa que receber o arquivo pode acessar o conteúdo dele.

## Leituras e créditos

O caso adapta uma discussão de Frank Coyle sobre um agente que confunde o comprador com quem prestou atendimento. Os nomes, os pedidos, a política de carteira e a implementação são específicos desta palestra. Os tempos indicam trechos aproximados.

- Frank Coyle, UC Berkeley, [Why Agentic Systems Need Ontologies](https://ai.engineer/talks/Sir59K8ZDPU-ontologies-for-agentic-systems). [Modelo de domínio, 05:23](https://youtu.be/Sir59K8ZDPU?t=323) e [tipos e restrições, 17:43](https://youtu.be/Sir59K8ZDPU?t=1063).
- Frank Coyle, UC Berkeley, [Ontologies as Guardrails for Agents](https://ai.engineer/talks/438fSpJ-FjE-ontologies-as-guardrails-agents). [Inferência, 21:06](https://youtu.be/438fSpJ-FjE?t=1266) e [grafo e validação, 24:05](https://youtu.be/438fSpJ-FjE?t=1445).
- [Hogan et al., Knowledge Graphs](https://kgbook.org/), [Lewis et al. sobre RAG](https://arxiv.org/abs/2005.11401) e [Martin Fowler sobre contextos delimitados](https://martinfowler.com/bliki/BoundedContext.html).
- W3C sobre [RDF 1.1](https://www.w3.org/TR/rdf11-concepts/), [RDF Schema](https://www.w3.org/TR/rdf-schema/), [SPARQL 1.1](https://www.w3.org/TR/sparql11-query/) e [SHACL](https://www.w3.org/TR/shacl/).
- [SQLite UPSERT](https://www.sqlite.org/lang_upsert.html) e [AWS Builders’ Library](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) sobre operações idempotentes.
- [Qwantyco](https://www.qwantyco.com/) fornece a apresentação pública da Olív-IA e a marca. Os retratos vêm dos perfis de [Glaucia Lemos](https://www.linkedin.com/in/glaucialemos/) e [Alexandre Nascimento](https://www.linkedin.com/in/nascimento-alexandre/). A imagem do fone é uma ilustração gerada para o caso fictício.
- [Reveal.js](https://github.com/hakimel/reveal.js/releases/tag/6.0.2) sob [licença MIT](vendor/reveal/LICENSE). Fontes [Space Grotesk](assets/fonts/SpaceGrotesk-OFL.txt) e [DM Mono](assets/fonts/DMMono-OFL.txt) sob a SIL Open Font License. As marcas e os retratos pertencem a seus respectivos titulares.
