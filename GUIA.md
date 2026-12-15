# O primeiro teste para uma ferramenta de IA

[Ver os slides](https://glaucia86.github.io/alem-do-prompt/) · [Consultar o mapa dos slides](https://glaucia86.github.io/alem-do-prompt/?mapa=1) · [Executar o teste do pedido 42](https://glaucia86.github.io/alem-do-prompt/#/revisao)

Escolha uma ferramenta que altere um registro. Antes de escrever o teste, complete esta frase com o time.

> Para executar ___, o serviço precisa confirmar a relação entre ___ e ___ na fonte ___, no instante ___.

O caso do pedido 42 é um bom ponto de partida. Um agente propõe um crédito para Bruno, que registrou a devolução. A loja fictícia devolve o valor a quem fez a compra. Na venda do 42, essa pessoa é Ana.

## 1. Encolha o contrato

```js
// Quais destes valores o servidor já consegue obter com mais confiança?
reembolsar({ pedido: 42, destinatario: "bruno", centavos: 10000 })

// O serviço associa o ID à sessão e resolve o comprador e o valor.
solicitarReembolso({ pedido: 42 })
```

Se a sessão já determina um único pedido, até o identificador pode ficar no servidor. Quando a operação admite crédito parcial, a equipe deve modelar o item, o valor elegível, as devoluções anteriores e a identidade de cada operação.

## 2. Escreva um teste que expõe o erro

| Mude só um fato | O que esperar | O que uma falha revela |
| --- | --- | --- |
| Uma colega assume o atendimento | A destinatária continua Ana | O atendente virou comprador na integração |
| O registro da venda passa a identificar Clara | O serviço prepara o crédito para Clara | O destino anterior foi reutilizado |
| O agente pede o 43 com uma sessão restrita ao 42 | Acesso negado, sem dados da carteira | O serviço confiou no ID proposto |
| O serviço responde que a proposta está elegível | A resposta ao cliente aguarda confirmação | O agente confundiu autorização com execução |
| Uma segunda chamada tenta o mesmo crédito integral | Um único lançamento confirmado | Faltou proteção no ponto de escrita |

Use uma regra de domínio repetível, com fontes, política e instante identificados. Uma busca pode ser determinística e ainda assim trazer o documento errado. A tarefa da equipe é verificar se a evidência recuperada responde à pergunta de negócio.

## 3. Mapeie a palavra que atravessa sistemas

No caso fictício da entrega E12, “cliente” tem três leituras locais. O contrato acrescenta a relação que determina quem pode ser beneficiário.

| Fonte | Entidade | Relação a preservar |
| --- | --- | --- |
| CRM | Grupo Ipê, G1 | G1 inclui a Filial Sul, F2 |
| ERP | Filial Sul, F2 | A fatura da entrega E12 foi emitida para F2 |
| Suporte | Luísa, U7 | U7 representa F2 no atendimento |
| Contratos | Contrato C9 | C9 cobre F2 e rege a entrega E12 |
| Assinaturas | Aditivo A3 | A3 afasta a multa de E12 se estiver assinado, vigente e aplicável |

**Pergunta de competência** é uma pergunta que o modelo precisa permitir responder. “Qual filial o contrato da entrega E12 cobre?” é específica o suficiente para se tornar uma consulta e um teste.

| Conceito | Aplicação ao caso |
| --- | --- |
| Glossário | Define “filial” para as equipes envolvidas. |
| Taxonomia | Classifica filial como um tipo de unidade organizacional. |
| Ontologia | Explicita conceitos, relações e axiomas. No modelo do exercício, se um contrato cobre uma filial, ela é beneficiária daquele contrato. |
| Grafo de conhecimento | Registra relações entre entidades identificáveis, como C9 cobre F2. Pode representar a própria ontologia. |
| Semântica | Dá significado às afirmações e delimita o que se pode inferir. |
| Ontologia de contexto | Descreve circunstâncias relevantes, como vigência, atividade e escopo de atuação. Também pode ter semântica formal. |
| Contexto de execução | Reúne os fatos daquele caso e instante, incluindo permissão da sessão e estado da assinatura. |
| Controle de execução | Aplica as condições do processo. Uma assinatura desconhecida pede revisão. Uma dispensa válida impede autorizar aquela multa. |

Em DDD, um contexto delimitado define a fronteira de um modelo e de seu vocabulário. Para uma LLM, o contexto de entrada é a informação fornecida àquela chamada. Um serviço pode consultar o registro completo e devolver ao modelo apenas o resultado permitido.

### Como o agente usa esse modelo?

O contrato de uma ferramenta traduz uma pergunta de negócio em uma consulta que o serviço sabe executar. Por exemplo, `consultarCobertura("E12")` recebe a entrega. O serviço confere o acesso, identifica a versão do contrato e obtém a filial coberta. A ferramenta de decisão `avaliarCompensacao("E12")` também precisa saber se há uma dispensa válida. O serviço resolve esses dados com a sessão autenticada. Uma referência à filial no texto do contrato, por si só, não permite inferir o papel de beneficiária.

No [diagrama de estados](https://glaucia86.github.io/alem-do-prompt/#/estados), mantenha o contrato, a filial e o atraso. Mude apenas o que a fonte confirma sobre a assinatura. Com a assinatura incerta, o agente deve pedir revisão. Com a dispensa assinada e válida, deve explicar a dispensa. Com ausência de dispensa confirmada e todos os requisitos de aprovação atendidos, a operação pode prosseguir. Mesmo assim, a confirmação do lançamento cabe à carteira.

**Quando vale formalizar?** Para uma ferramenta que já encontra o comprador diretamente na venda, comece pela consulta e pelos testes. Se várias ferramentas precisarem combinar registros de diferentes equipes e inferir o mesmo papel, experimente uma ontologia pequena. Compare os erros e o esforço de manter esse modelo com os da implementação anterior.

### Teste do contrato C9

A cláusula hipotética só prevê multa **acima de dez dias** de atraso. Se E12 atrasou doze dias e o aditivo vigente a dispensa, qual conclusão resiste à verificação? Houve atraso, e a multa foi dispensada. Há ainda uma cotação de frete emergencial de R$ 800. Para afirmar o valor da despesa realizada, procure o lançamento correspondente, o vínculo com E12 e o período contábil. Um valor desconhecido continua desconhecido.

A pergunta sobre o impacto dos atrasos no orçamento vem do site da [Qwantyco](https://qwantyco.com/). A empresa descreve a Olív-IA como IA corporativa com instância dedicada e acesso às fontes autorizadas para cada usuário. **Token Free** indica ausência de tarifa por token ou requisição. O contrato define a capacidade e as condições de expansão.

O exemplo de compensação é fictício. Os diagramas, a política e o código ilustram decisões de engenharia e são independentes da implementação da Olív-IA.

## 4. Confira o que pode alterar o estado

1. **Antes da ferramenta**, valide o formato, a ferramenta permitida e a sessão. Verifique acesso antes de ler dados protegidos. Um ID fornecido pela LLM não comprova permissão.
2. **Na decisão**, confira o vínculo, a aplicabilidade da política, a assinatura e a versão das fontes. Verifique o papel do aprovador e os atributos relevantes, como filial e alçada.
3. **Ao gravar**, revalide o estado e imponha idempotência no limite que produz o efeito. Se o provedor é externo, associe uma chave estável à operação e reconcilie uma resposta incerta.
4. **Depois da ferramenta**, exponha só o necessário ao agente. Diferencie elegibilidade, confirmação, bloqueio e revisão. Um filtro de saída não desfaz um lançamento.
5. **Na investigação**, reconstrua uma decisão com ID da operação, fonte e versão dos fatos, política, aprovador, decisão e ID do lançamento, quando houver. Evite copiar o histórico completo do chat.

### Execute os exemplos

Na raiz do repositório, com Node.js 20 ou superior, use `npm test`. Para rodar somente o cenário corporativo, use `node --test tests/compensacao.test.js`.

- [Decisão da compensação](exemplos/compensacao.js) e [testes do contrato](tests/compensacao.test.js) cobrem limites de prazo, papel, alçada, versão e repetição. É uma função de decisão sem escrita.
- [Reembolso e respostas ao agente](js/decisao.js) e [testes do pedido](tests/decisao.test.js) exercitam cenários fixos sem chamar uma LLM ou um meio de pagamento.
- [Exemplo semântico em Python](exemplos/verificar.py) demonstra inferência, consulta, cardinalidade e duas tentativas sucessivas de crédito em SQLite. Veja a [instalação](README.md#executar-o-exemplo-semântico).

**Faça a mesma verificação no deploy.** Marina aprovou A e o candidato é B. Na política do exercício, a aprovação deve identificar a versão publicada. Teste um SHA diferente e a ausência de uma aprovação válida. Se a entrega ocorre por imagem, preserve o vínculo entre commit, build e digest do artefato.

## Leituras por decisão de engenharia

- [Frank Coyle, Why Agentic Systems Need Ontologies](https://ai.engineer/talks/Sir59K8ZDPU-ontologies-for-agentic-systems) e [Ontologies as Guardrails for Agents](https://ai.engineer/talks/438fSpJ-FjE-ontologies-as-guardrails-agents) inspiraram o caso do reembolso.
- [Syed Humair, guia do experimento com onze modelos](https://github.com/syedair/youtube-content/tree/main/nvidia-auto-ontology#the-model-comparison) e [comparação no vídeo, 21:04](https://www.youtube.com/watch?v=Zksf5xKOo-s&t=1264s). A conclusão é qualitativa e específica à tarefa avaliada.
- [Gruber, definição de ontologia](https://tomgruber.org/writing/definition-of-ontology/), [Noy e McGuinness, Ontology Development 101](https://protege.stanford.edu/publications/ontology_development/ontology101.pdf) e [Hogan et al., Knowledge Graphs](https://kgbook.org/) dão base para modelagem e perguntas de competência.
- [Wang et al., CONON](https://doi.org/10.1109/PERCOMW.2004.1276898), [W3C, OWL 2 Primer](https://www.w3.org/TR/owl2-primer/), [Fowler, Bounded Context](https://martinfowler.com/bliki/BoundedContext.html) e [engenharia de contexto](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) ajudam a distinguir os usos de contexto.
- [RAG](https://arxiv.org/abs/2005.11401), [camada semântica do dbt](https://docs.getdbt.com/docs/use-dbt-semantic-layer/dbt-sl), [ReAct](https://arxiv.org/abs/2210.03629) e [agentes neurossimbólicos](https://www.sciencedirect.com/science/article/pii/S1574013726000110) fundamentam as escolhas de arquitetura.
- [Workflows e agentes](https://www.anthropic.com/research/building-effective-agents), [hooks](https://code.claude.com/docs/en/hooks), [contratos de ferramentas](https://developers.openai.com/api/docs/guides/function-calling) e [ferramentas MCP](https://modelcontextprotocol.io/specification/2025-11-25/server/tools) tratam do ciclo de execução.
- [Ontop e grafos virtuais](https://ontop-vkg.org/guide/), [schema.org/Order](https://schema.org/Order) e [W3C PROV-O](https://www.w3.org/TR/prov-o/) orientam mapeamentos e proveniência.
- [NIST, RBAC](https://csrc.nist.gov/glossary/term/role_based_access_control), [NIST, ABAC](https://csrc.nist.gov/pubs/sp/800/162/upd2/final) e [AWS, APIs idempotentes](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) tratam das garantias de execução.
