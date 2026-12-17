<h1 align="center">
  <a href="https://glaucia86.github.io/alem-do-prompt/">
    <picture>
      <source media="(max-width: 600px)" srcset="assets/readme/capa-compacta.png">
      <img src="assets/readme/capa.png" width="100%" alt="Além do Prompt — Como ontologias, contexto e processos transformam LLMs em IA corporativa. Abrir a apresentação.">
    </picture>
  </a>
</h1>

<p align="center">
  <strong><a href="https://glaucia86.github.io/alem-do-prompt/">Abrir a apresentação</a></strong>
  &nbsp; · &nbsp; <a href="https://glaucia86.github.io/alem-do-prompt/?mapa=1">Mapa dos 31 slides</a>
  &nbsp; · &nbsp; <a href="#como-apresentar">Como apresentar</a>
  &nbsp; · &nbsp; <a href="GUIA.md">Guia de estudos</a>
</p>

## Quem recebe os R$ 100?

A loja recebeu o fone do pedido 42 de volta. O agente leu “Bruno registrou a devolução” no chamado e propôs creditar R$ 100 na carteira dele. O pedido existe, o valor confere e a chamada passa na validação de tipos.

**A Ana deve receber os R$ 100.** Foi ela quem comprou o fone. Bruno atendeu o chamado. Com RAG, a aplicação busca a regra da loja e a entrega ao modelo. A regra diz “reembolse quem comprou”. Para identificar a compradora, o serviço consulta a venda.

O mesmo problema aparece numa entrega com 12 dias de atraso. Luísa abriu o chamado em nome da Filial Sul. **Quem tem direito à multa?** A Filial Sul, porque o contrato a cobre. Mas, se a filial assinou uma dispensa válida para essa entrega, a multa deixa de ser devida.

<p align="center">
  <a href="https://glaucia86.github.io/alem-do-prompt/#/chamada"><img width="49%" src="assets/readme/chamada.jpg" alt="Abrir o slide 3. O agente propõe creditar os R$ 100 do pedido 42 a Bruno."></a>
  <a href="https://glaucia86.github.io/alem-do-prompt/#/grafo"><img width="49%" src="assets/readme/grafo.png" alt="Abrir o slide 9. O Grupo Ipê inclui a Filial Sul, Luísa a representa e o contrato a cobre."></a>
</p>

### Experimente no navegador

Os dois casos usam dados fictícios e rodam sem chamar uma LLM ou movimentar dinheiro.

