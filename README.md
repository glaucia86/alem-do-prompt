# Além do Prompt

**Como Ontologias, Contexto e Processos Transformam LLMs em IA Corporativa**

Tech Leads Club, 17 de dezembro de 2026. Com Glaucia Lemos, Pedro Mello e Alexandre Nascimento, da Qwantyco.

![Um contêiner azul suspenso no porto](assets/images/porto.webp)

Um fornecedor atrasou a entrega de um rolamento. A linha de produção vai parar? A palestra acompanha essa pergunta desde a busca dos documentos até a aprovação de uma compra. Um único campo, a quantidade reservada para outra ordem, muda a decisão.

A fábrica, os pedidos, os preços e a política de aprovação são fictícios. A arquitetura é didática. A simulação roda inteiramente no navegador, sem LLM, credenciais ou acesso a um ERP.

## Assistir

Baixe a pasta completa e abra `index.html` no Chrome ou no Edge. Todas as dependências visuais estão no projeto, inclusive Reveal.js 6.0.2 e as fontes. Para a experiência completa de apresentação, rode localmente com Node.js 20 ou superior.

```sh
git clone https://github.com/glaucia86/alem-do-prompt.git
cd alem-do-prompt
npm start
```

Abra [a apresentação local](http://127.0.0.1:4173/). Use as setas para avançar ou voltar, **F** para tela cheia e **Esc** para ver o conjunto de slides. Também é possível imprimir o conjunto pelo navegador em formato paisagem, com margens zero e gráficos de fundo.

## Reproduzir a decisão

No [slide 13](http://127.0.0.1:4173/#/simulacao), clique nas quantidades ou pressione **D**. Com 100 peças físicas, demanda de 80 e preço unitário de R$ 120, a regra produz os resultados abaixo.

| Reserva de outra ordem | Livres | Faltam | Compra proposta | Encaminhamento |
| --- | ---: | ---: | ---: | --- |
| 40 | 60 | 20 | R$ 2.400 | Gerência |
| 30 | 70 | 10 | R$ 1.200 | Coordenação |
| 20 | 80 | 0 | R$ 0 | Dispensar a compra |
| Ausente | Indeterminado | Indeterminado | Pendente | Consultar o estoque de novo |

O serviço de domínio do exemplo verifica acesso, validade do saldo e prazo da oferta. [A função de decisão](js/decisao.js) usa valores monetários em centavos. Os [testes](tests/decisao.test.js) cobrem casos de fronteira e todas as quantidades inteiras de reserva entre zero e cem. A execução no cliente é apenas um recurso didático. Em produção, o servidor precisaria impor as autorizações e revalidar as condições no momento da escrita.

```sh
npm test
```

A consulta dos slides 7 e 8 está disponível como [SPARQL](exemplos/ordens.rq), com [dados RDF](exemplos/fabrica.ttl) e [restrições SHACL](exemplos/saldo.shacl.ttl). Para reproduzir os dois exemplos, use um ambiente Python virtual com as dependências abaixo. Essa verificação é opcional para quem só quer apresentar os slides.

```sh
python -m pip install rdflib==7.6.0 pyshacl==0.40.2
python exemplos/verificar.py
```

O resultado da consulta deve ser somente `urn:fabrica:OF52`. O teste confirma o tratamento de uma reserva ausente, de zero explícito e de um nó de saldo ausente. A validação isolada da propriedade não verifica a conciliação entre todas as reservas e o total do depósito.

## Conduzir a apresentação

**S** abre uma janela separada com o tempo, o próximo título, o controle das vinhetas e um leitor de roteiro. Compartilhe somente a janela dos slides. A edição pública não inclui as falas dos apresentadores. Com um roteiro local compatível, abra **Configurar** e carregue o JSON na janela de leitura. Ajuste a fonte com **A−** ou **A+**. Use as setas verticais no leitor para rolar a explicação sem trocar de slide.

| Tecla | Ação |
| --- | --- |
| 1 | Vinheta de Glaucia Lemos |
| 2 | Vinheta de Pedro Mello |
| 3 | Vinheta de Alexandre Nascimento |
| 0 | Ocultar a vinheta |
| D | Alternar cenários no slide 13 |
| Shift + S | Abrir a janela nativa do Reveal.js quando servido por HTTP |

Em **Configurar**, também é possível associar uma entrada ao slide selecionado e escolher um retrato local. As escolhas ficam na sessão atual. Não há uma divisão fixa entre apresentadores. A imagem circular mostra as iniciais quando não há retrato.

Para criar uma cópia HTML autônoma a partir do projeto, use `npm run build:palco`. Para incluir um roteiro previamente salvo pelo leitor, rode `npm run build:palco -- local/roteiro.json`. O resultado fica em `local/Alem-do-Prompt.palco.html`. Mantenha a cópia com falas fora da distribuição pública, pois qualquer pessoa que receber o arquivo pode acessar o conteúdo dele.

## Leituras e créditos

- [Lewis et al. sobre RAG](https://arxiv.org/abs/2005.11401) e [Martin Fowler sobre contextos delimitados](https://martinfowler.com/bliki/BoundedContext.html).
- W3C sobre [OWL 2](https://www.w3.org/TR/owl2-primer/), [RDF 1.1](https://www.w3.org/TR/rdf11-concepts/), [SPARQL 1.1](https://www.w3.org/TR/sparql11-query/), [SHACL](https://www.w3.org/TR/shacl/) e [proveniência](https://www.w3.org/TR/prov-dm/).
- [NIST SP 800-162](https://csrc.nist.gov/pubs/sp/800/162/upd2/final) sobre controle de acesso, [RFC 9110, seção 13.1.1](https://www.rfc-editor.org/rfc/rfc9110.html#section-13.1.1) sobre If-Match e [AWS Builders’ Library](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) sobre operações idempotentes.
- [Qwantyco](https://www.qwantyco.com/) fornece a apresentação pública da Olív-IA e a marca. Os retratos vêm dos perfis de [Glaucia Lemos](https://www.linkedin.com/in/glaucialemos/) e [Alexandre Nascimento](https://www.linkedin.com/in/nascimento-alexandre/). As imagens do porto e do rolamento são ilustrações geradas para o caso fictício.
- [Reveal.js](https://github.com/hakimel/reveal.js/releases/tag/6.0.2) sob [licença MIT](vendor/reveal/LICENSE). Fontes [Space Grotesk](assets/fonts/SpaceGrotesk-OFL.txt) e [DM Mono](assets/fonts/DMMono-OFL.txt) sob a SIL Open Font License. As marcas e os retratos pertencem a seus respectivos titulares.