- [**Reembolso do pedido 42**](https://glaucia86.github.io/alem-do-prompt/#/simulacao) · Pressione <kbd>D</kbd> para indicar Ana como destinatária. O resultado passa de **Bloquear** para **Prosseguir**. A carteira ainda precisa confirmar o crédito.
- [**Multa da Filial Sul**](https://glaucia86.github.io/alem-do-prompt/#/testes) · Use <kbd>→</kbd> para comparar dois testes. No primeiro, muda quem abriu o chamado. No segundo, a filial assinou a dispensa. Só a assinatura muda a decisão.

## Capítulos e palestrantes

**Além do Prompt** · Tech Leads Club · 17 de dezembro de 2026 · 40 min 40 s de palestra e 4 min 20 s de margem

<table>
  <tr>
    <td align="center" width="124" rowspan="2">
      <a href="https://glaucia86.github.io/alem-do-prompt/#/conceito"><strong>Glaucia Lemos</strong></a>
    </td>
    <td><code>00:00</code> · Slides 01–06<br><strong><a href="https://glaucia86.github.io/alem-do-prompt/#/inicio">Quem comprou o fone?</a></strong><br>O pedido 42, a busca com RAG e a consulta SQL por cidade.</td>
  </tr>
  <tr>
    <td><code>07:25</code> · Slides 07–11<br><strong><a href="https://glaucia86.github.io/alem-do-prompt/#/cliente">Quem tem direito à multa?</a></strong><br>Ontologia, grafo de conhecimento e contexto da entrega.</td>
  </tr>
  <tr>
    <td align="center" width="124">
      <a href="https://glaucia86.github.io/alem-do-prompt/#/abordagem"><strong>Pedro Mello</strong></a>
    </td>
    <td><code>14:40</code> · Slides 12–20<br><strong><a href="https://glaucia86.github.io/alem-do-prompt/#/abordagem">Onde o código pode alterar o saldo?</a></strong><br>O ciclo do agente, as permissões da ferramenta e os testes que evitam um crédito em duplicidade.</td>
  </tr>
  <tr>
    <td align="center" width="124" rowspan="2">
      <a href="https://glaucia86.github.io/alem-do-prompt/#/conclusao"><strong>Alexandre Nascimento</strong></a>
    </td>
    <td><code>26:40</code> · Slides 21–26<br><strong><a href="https://glaucia86.github.io/alem-do-prompt/#/conclusao">Quando formalizar uma regra de negócio?</a></strong><br>Grafos virtuais, MCP e a aprovação de um deploy.</td>
  </tr>
  <tr>
    <td><code>35:40</code> · Slides 27–31<br><strong><a href="https://glaucia86.github.io/alem-do-prompt/#/modelo">O modelo conhece as regras da empresa?</a></strong><br>IA soberana, Olív-IA e o diagnóstico do processo de contas a pagar.</td>
  </tr>
</table>

**Uma cotação de R$ 800 basta para pagar o frete?** A equipe ainda precisa confirmar que o serviço foi prestado. No [exemplo de contas a pagar](https://glaucia86.github.io/alem-do-prompt/#/diagnostico), a Olív-IA, da Qwantyco, cruza a nota fiscal com o pedido e sinaliza a pendência para quem aprova o pagamento.

<details>
<summary><strong>Ver o passo a passo das demonstrações</strong></summary>

### Da busca à decisão

- **04–05 · [RAG](https://glaucia86.github.io/alem-do-prompt/#/busca) e [SQL](https://glaucia86.github.io/alem-do-prompt/#/agente).** O RAG combina busca e geração de texto. A busca traz a política da loja, que orienta a resposta do modelo. Compare as cidades de cadastro e de entrega. O slide 5 termina com o [experimento de Syed Humair](https://glaucia86.github.io/alem-do-prompt/#/agente/2) sobre o uso de um exemplo de SQL em uma tarefa com onze modelos.
- **06 · [Quanto vendemos só em fones?](https://glaucia86.github.io/alem-do-prompt/#/exemplo-sql)** Uma compra fictícia ilustra o que uma consulta de exemplo pode ensinar. Avance três vezes para ver a compra inteira, só o cabo e só o fone. O painel de falas sugere pausas antes de cada avanço. Você controla o ritmo com as setas.
- **08–10 · [Ontologia](https://glaucia86.github.io/alem-do-prompt/#/ontologia), [grafo](https://glaucia86.github.io/alem-do-prompt/#/grafo) e [contexto](https://glaucia86.github.io/alem-do-prompt/#/semantica).** A ontologia define o que significa cobrir uma filial. O grafo registra qual contrato cobre a Filial Sul. A vigência e a assinatura do aditivo dizem se a dispensa vale para essa entrega.
- **11–13 · [Arquitetura](https://glaucia86.github.io/alem-do-prompt/#/camadas) e [ciclo do agente](https://glaucia86.github.io/alem-do-prompt/#/loop).** Siga a linha destacada até o serviço que pode alterar o saldo.

### Do crédito à confirmação

| Slide | Como testar |
| --- | --- |
| [14 · Reembolso](https://glaucia86.github.io/alem-do-prompt/#/simulacao) | Use <kbd>D</kbd>. O serviço bloqueia o crédito a Bruno e permite prosseguir com Ana. Se faltar o comprador, pede revisão. Se o crédito já existir, encerra. |
| [15 e 16 · Ferramenta](https://glaucia86.github.io/alem-do-prompt/#/api) | Avance e siga o campo `pedido: 42`. Na [nova chamada](https://glaucia86.github.io/alem-do-prompt/#/contrato), o serviço obtém comprador e valor da venda. |
| [17 · Estados](https://glaucia86.github.io/alem-do-prompt/#/estados) | Avance três vezes. Uma assinatura incerta exige revisão. Uma dispensa válida afasta a multa. Sem dispensa, a aprovação pode autorizar o crédito. Uma repetição encontra o lançamento anterior. |
| [18 · Idempotência](https://glaucia86.github.io/alem-do-prompt/#/repeticao) | Use <kbd>R</kbd> para ver todas as etapas ou reiniciar. Duas tentativas do mesmo reembolso integral geram um único crédito. |
| [19 · Resposta](https://glaucia86.github.io/alem-do-prompt/#/resposta) | Alterne com <kbd>D</kbd>. A resposta ao cliente depende do que o serviço confirmou e do acesso da sessão. |
| [20 · Multa](https://glaucia86.github.io/alem-do-prompt/#/testes) | Compare cada teste com o caso inicial. Dispensa, falta de permissão e crédito anterior mantêm o saldo inalterado por motivos diferentes. |

### Da regra à operação

- **22–24 · [Critérios de adoção](https://glaucia86.github.io/alem-do-prompt/#/escolha), [grafos virtuais e MCP](https://glaucia86.github.io/alem-do-prompt/#/virtual).** Compare as definições de cliente usadas por Contratos e Financeiro. Depois, veja [o que comprova uma despesa](https://glaucia86.github.io/alem-do-prompt/#/qwantyco).
- **25–26 · [Deploy](https://glaucia86.github.io/alem-do-prompt/#/referencias) e [pedido 42](https://glaucia86.github.io/alem-do-prompt/#/revisao).** A aprovação vale para qual commit? No reembolso, trocar Bruno por Bia no atendimento mantém Ana como destinatária. Mudar a compradora para Clara muda o destino.
- **27–31 · [Regra da loja](https://glaucia86.github.io/alem-do-prompt/#/modelo), [Olív-IA](https://glaucia86.github.io/alem-do-prompt/#/olivia) e [implantação](https://glaucia86.github.io/alem-do-prompt/#/diagnostico).** A imagem entra automaticamente no slide 28. Avance para ver a cobrança *Token Free*. O [contato](https://glaucia86.github.io/alem-do-prompt/#/contato) continua visível no [agradecimento](https://glaucia86.github.io/alem-do-prompt/#/obrigado).

</details>

## Como apresentar

1. [Abra os slides](https://glaucia86.github.io/alem-do-prompt/) e pressione <kbd>S</kbd>. O painel abre em outra janela com o [roteiro dos três palestrantes](js/falas.js), os tempos e as transições.
2. **Compartilhe somente a janela dos slides.** No painel, a marca amarela indica a frase exata em que você deve avançar ou trocar de cenário.
3. Leia a fala e a transição. A seção **Apoio para o ensaio** reúne referências e explicações extras para consulta. Você pode deixar essa seção fechada durante a palestra.

| Tecla | Ação |
| --- | --- |
| <kbd>←</kbd> <kbd>→</kbd> | Voltar ou avançar uma etapa ou um slide. |
| <kbd>S</kbd> | Abrir o painel de falas e conferir se há uma nova versão do roteiro. |
| <kbd>M</kbd> | Escolher um capítulo. |
| <kbd>D</kbd> | Trocar de cenário nos slides 14 e 19. |
| <kbd>R</kbd> | Mostrar todas as etapas do slide 18 ou reiniciar o diagrama. |
| <kbd>F</kbd> | Entrar em tela cheia. |

<details>
<summary><strong>Mais atalhos, troca de palestrante e notas pessoais</strong></summary>

- Se o painel não abrir, permita pop-ups para o site e pressione <kbd>S</kbd> novamente. O roteiro é público. As falas aparecem na janela do apresentador e ficam fora da projeção e do mapa.
- No painel, <kbd>↑</kbd> e <kbd>↓</kbd> rolam o texto. **A−** e **A+** ajustam a fonte. **Fala completa** mostra as demais etapas do slide. O cronômetro fica âmbar ao atingir o horário previsto para a troca.
- No site, pressione <kbd>S</kbd> de novo ou clique em **Atualizar roteiro** depois da publicação. O painel busca as falas sem usar o cache do navegador e mostra o horário da conferência. O slide, a etapa e o cronômetro continuam no mesmo ponto. Se a conexão cair, as falas atuais ficam disponíveis. As notas pessoais e as cópias offline não são substituídas. Para mudanças no código ou nos slides, reabra a apresentação.
- As passagens para Pedro e Alexandre acompanham o avanço dos slides. Para exibir uma vinheta, use <kbd>1</kbd> Glaucia, <kbd>2</kbd> Pedro ou <kbd>3</kbd> Alexandre. <kbd>0</kbd> oculta a vinheta.
- **Configurar** permite importar notas em JSON, escolher um retrato local e associar uma entrada a um slide. As escolhas valem para a sessão atual.
- <kbd>Esc</kbd> mostra a visão geral. <kbd>Shift</kbd> + <kbd>S</kbd> abre o painel nativo do Reveal.js quando a apresentação é servida por HTTP ou HTTPS.
- A apresentação respeita a preferência de movimento reduzido do sistema. Para imprimir, use orientação paisagem, margens zero e gráficos de fundo.

</details>

## Executar localmente

Para assistir offline, [baixe o ZIP](https://github.com/glaucia86/alem-do-prompt/archive/refs/heads/main.zip), extraia a pasta e abra `index.html` no Chrome ou no Edge. Para usar o servidor local, você precisa de **Git e Node.js 20 ou superior**. As dependências visuais já estão no repositório.

```sh
git clone https://github.com/glaucia86/alem-do-prompt.git
cd alem-do-prompt
npm start
```

Abra [a apresentação local](http://127.0.0.1:4173/). Em outro terminal, na pasta do projeto, execute `npm test` para verificar as regras de negócio, os slides e a sincronização do roteiro.

<details>
<summary><strong>Gerar um único arquivo HTML para apresentar offline</strong></summary>

```sh
npm run build:palco
```

Abra `local/Alem-do-Prompt.publico.html`. O arquivo reúne os slides, as imagens, as fontes e as falas públicas da tecla <kbd>S</kbd>.

Para embutir suas próprias notas, execute `npm run build:palco -- /caminho/externo/notas.json`. A cópia `local/Alem-do-Prompt.palco.html` inclui esse conteúdo. A pasta `local/` fica fora do Git.

</details>

<details>
<summary><strong>Reproduzir a decisão do pedido 42 no terminal</strong></summary>

Na raiz do projeto, execute o mesmo código usado na demonstração do slide 14.

```sh
node -e "const {cenarios, decidir, contexto} = require('./js/decisao.js')
for (const caso of cenarios) console.log(caso.nome, decidir(caso.proposta, caso.pedido, contexto))"
```

```text
Bruno DESTINO
Ana PROSSEGUIR
Sem comprador REVISAR
Já creditado REPETIDO
```

Em [decisao.js](js/decisao.js), `decidir` confere a proposta completa. Já `preparar` recebe o número do pedido, a venda e o contexto de acesso. Em produção, o servidor precisa validar a sessão e conferir a unicidade no momento de gravar o crédito.

Os [testes do reembolso](tests/decisao.test.js) variam comprador, atendente, permissão e estado da venda. Para a Filial Sul, compare a [política da multa](exemplos/compensacao.js) com os [testes de compensação](tests/compensacao.test.js).

</details>

<details>
<summary><strong>Consultar o grafo e validar os dados com Python</strong></summary>

Em um ambiente virtual Python, execute o [exemplo semântico](exemplos/verificar.py).

```sh
python -m pip install rdflib==7.6.0 pyshacl==0.40.2 owlrl==7.6.2
python exemplos/verificar.py
```

1. A [ontologia](exemplos/ontologia.ttl) e os [fatos](exemplos/fatos.ttl) permitem inferir com RDFS que Ana e Bruno são compradores. Bruno comprou em outro pedido.
2. A [consulta SPARQL](exemplos/comprador.rq) encontra apenas Ana como compradora do pedido 42.
3. A [restrição SHACL](exemplos/pedido.shacl.ttl) exige exatamente um comprador. Se a integração copiar apenas o ID errado, a contagem ainda passa. É por isso que o teste compara o resultado com a venda original.
4. O exemplo tenta registrar duas vezes o mesmo crédito em SQLite. A chave única por pedido mantém um único lançamento de 10.000 centavos. Neste exemplo, o próprio registro é o crédito.

</details>

<details>
<summary><strong>Conferir o layout dos slides em 720p e 1080p</strong></summary>

Com Python 3.10 ou superior e o servidor local em execução, rode em outro terminal na raiz do projeto.

```sh
python -m pip install playwright
python -m playwright install chromium
npm run qa -- http://127.0.0.1:4173/ --screenshots local/quadros --out local/qa.json
```

O [verificador visual](scripts/qa.py) percorre os slides, os destaques e as duas demonstrações. Confere margens, contraste, largura do código e sobreposições entre textos e diagramas. Para rodar sem gravar arquivos, use `npm run qa`.

Confira os movimentos com as setas. No slide 13, o arco acompanha a linha destacada. Nos slides 15 e 16, o número do pedido permanece visível nas duas direções. O mapa e a impressão mostram o estágio final dos diagramas.

</details>

## Estudos e créditos

**Qual relação o serviço precisa confirmar, em qual fonte e em que momento?** O [guia de estudos](GUIA.md) mostra como transformar essa pergunta em um teste para uma ferramenta da sua equipe.

<details>
<summary><strong>Pesquisas, palestras e documentação técnica</strong></summary>

O caso do reembolso adapta uma discussão de Frank Coyle, da UC Berkeley, sobre a diferença entre quem compra e quem atende. A loja, os personagens, as regras e a implementação são fictícios.

- **Frank Coyle** · [Why Agentic Systems Need Ontologies](https://ai.engineer/talks/Sir59K8ZDPU-ontologies-for-agentic-systems) — [modelo de domínio, 05:23](https://ai.engineer/talks/Sir59K8ZDPU-ontologies-for-agentic-systems#2-build-a-domain-model-that-can-evolve) e [tipos e restrições, 17:43](https://ai.engineer/talks/Sir59K8ZDPU-ontologies-for-agentic-systems#5-separate-type-safety-from-business-correctness).
- **Frank Coyle** · [Ontologies as Guardrails for Agents](https://ai.engineer/talks/438fSpJ-FjE-ontologies-as-guardrails-agents) — [inferência, 21:06](https://ai.engineer/talks/438fSpJ-FjE-ontologies-as-guardrails-agents#transcript-438fSpJ-FjE-asset-32) e [grafo de conhecimento, 24:05](https://ai.engineer/talks/438fSpJ-FjE-ontologies-as-guardrails-agents#transcript-438fSpJ-FjE-asset-36).
- **Busca e geração** · [Lewis et al., RAG](https://arxiv.org/abs/2005.11401), [Yao et al., ReAct](https://arxiv.org/abs/2210.03629) e [experimento de Syed Humair com onze modelos](https://github.com/syedair/youtube-content/tree/main/nvidia-auto-ontology#the-model-comparison).
- **Modelagem** · [Tom Gruber, definição de ontologia](https://tomgruber.org/writing/definition-of-ontology/), [Hogan et al., Knowledge Graphs](https://kgbook.org/), [Wang et al., ontologia de contexto](https://doi.org/10.1109/PERCOMW.2004.1276898) e [Martin Fowler, contextos delimitados](https://martinfowler.com/bliki/BoundedContext.html).
- **W3C** · [RDF 1.1](https://www.w3.org/TR/rdf11-concepts/), [RDF Schema](https://www.w3.org/TR/rdf-schema/), [OWL 2](https://www.w3.org/TR/owl-overview/), [SPARQL 1.1](https://www.w3.org/TR/sparql11-query/) e [SHACL](https://www.w3.org/TR/shacl/).
- **Idempotência** · [SQLite UPSERT](https://www.sqlite.org/lang_upsert.html) e [AWS Builders’ Library, tentativas seguras](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/).

</details>

<details>
<summary><strong>Imagens, identidade visual e licenças</strong></summary>

- A [Qwantyco](https://qwantyco.com/) fornece a marca e as imagens da Olív-IA nos slides 28 e 30. O exemplo de contas a pagar adapta a página [IA corporativa personalizada](https://qwantyco.com/ia-corporativa-personalizada/). O frete da Filial Sul é fictício.
- Os retratos de [Glaucia Lemos](https://www.linkedin.com/in/glaucialemos/) e [Alexandre Nascimento](https://www.linkedin.com/in/nascimento-alexandre/) vêm dos respectivos perfis no LinkedIn. A foto de Pedro Mello foi enviada para a palestra. O fone é uma ilustração gerada para o pedido 42. As marcas e os retratos pertencem a seus titulares.
- [Reveal.js 6.0.2](https://github.com/hakimel/reveal.js/releases/tag/6.0.2) · [Licença MIT](vendor/reveal/LICENSE). As transições usam `data-auto-animate` e `data-id`. Nas aberturas dos palestrantes, o CSS anima os contornos em SVG projetados com Three.js. A [entrada da Olív-IA](js/abertura.js) usa Three.js.
- [Space Grotesk](assets/fonts/SpaceGrotesk-OFL.txt), [IBM Plex Sans](assets/fonts/IBMPlexSans-OFL.txt) e [JetBrains Mono](assets/fonts/JetBrainsMono-OFL.txt) · SIL Open Font License.

</details>

---

<p align="center">
  <a href="https://glaucia86.github.io/alem-do-prompt/"><strong>Voltar à apresentação</strong></a>
  &nbsp; · &nbsp; <a href="https://glaucia86.github.io/alem-do-prompt/#/olivia">Conhecer a Olív-IA</a>
  &nbsp; · &nbsp; <a href="https://qwantyco.com/contato/">Falar com a Qwantyco</a>
</p>
