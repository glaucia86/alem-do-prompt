// Roteiro do apresentador com marcações de avanço.
const falasDoPalco = [
  {
    "id": "inicio",
    "title": "Além do Prompt",
    "time": "30s",
    "start": 0,
    "seconds": 30,
    "body": [
      "[00:00 · Glaucia] Boa noite, Tech Leads Club! Sabe quando você devolve uma compra e fica abrindo o aplicativo pra ver se o dinheiro voltou? Hoje nós vamos usar essa situação pra entender como ontologias, contexto e processos orientam um agente de IA.",
      "[00:19 · Apresentação] Eu sou a Glaucia Lemos. Comigo estão o Pedro e o Alexandre, da Qwantyco."
    ],
    "cue": "Glaucia · Comece pela experiência de quem espera o dinheiro voltar.",
    "next": "Vamos ver o que acontece por trás desse aplicativo.",
    "refs": [
      "c1"
    ],
    "speaker": "Glaucia Lemos",
    "support": [
      "[Tempo] A Glaucia apresenta até 14:40, o Pedro até 26:40 e o Alexandre encerra às 40:40. A janela de 45 minutos deixa quatro minutos e vinte segundos de margem. Os horários orientam o ensaio. Avance nas marcas ao fim das frases.",
      "[Como acompanhar] A faixa no painel indica a tecla e as últimas palavras da fala. As setas verticais rolam o texto. Nos slides 14 e 19, D alterna os cenários. Compartilhe somente a janela dos slides."
    ],
    "visual": "Capa com título, data do encontro e os três nomes.",
    "actions": [
      {
        "key": "→",
        "slide": 2,
        "effect": "Conceito · Glaucia Lemos",
        "after": "Vamos ver o que acontece por trás desse aplicativo."
      }
    ]
  },
  {
    "id": "conceito",
    "refs": [],
    "title": "Conceito · Glaucia Lemos",
    "start": 30,
    "seconds": 20,
    "time": "20s",
    "speaker": "Glaucia Lemos",
    "support": [
      "[Origem do exemplo] O caso do fone adapta uma discussão de Frank Coyle sobre os papéis que um agente pode confundir. Os nomes, os valores e a regra da loja são fictícios."
    ],
    "cue": "Conecte a regra da loja ao código que vai aparecer.",
    "body": [
      "[00:30 · A regra da loja] Imaginem uma loja em que um agente de IA atende pelo chat e pode pedir um reembolso. A regra é devolver o valor integral na carteira de quem comprou."
    ],
    "next": "Agora nós vamos revisar o código que devolve esse dinheiro.",
    "visual": "Glaucia Lemos abre a primeira parte com a pergunta que orienta o teste do agente de IA.",
    "actions": [
      {
        "key": "→",
        "slide": 3,
        "effect": "Você executaria esta chamada?",
        "after": "Agora nós vamos revisar o código que devolve esse dinheiro."
      }
    ]
  },
  {
    "id": "chamada",
    "title": "Você executaria esta chamada?",
    "time": "1min36s",
    "start": 50,
    "seconds": 96,
    "body": [
      "[00:50 · O fone] Olha esse fone aqui, pessoal. Ele custou cem reais e a loja já aceitou a devolução. Eu adaptei esse exemplo de uma palestra do Frank Coyle, da Universidade da Califórnia em Berkeley. Falta uma coisa. Devolver o dinheiro.",
      "[01:09 · O pedido do agente] Aqui no método reembolsar, o agente informou o pedido 42, colocou o Bruno como destinatário e passou dez mil centavos. Por que dez mil? Porque a função recebe o valor em centavos. São os nossos cem reais.",
      "[01:27 · A pergunta que muda tudo] Se eu executar essa chamada, quem recebe? O Bruno. Agora vou mudar um pouquinho a pergunta. Quem comprou o fone? Olhem o nome desse campo. Destinatário. Ele diz pra quem o dinheiro vai. Pra descobrir quem comprou, nós precisamos consultar a venda.",
      "[01:48 · O que a venda mostra] Olha só. Quem comprou foi a Ana. O Bruno atendeu a Ana e registrou a devolução. Imagina a Ana atualizando o aplicativo e o dinheiro caindo na carteira do atendente.",
      "[02:03 · Tipos válidos] E os tipos válidos ali na tela? “Bruno” é um texto válido. Mesmo conferindo o cadastro, eu só descobriria que ele existe. O serviço compara o destinatário com a compradora do pedido 42. Como são pessoas diferentes, bloqueia o crédito. Agora, se eu usar Zod ou Pydantic, será que esse erro passa? Se eu só validar o formato, passa. Essa é a validação estrutural. A pergunta semântica é “quem comprou?”. No teste de ponta a ponta, eu confiro se o Bruno recebeu algum crédito indevido."
    ],
    "cue": "Comece pelo fone, leia o valor em centavos e compare as duas perguntas.",
    "next": "Vamos descobrir de onde veio esse nome.",
    "refs": [
      "tools",
      "c1"
    ],
    "speaker": "Glaucia Lemos",
    "support": [
      "[Como validar] O schema descreve o formato esperado. O pedido e o valor são inteiros positivos e o destinatário é um texto preenchido. O serviço compara identificadores. Usamos nomes na tela pra facilitar a leitura.",
      "[Origem] Frank Coyle, da UC Berkeley, aborda a confusão entre os papéis de quem compra e de quem atende. O fone, os valores e os nomes são fictícios."
    ],
    "sync": [
      0,
      3
    ],
    "visual": "À direita está o fone vermelho e prata do pedido 42. A proposta passa na validação de tipos. Um avanço identifica quem comprou e quem atendeu.",
    "actions": [
      {
        "after": "Pra descobrir quem comprou, nós precisamos consultar a venda.",
        "key": "→",
        "effect": "Mostrar quem atendeu e quem comprou"
      },
      {
        "key": "→",
        "slide": 4,
        "effect": "O que é RAG?",
        "after": "Vamos descobrir de onde veio esse nome."
      }
    ]
  },
  {
    "id": "busca",
    "title": "O que é RAG?",
    "time": "2min15s",
    "start": 146,
    "seconds": 135,
    "body": [
      "[02:26 · O registro do suporte] De onde o agente tirou o nome do Bruno, pessoal? Olha aqui à esquerda. “Bruno registrou a devolução.” O nome está certo. O agente confundiu o papel do Bruno. E como esse texto chegou ao modelo?",
      "[02:45 · O que é RAG?] Pelo RAG, de Retrieval-Augmented Generation. O RAG combina busca e geração. No trabalho de Patrick Lewis e equipe, o sistema buscava trechos da Wikipédia e o modelo usava esses trechos pra responder. Na nossa loja, onde nós vamos buscar? Olha o que a Ana escreveu.",
      "[03:08 · A mensagem da Ana] “Quero devolver o fone do pedido 42.” A Ana não precisa aprender a escrever um prompt. Saber onde buscar é responsabilidade nossa.",
      "[03:20 · Dois tipos de busca] Com o número 42, nós localizamos o atendimento. Pra encontrar a política da loja, tem um detalhe. A Ana escreveu “devolver” e a loja pode usar “reembolso”. Um modelo de embeddings transforma a mensagem e os trechos da política em vetores. Um índice ajuda a encontrar os mais próximos. Se combinarmos isso com palavras-chave, temos uma busca híbrida.",
      "[03:50 · O que a LLM recebe] O modelo de linguagem, a LLM, recebe a mensagem e os dois textos da esquerda. A política diz quem deve receber. O suporte diz quem atendeu. E quem comprou? Pra descobrir, o serviço verifica a permissão da sessão e consulta a venda pelo número do pedido.",
      "[04:14 · Como testar] Agora apareceu a Ana. Eu faria três testes. A busca recuperou a venda certa? O modelo identificou a Ana como compradora? E se eu mandar a proposta do Bruno direto pro serviço? Mesmo com a busca perfeita, ele precisa bloquear o crédito."
    ],
    "cue": "Comece pelo registro do suporte. A mensagem entra primeiro. O nome no comprovante vem depois.",
    "next": "Agora, e quando a dúvida está na própria pergunta?",
    "refs": [
      "rag"
    ],
    "speaker": "Glaucia Lemos",
    "support": [
      "[Privacidade] Aqui abrimos o comprovante pra acompanhar a investigação. Em produção, o serviço pode retornar só o resultado permitido pra sessão.",
      "[Fonte] Lewis e colaboradores, Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks, 2020. A combinação de consultas por ID e por similaridade é a aplicação didática da loja."
    ],
    "sync": [
      0,
      2,
      5
    ],
    "visual": "A mensagem da Ana se junta à política da loja e ao registro do suporte. A confirmação de quem comprou o fone vem de Vendas.",
    "actions": [
      {
        "after": "Olha o que a Ana escreveu.",
        "key": "→",
        "effect": "Mostrar a mensagem da Ana"
      },
      {
        "after": "…sessão e consulta a venda pelo número do pedido.",
        "key": "→",
        "effect": "Revelar Ana no comprovante da venda"
      },
      {
        "key": "→",
        "slide": 5,
        "effect": "Receita de qual cidade?",
        "after": "Agora, e quando a dúvida está na própria pergunta?"
      }
    ]
  },
  {
    "id": "agente",
    "title": "Receita de qual cidade?",
    "start": 281,
    "seconds": 108,
    "time": "1min48s",
    "speaker": "Glaucia Lemos",
    "cue": "Aponte pro GROUP BY. Antes de apresentar o experimento, lembre que a equipe de Logística já tem consultas prontas.",
    "body": [
      "[04:41 · A compra da Ana] Vamos voltar lá pro dia da compra, antes da devolução. A Ana mora no Rio de Janeiro e pediu pra entregar o fone em São Paulo. Aí eu pergunto pro agente “quanto a loja vendeu por cidade?” Parece simples, né? Mas de qual cidade eu estou falando?",
      "[05:00 · Marketing] Se eu trabalho no Marketing, eu quero saber onde moram os nossos clientes. Então eu vou lá no cadastro da Ana. Ela mora no Rio. Os cem reais entram no Rio de Janeiro. Agora eu vou fazer a mesma pergunta pra Logística.",
      "[05:17 · Logística] Pra onde foi a caixa com o fone? São Paulo. O Marketing olha pra quem comprou. A Logística, pra onde a caixa chegou. Lembra do Bounded Context, lá do DDD? A mesma palavra, “cidade”, muda de sentido conforme a área. Olha o GROUP BY ali embaixo. Troquei só a coluna. Se eu testar só o total de cem reais, passa nos dois casos.",
      "[05:42 · As consultas da equipe] Agora, pessoal, imagina que eu tenha um histórico de consultas SQL que o próprio time de Logística já usa pra gerar esses relatórios. Será que, se eu mostrar algumas dessas consultas, o modelo entende melhor o que eu tô pedindo? Olha que interessante o experimento que o Syed Humair fez. Ele pegou onze modelos e pediu pra cada um transformar uma pergunta em SQL, com três tentativas. Na primeira rodada, sem nenhuma consulta de referência…",
      "[06:12 · Sem exemplo] Quase todos erraram. Na segunda, ele deu um exemplo de SQL junto com a pergunta.",
      "[06:19 · Com exemplo] E aí, quase todos acertaram aquela tarefa."
    ],
    "next": "Mas o que tinha nesse exemplo que ajudou tanto? Pessoal, pra vocês entenderem na prática, vamos voltar ao fone e ao cabo.",
    "support": [
      "[Separe os exemplos] Rio e São Paulo ilustram uma ambiguidade criada para a palestra. Syed Humair comparou onze modelos, três tentativas por modelo, com e sem consulta de exemplo, em uma base de demonstração. O relato não atribui todos os erros a uma única causa.",
      "[Como comparar] Se o relatório pede receita por destino da entrega, o teste precisa verificar a cidade e o valor. No exemplo da Ana, o esperado é São Paulo com cem reais. Somar os valores de todas as cidades esconderia o erro.",
      "[Fonte] Syed Humair, guia NVIDIA Auto Ontology, seção The model comparison. A comparação começa por volta de 21min04s no vídeo citado no guia."
    ],
    "sync": [
      0,
      1,
      2,
      3,
      4,
      5
    ],
    "refs": [
      "humair"
    ],
    "visual": "Os R$ 100 mudam de cidade. Em seguida, a comparação de Syed Humair mostra os resultados sem e com uma consulta de exemplo.",
    "actions": [
      {
        "after": "Mas de qual cidade eu estou falando?",
        "key": "→",
        "effect": "Atribuir os R$ 100 ao Rio de Janeiro"
      },
      {
        "after": "Agora eu vou fazer a mesma pergunta pra Logística.",
        "key": "→",
        "effect": "Mover os mesmos R$ 100 para São Paulo"
      },
      {
        "after": "passa nos dois casos.",
        "key": "→",
        "effect": "Abrir o experimento com onze modelos",
        "pause": 1
      },
      {
        "after": "Na primeira rodada, sem nenhuma consulta de referência…",
        "key": "→",
        "effect": "Revelar o resultado sem exemplo",
        "pause": 1
      },
      {
        "after": "junto com a pergunta.",
        "key": "→",
        "effect": "Revelar o resultado com exemplo",
        "pause": 2
      },
      {
        "after": "vamos voltar ao fone e ao cabo.",
        "key": "→",
        "effect": "Quanto vendemos só em fones?",
        "pause": 2,
        "slide": 6
      }
    ]
  },
  {
    "id": "exemplo-sql",
    "title": "Quanto vendemos só em fones?",
    "start": 389,
    "seconds": 56,
    "time": "56s",
    "speaker": "Glaucia Lemos",
    "cue": "Espere a plateia fazer a conta. Quando aparecerem os R$ 120, aponte pro cabo e explique por que você o incluiu.",
    "body": [
      "[06:29 · A compra] Pra ilustrar o experimento, imagina outra compra da Ana, um fone de cem reais e um cabo de vinte. Quanto nós vendemos só em fones?",
      "[06:42 · Por que o cabo importa] O agente somou a compra inteira e deu cento e vinte. Sem o cabo, até essa consulta errada ia me devolver cem reais.",
      "[06:54 · O exemplo] Aí eu mostro pro modelo como nós calculamos a venda de cabos. Olha como o WHERE define qual produto entra na soma.",
      "[07:05 · In-context learning] Pra chegar nos cem reais, o modelo trocou “cabo” por “fone” no filtro. Ele usou o exemplo que eu dei na conversa pra resolver uma pergunta nova, sem precisar de outro treinamento. É o que nós chamamos de in-context learning."
    ],
    "sync": [
      0,
      1,
      2,
      3
    ],
    "next": "E se o filtro fosse por cliente?",
    "refs": [],
    "support": [
      "[Por que o teste passa?] Com um único item, somar a compra inteira e somar só os fones dá o mesmo resultado. O cabo cria uma diferença de vinte reais entre as duas consultas. É isso que permite ao teste detectar a falta do filtro.",
      "[In-context learning] “In-context” quer dizer que o exemplo está disponível na entrada que o modelo recebe. Aqui ele usa uma consulta como referência pra gerar outra, sem atualizar os pesos. O banco executa o SQL e calcula o total. Se o exemplo sair do contexto, o modelo pode deixar de seguir aquele padrão.",
      "[Exemplo didático] Esta compra é fictícia e independente do pedido 42. A tabela itens tem duas linhas. Cada valor representa o total da linha. O SQL do cabo ilustra uma referência possível. O guia do autor não publica a consulta exata.",
      "[Ligação com o experimento] A consulta do cabo mostra como filtrar por produto sem dar o valor das vendas de fones. Os R$ 120 ilustram um erro possível. O autor não atribui esse erro aos modelos.",
      "[Da pergunta à regra] O esquema do banco mostra as duas colunas. Qual delas a Logística usa pra calcular as vendas por cidade? Será que eu preciso mostrar um SQL pra cada pergunta? Como eu posso definir essa regra uma vez e deixar vários agentes consultarem a mesma definição?"
    ],
    "visual": "A compra fictícia ilustra o papel da consulta de exemplo. A soma passa de R$ 120 para R$ 20 e depois para R$ 100.",
    "actions": [
      {
        "after": "Quanto nós vendemos só em fones?",
        "key": "→",
        "effect": "Mostrar a soma dos dois itens",
        "pause": 2
      },
      {
        "after": "até essa consulta errada ia me devolver cem reais.",
        "key": "→",
        "effect": "Filtrar o cabo e mostrar R$ 20",
        "pause": 1
      },
      {
        "after": "qual produto entra na soma.",
        "key": "→",
        "effect": "Selecionar o fone e mostrar R$ 100",
        "pause": 1
      },
      {
        "after": "E se o filtro fosse por cliente?",
        "key": "→",
        "effect": "Caso 2 · O atraso da Filial Sul",
        "pause": 1,
        "slide": 7
      }
    ]
  },
  {
    "id": "cliente",
    "title": "Caso 2 · O atraso da Filial Sul",
    "time": "1min31s",
    "start": 445,
    "seconds": 91,
    "body": [
      "[07:25 · A demanda] Imagina que nós fornecemos mercadoria pro Grupo Ipê. Uma entrega nossa atrasou doze dias. O atendimento quer automatizar o pagamento da multa. E a descrição da tarefa que chega pra nós é essa aqui.",
      "[07:42 · A conta comercial] “Compense o cliente Ipê.” Qual cliente? Eu abro o CRM e encontro o Grupo Ipê. Faz sentido pro pessoal de Vendas, que negocia com o grupo inteiro. Só que eu preciso lançar um crédito em algum CNPJ.",
      "[08:01 · A fatura] Aí eu vou no ERP e pego a nota dessa entrega. Filial Sul. Eu já consigo imaginar o código. Pega o CNPJ da nota e lança o crédito. Só que tem uma suposição minha aí.",
      "[08:19 · O chamado] Eu assumi que quem recebeu a fatura tem direito à multa. O chamado da Luísa confirma que ela fez o pedido em nome da filial. Pra saber se eu posso usar aquele CNPJ, eu preciso ler o contrato.",
      "[08:38 · A cláusula] Passou de dez dias. Mas o contrato cobre a Filial Sul? Ela assinou algum termo abrindo mão da multa?"
    ],
    "cue": "Conte o caso do ponto de vista de quem vai implementar a compensação. Deixe o contrato aparecer por último.",
    "next": "Pra explicar o que é uma ontologia de contexto, eu vou começar pela cobertura.",
    "refs": [
      "ddd"
    ],
    "speaker": "Glaucia Lemos",
    "support": [
      "[E se houver um identificador único?] Um identificador ajuda a cruzar registros da mesma entidade. A Luísa, o grupo e a filial têm papéis diferentes. Mesmo com um cadastro único, nós precisamos dizer como eles se relacionam.",
      "[Quem recebe?] O CRM identifica o grupo, o ERP indica a filial faturada e o suporte registra quem fez o pedido. Para decidir, o agente precisa confirmar a cobertura da filial e verificar se há uma dispensa assinada válida para essa entrega."
    ],
    "sync": [
      0,
      1,
      2,
      3,
      4
    ],
    "visual": "Uma abertura separa a loja do caso fictício do Grupo Ipê. O cadastro, a fatura e o atendimento dizem coisas diferentes. O contrato define a cobertura.",
    "actions": [
      {
        "after": "é essa aqui.",
        "key": "→",
        "effect": "Mostrar a instrução e o cadastro comercial"
      },
      {
        "after": "Só que eu preciso lançar um crédito em algum CNPJ.",
        "key": "→",
        "effect": "Mostrar a filial faturada"
      },
      {
        "after": "Só que tem uma suposição minha aí.",
        "key": "→",
        "effect": "Mostrar quem abriu o atendimento"
      },
      {
        "after": "eu preciso ler o contrato.",
        "key": "→",
        "effect": "Mostrar a regra do contrato e a possibilidade de abrir mão da multa"
      },
      {
        "key": "→",
        "slide": 8,
        "effect": "O que é uma ontologia?",
        "after": "eu vou começar pela cobertura."
      }
    ]
  },
  {
    "id": "ontologia",
    "title": "O que é uma ontologia?",
    "time": "1min36s",
    "start": 536,
    "seconds": 96,
    "body": [
      "[08:56 · A busca no contrato] Se eu der um Control F nesse contrato e procurar por “Filial Sul”, eu vou achar. Inclusive, pode ser que eu ache logo na primeira página. Está escrito lá “Toda correspondência deve ser enviada pra Filial Sul”.",
      "[09:16 · A cláusula] Imagina eu liberar um pagamento porque achei o endereço da filial. Parece absurdo quando nós falamos assim, né? Mas, se o meu teste do RAG só verifica se o trecho que voltou tem o nome da filial, esse trecho passa.",
      "[09:38 · A seta de cima] É aqui que a ontologia ajuda. Olha a seta de cima. Contrato e filial são as classes, os tipos de entidade que eu estou modelando. Agora lê a relação entre elas. O contrato cobre a filial. Pra afirmar isso eu preciso da cláusula de cobertura.",
      "[10:05 · A seta de volta] Agora olha a seta voltando. A filial é beneficiária daquele contrato. De onde saiu essa informação, se a palavra “beneficiária” nem apareceu no texto? Nesse modelo, nós definimos que toda filial coberta é beneficiária. Aplicar essa regra ao que eu li na cláusula é fazer uma inferência."
    ],
    "cue": "Compare o endereço com a cláusula. Leia a seta de volta só depois de avançar.",
    "next": "Deixa eu colocar a Filial Sul aqui no desenho.",
    "refs": [
      "gruber",
      "noy",
      "owl"
    ],
    "speaker": "Glaucia Lemos",
    "support": [
      "[Regra e inferência] Neste modelo, se um contrato cobre uma filial, então ela é beneficiária daquele contrato. Essa regra é um axioma do nosso modelo. A inferência é concluir, a partir da cobertura registrada, que a Filial Sul é beneficiária. Uma simples menção deixa a cobertura em aberto.",
      "[Fonte] Thomas Gruber, A Translation Approach to Portable Ontology Specifications, 1993. Um axioma é uma afirmação adotada no modelo. A regra de cobertura é um exemplo criado pra palestra.",
      "[Outro exemplo de negócio] Uma mesma pessoa pode atender uma venda e comprar em outra. O papel depende do pedido. Declarar esses dois tipos como disjuntos para sempre impediria representar esse caso."
    ],
    "sync": [
      0,
      3
    ],
    "visual": "Dois tipos e uma relação. A seta contínua vai do contrato à filial. A tracejada volta da filial ao contrato e mostra o papel que a cobertura permite inferir neste modelo.",
    "actions": [
      {
        "after": "eu preciso da cláusula de cobertura.",
        "key": "→",
        "effect": "Exibir a conclusão que a regra permite tirar"
      },
      {
        "key": "→",
        "slide": 9,
        "effect": "O que é um grafo de conhecimento?",
        "after": "Deixa eu colocar a Filial Sul aqui no desenho."
      }
    ]
  },
  {
    "id": "grafo",
    "title": "O que é um grafo de conhecimento?",
    "time": "1min23s",
    "start": 632,
    "seconds": 83,
    "body": [
      "[10:32 · O grupo] Aqui nós juntamos os fatos que vieram de fontes diferentes num grafo de conhecimento. Olha lá em cima. O Grupo Ipê inclui a Filial Sul. Cada um é um nó. A ligação entre eles, com o verbo “inclui”, é o que nós chamamos de aresta.",
      "[10:57 · O atendimento] Aqui no meio está a Luísa. Ela representa a Filial Sul. Se fosse o Carlos que tivesse aberto o chamado, eu trocaria a Luísa pelo Carlos aqui no meio. O grupo continuaria o mesmo.",
      "[11:15 · A cobertura] E aqui embaixo está a relação que resolve a nossa dúvida. O contrato cobre a Filial Sul. Quem trabalha com RDF vai reconhecer uma tripla aí. Sujeito, predicado e objeto.",
      "[11:31 · A solicitação] Repara que as três setas chegam na mesma filial. Nós estamos analisando um único pedido de compensação. Dos três fatos, é a cobertura que me permite concluir que a Filial Sul é a beneficiária."
    ],
    "cue": "Aponte pra Filial Sul enquanto lê as três relações. Troque a pessoa do chamado pra mostrar o que permanece igual.",
    "next": "Agora, eu ainda posso pagar uma multa indevida pra filial certa.",
    "refs": [
      "kg",
      "c2"
    ],
    "speaker": "Glaucia Lemos",
    "support": [
      "[Por que usar nomes?] Aqui nós lemos “Filial Sul”. Por baixo, o serviço usa um identificador estável pra encontrar a filial certa mesmo quando duas empresas usam nomes parecidos.",
      "[Ontologia e grafo] Uma ontologia pode ser representada como grafo. No exemplo, usamos a ontologia pra definir os conceitos e as regras, e o grafo de conhecimento pra registrar os fatos."
    ],
    "sync": [
      0,
      1,
      2
    ],
    "visual": "Três relações chegam à Filial Sul. Só a relação de cobertura permite concluir quem é a beneficiária.",
    "actions": [
      {
        "after": "o que nós chamamos de aresta.",
        "key": "→",
        "effect": "Ligar a Luísa à filial"
      },
      {
        "after": "O grupo continuaria o mesmo.",
        "key": "→",
        "effect": "Ler a relação de cobertura"
      },
      {
        "key": "→",
        "slide": 10,
        "effect": "O que é uma ontologia de contexto?",
        "after": "eu ainda posso pagar uma multa indevida pra filial certa."
      }
    ]
  },
  {
    "id": "semantica",
    "title": "O que é uma ontologia de contexto?",
    "start": 715,
    "seconds": 83,
    "time": "1min23s",
    "speaker": "Glaucia Lemos",
    "cue": "Faça uma pausa depois de “o que eu ponho ali?”. Aponte pra esquerda antes de mostrar o aditivo.",
    "body": [
      "[11:55 · Duas entregas] Eu tenho duas entregas pra mesma filial. Nas duas, nós atrasamos doze dias. A filial abriu mão da multa da primeira e quer receber a da segunda.",
      "[12:09 · O campo no cadastro] Agora, se eu criei um campo “dispensar multa” no cadastro da filial, o que eu ponho ali? Se eu marcar sim, dispenso as duas. Se eu marcar não, posso pagar as duas. E olha ali à esquerda. O contrato continua cobrindo a filial nos dois casos.",
      "[12:33 · O aditivo] Então eu preciso ligar a dispensa à entrega. A filial precisa assinar um aditivo ao contrato, que diz pra qual entrega a dispensa vale e por quanto tempo. Quando eu modelo como essa entrega, o período e a assinatura se relacionam, estou construindo uma ontologia de contexto.",
      "[12:57 · A consulta] O aditivo inclui a primeira entrega. Ela chegou no dia treze, dentro do prazo. Só que a consulta da assinatura deu timeout. Se eu traduzir isso como “não assinou”, posso pagar uma multa que a filial já dispensou."
    ],
    "next": "É por isso que esse pedido vai pra revisão.",
    "support": [
      "[Se perguntarem o que muda na decisão] Com dispensa assinada, vigente e aplicável a essa entrega, não há multa a pagar. Com ausência de dispensa confirmada, o processo ainda verifica a aprovação e as demais condições. Com assinatura incerta, encaminha pra revisão. O contrato continua cobrindo a filial nos três cenários.",
      "[Como implementar] No exemplo de código, a dispensa faz referência ao contrato C9 e à entrega E12. A fonte informa a versão e o estado da dispensa. A função recebe o resultado da verificação de vigência. Ela não lê nem valida a assinatura no PDF.",
      "[O exemplo do artigo] Na CONON, se uma pessoa está em um quarto e o quarto fica em uma casa, as relações de localização permitem inferir que a pessoa está nessa casa. O contrato da filial é uma aplicação didática nossa.",
      "[Referência] Wang, Zhang, Gu e Pung, Ontology Based Context Modeling and Reasoning using OWL, 2004. A ontologia de contexto modela a situação. A janela de contexto da LLM é o espaço que o modelo tem para processar a entrada."
    ],
    "sync": [
      0,
      2,
      3
    ],
    "refs": [
      "conon",
      "owl",
      "context"
    ],
    "visual": "A filial continua coberta. A validade da dispensa depende da entrega, da data e da assinatura.",
    "actions": [
      {
        "after": "O contrato continua cobrindo a filial nos dois casos.",
        "key": "→",
        "effect": "Mostrar a dispensa por aditivo"
      },
      {
        "after": "estou construindo uma ontologia de contexto.",
        "key": "→",
        "effect": "Conferir data e assinatura"
      },
      {
        "key": "→",
        "slide": 11,
        "effect": "Quem autoriza a compensação?",
        "after": "É por isso que esse pedido vai pra revisão."
      }
    ]
  },
  {
    "id": "camadas",
    "title": "Quem autoriza a compensação?",
    "time": "1min22s",
    "start": 798,
    "seconds": 82,
    "body": [
      "[13:18 · A ferramenta] Agora, quem segura esse pagamento? Se vocês abrirem o código que está no repositório, reparem no que o agente passa pra ferramenta. Só o identificador da entrega.",
      "[13:32 · A cláusula] O agente usa o RAG pra explicar pro usuário o que diz a cláusula. Mas quem confere qual versão do contrato vale praquela entrega é o serviço. Aqui a multa só se aplica acima de dez dias.",
      "[13:51 · A contagem] Nesse contrato, nós contamos dias corridos. Era pra chegar dia primeiro, chegou dia treze. Deu doze dias de atraso.",
      "[14:01 · A filial] Aí o serviço confere se a filial da nota é a mesma que o contrato cobre. Bateu. É a Filial Sul.",
      "[14:11 · A decisão] A assinatura continua incerta. Mesmo que eu tenha alçada pra aprovar, o serviço devolve “revisar”. No teste, eu confiro também o saldo. Tem que ficar igual. É daí que vem o nome “neurossimbólica” ali em cima. O modelo neural interpreta o pedido e as regras explícitas do serviço controlam o pagamento."
    ],
    "cue": "Explique o que entra na chamada da ferramenta e termine pelo que aconteceu com o saldo.",
    "next": "Pedro, mostra pra nós como isso funciona no reembolso da Ana?",
    "refs": [
      "rag",
      "metric",
      "neuro"
    ],
    "speaker": "Glaucia Lemos",
    "support": [
      "[Se a plateia perguntar sobre a ordem] A sessão já precisa ter acesso à entrega antes que os dados sejam revelados. O desenho separa responsabilidades. Na função de exemplo, o serviço confere primeiro a permissão de acesso.",
      "[Governança] Se o time de Contratos trocar “dias corridos” por “dias úteis”, precisamos versionar a regra, saber desde quando se aplica e testar entregas que atravessam um fim de semana. Se mudar só a tela de assinatura, a definição de dispensa pode continuar igual.",
      "[Sobre a arquitetura] Essas responsabilidades podem ficar no mesmo serviço. O RAG pode usar busca vetorial, busca por palavras ou consultas a grafos. A camada semântica também pode incluir relações. Cada entrada do desenho indica o que testar.",
      "[Sobre as garantias] Uma busca determinística também pode trazer a versão errada. Repetir a decisão com os mesmos dados e regras ajuda a investigar uma falha. Ainda precisamos conferir a qualidade dos dados e lidar com indisponibilidade e transações entre serviços."
    ],
    "sync": [
      0,
      2,
      3,
      4
    ],
    "visual": "O agente propõe uma compensação. O serviço confere a cláusula, a contagem do atraso, a beneficiária e as condições para autorizar a operação.",
    "actions": [
      {
        "after": "Aqui a multa só se aplica acima de dez dias.",
        "key": "→",
        "effect": "Conferir o cálculo do atraso"
      },
      {
        "after": "Deu doze dias de atraso.",
        "key": "→",
        "effect": "Mostrar a filial coberta"
      },
      {
        "after": "É a Filial Sul.",
        "key": "→",
        "effect": "Mostrar a decisão do serviço"
      },
      {
        "key": "→",
        "slide": 12,
        "effect": "Início do Pedro · Reembolso da Ana",
        "after": "Pedro, mostra pra nós como isso funciona no reembolso da Ana?"
      }
    ]
  },
  {
    "id": "abordagem",
    "refs": [],
    "title": "Abordagem · Pedro Mello",
    "start": 880,
    "seconds": 20,
    "time": "20s",
    "speaker": "Pedro Mello",
    "support": [
      "[Controles] D muda os cenários dos slides 14 e 19. Nos slides 17 e 18, avance com a seta direita para revelar cada etapa do desenho."
    ],
    "cue": "Pedro começa seu bloco com a compra da Ana.",
    "body": [
      "[14:40 · Pedro] Boa noite, pessoal. Eu sou o Pedro Mello. Vamos voltar ao fone da Ana. Ela pode pedir o reembolso pelo chat ou pelo aplicativo. Nos dois canais, o mesmo serviço precisa proteger o saldo."
    ],
    "next": "Vou mostrar onde essa verificação acontece.",
    "visual": "Pedro Mello abre Abordagem e localiza o ponto em que uma ação ainda pode ser interrompida.",
    "actions": [
      {
        "key": "→",
        "slide": 13,
        "effect": "Onde o agente pode alterar o sistema?",
        "after": "Vou mostrar onde essa verificação acontece."
      }
    ]
  },
  {
    "id": "loop",
    "title": "Onde o agente pode alterar o sistema?",
    "start": 900,
    "seconds": 100,
    "time": "1min40s",
    "speaker": "Pedro Mello",
    "cue": "Siga a linha destacada à esquerda e a etapa correspondente à direita.",
    "body": [
      "[15:00 · A mensagem] A Ana escreve “quero devolver o fone do pedido 42”. A aplicação envia essa mensagem pro modelo. Olhem as três primeiras linhas. O modelo pode responder com texto ou pedir uma ferramenta, uma função que a aplicação deixa o agente usar.",
      "[15:22 · O ciclo] Esse pedido aparece como tool_use. Por que o while? Uma ideia que aparece no trabalho ReAct é usar o resultado de uma ação pra decidir o próximo passo. Se a consulta falhar, por exemplo, o caminho muda. Aqui limitamos as tentativas. Vamos seguir uma delas.",
      "[15:46 · Antes da chamada] Aqui no preTool, a aplicação confere se a ferramenta está habilitada e se os campos têm o formato esperado. “Bruno” passa nesse teste. É na linha seguinte que o serviço abre a venda.",
      "[16:03 · A chamada ao serviço] Em serviço.executar, o serviço confere o acesso ao pedido 42. Na venda, encontra a Ana. Na proposta, recebeu o Bruno. Como os identificadores são diferentes, o serviço bloqueia a operação antes de alterar o saldo. O que volta pro modelo?",
      "[16:24 · O retorno] O postTool filtra as informações da resposta. Se o serviço já tivesse creditado o Bruno, corrigir a mensagem do chat não devolveria o dinheiro pra Ana."
    ],
    "next": "Vamos ver isso rodando.",
    "support": [
      "[Referência] Yao e colaboradores, ReAct. O laço é uma ilustração de como o retorno de uma ferramenta orienta a ação seguinte. O pseudocódigo inclui validações da aplicação e não reproduz o protocolo completo do artigo.",
      "[Como ler o exemplo] O código é ilustrativo. Os nomes PreToolUse e PostToolUse vêm da documentação de hooks do Claude Code. Numa implementação, associe cada resultado ao ID da chamada e trate o caso em que o serviço demora ou a resposta se perde. O agente pode usar uma ferramenta de leitura via MCP. A autorização continua no serviço.",
      "[O que significa planejar sem alterar o saldo?] “Sem efeito de negócio antes da validação” quer dizer que o plano ainda não lança créditos. Uma leitura pode gerar logs e ter custo. Um loop com ferramentas, por si só, não prova completude de Turing. Aqui a aplicação limita o número de passos de propósito.",
      "[E se for um workflow?] Se você já conhece a sequência de consultas e decisões, dá pra escrevê-la em código. O agente pode ajudar quando a próxima consulta depende do que a pessoa pediu e do que a ferramenta encontrou. A regra de escrita vale nos dois casos."
    ],
    "sync": [
      0,
      2,
      3,
      4
    ],
    "refs": [
      "agents",
      "react",
      "hooks",
      "mcp"
    ],
    "visual": "À esquerda, o pseudocódigo. À direita, o ciclo entre a LLM, o PreToolUse, o serviço e o PostToolUse. A linha em destaque marca a chamada que pode alterar o saldo.",
    "actions": [
      {
        "after": "Vamos seguir uma delas.",
        "key": "→",
        "effect": "Destacar preTool antes da execução"
      },
      {
        "after": "É na linha seguinte que o serviço abre a venda.",
        "key": "→",
        "effect": "Destacar a chamada ao serviço"
      },
      {
        "after": "O que volta pro modelo?",
        "key": "→",
        "effect": "Destacar postTool e o retorno ao modelo"
      },
      {
        "key": "→",
        "slide": 14,
        "effect": "Três verificações antes do crédito",
        "after": "Vamos ver isso rodando."
      }
    ]
  },
  {
    "id": "simulacao",
    "title": "Três verificações antes do crédito",
    "time": "2min15s",
    "start": 1000,
    "seconds": 135,
    "body": [
      "[16:40 · Bruno] Eu preparei quatro situações pro pedido 42. O código roda no navegador com dados fictícios. Assim consigo repetir o teste sem chamar o modelo nem movimentar dinheiro.",
      "[16:55 · As três linhas] Na primeira linha o agente pediu pra pagar o Bruno. Na segunda, a venda mostra que a Ana comprou o fone. Na terceira, a carteira confirma que o crédito está pendente. O serviço bloqueia o pedido. Até um validador como Zod ou Pydantic precisaria da venda pra detectar essa troca.",
      "[17:21 · O que vai mudar] Vou manter o pedido e o valor. Só vou mudar o destinatário de Bruno pra Ana.",
      "[17:30 · Ana] Agora apareceu “Prosseguir”. A compradora é a Ana e o crédito ainda está pendente. Já posso dizer pra ela que o dinheiro caiu? Ainda não. Até aqui o serviço só confirmou que pode tentar fazer o lançamento.",
      "[17:50 · O dado que vou retirar] O agente vai continuar pedindo pra pagar a Ana, mas eu vou retirar da venda o nome de quem comprou.",
      "[18:01 · Sem comprador] Olhem o campo “Ausente”. Se eu copiar da proposta o nome da Ana e completar a venda, vou comparar a proposta com ela mesma. O serviço pede revisão até conseguir confirmar a compradora em Vendas.",
      "[18:20 · A última situação] Vou trazer de volta a venda da Ana e simular que a loja já fez o reembolso.",
      "[18:29 · Já creditado] Reparem no “Sim” da última linha. O serviço encerra a solicitação porque os cem reais já entraram na carteira. E tem um detalhe interessante. Foi a venda que me disse quem comprou e quanto pagou."
    ],
    "cue": "A demonstração começa em Bruno. Use D pra trocar o cenário e a seta direita só pra sair da demonstração.",
    "next": "Se o serviço já consulta a venda, pra que pedir esses dados ao modelo?",
    "refs": [
      "c1",
      "tools"
    ],
    "speaker": "Pedro Mello",
    "support": [
      "[Onde está o código?] Em js/decisao.js, a função decidir confere o formato e a permissão. Ela distingue venda desatualizada, crédito anterior e destinatário diferente do comprador. A tela organiza os testes por assunto. A função pode sair antes de chegar ao último.",
      "[Sobre os tipos] Dá pra acrescentar validação de domínio em Zod e Pydantic. Pra verificar a relação entre comprador e pedido, o validador precisa consultar o registro da venda ou recebê-lo de uma fonte confiável.",
      "[Se faltar tempo] Mostre Bruno e Ana. Depois, clique direto em Já creditado. A janela de notas acompanha o cenário que você escolher."
    ],
    "sync": [
      0,
      3,
      5,
      7
    ],
    "visual": "Simulação local com quatro cenários. A tecla D muda proposta e evidência. Três verificações aparecem ao lado da decisão.",
    "actions": [
      {
        "after": "Só vou mudar o destinatário de Bruno pra Ana.",
        "key": "D",
        "effect": "Mudar o destinatário pra Ana"
      },
      {
        "after": "…vou retirar da venda o nome de quem comprou.",
        "key": "D",
        "effect": "Retirar o comprador da venda"
      },
      {
        "after": "Vou trazer de volta a venda da Ana e simular que a loja já fez o reembolso.",
        "key": "D",
        "effect": "Mostrar o crédito já registrado"
      },
      {
        "key": "→",
        "slide": 15,
        "effect": "Quais campos a LLM precisa enviar?",
        "after": "Se o serviço já consulta a venda, pra que pedir esses dados ao modelo?"
      }
    ]
  },
  {
    "id": "api",
    "title": "Quais campos a LLM precisa enviar?",
    "time": "17s",
    "start": 1135,
    "seconds": 17,
    "body": [
      "[18:55 · Os três campos] Pra esse reembolso integral, nós podemos tirar da ferramenta o destinatário e o valor. Essas informações já estão na venda. Reparem no único campo que vai ficar."
    ],
    "cue": "Acompanhe o número 42 durante a mudança da função.",
    "next": "É o número do pedido.",
    "refs": [
      "tools",
      "mcp"
    ],
    "speaker": "Pedro Mello",
    "support": [
      "[Contrato da ferramenta] A mesma ideia vale em MCP ou em uma chamada de função. Em avaliarCompensacao(\"E12\"), a entrega identifica o caso. O serviço busca a beneficiária, o valor e a regra aplicável."
    ],
    "sync": [
      0
    ],
    "visual": "O agente propõe três campos para o reembolso integral do pedido 42. Quem deve definir o destinatário e o valor?",
    "actions": [
      {
        "key": "→",
        "slide": 16,
        "effect": "O serviço consulta a venda",
        "after": "É o número do pedido."
      }
    ]
  },
  {
    "id": "contrato",
    "title": "O serviço consulta a venda",
    "time": "1min03s",
    "start": 1152,
    "seconds": 63,
    "body": [
      "[19:12 · O número do pedido] Olha o que aconteceu. O número 42 ficou no mesmo lugar. O agente pede o reembolso, e o serviço confere o acesso, consulta a venda e encontra a Ana e os cem reais. O agente nem tem um campo pra escolher a carteira do Bruno.",
      "[19:34 · A escolha do pedido] Se a Ana abriu a devolução na tela de um pedido específico, o próprio servidor pode preencher até esse número. E se ela só escreveu no chat “quero devolver o fone” e comprou dois? Aí precisamos confirmar qual deles ela quer devolver.",
      "[19:55 · Devolução parcial] Se for uma devolução parcial, eu preciso saber o item e a quantidade. O serviço calcula o valor pelo preço pago."
    ],
    "cue": "Mostre de onde vêm os dois campos que saíram da chamada.",
    "next": "Vamos levar a mesma ideia pro segundo caso. Agora a ferramenta recebe o número da entrega da Filial Sul.",
    "refs": [
      "tools",
      "mcp"
    ],
    "speaker": "Pedro Mello",
    "support": [
      "[Quando tirar até o ID?] Se o contexto autenticado já fixa um único pedido, o servidor pode preencher esse dado. Se houver vários pedidos possíveis, peça esclarecimento e confira a escolha no servidor."
    ],
    "sync": [
      0
    ],
    "visual": "Destinatário e valor saem da chamada. Com solicitarReembolso({ pedido: 42 }), o servidor valida o acesso e consulta a venda.",
    "actions": [
      {
        "key": "→",
        "slide": 17,
        "effect": "O agente já pode pedir o crédito?",
        "after": "Agora a ferramenta recebe o número da entrega da Filial Sul."
      }
    ]
  },
  {
    "id": "estados",
    "title": "O agente já pode pedir o crédito?",
    "start": 1215,
    "seconds": 105,
    "time": "1min45s",
    "speaker": "Pedro Mello",
    "cue": "Os três primeiros caminhos são alternativas. O quarto mostra uma nova tentativa depois do crédito.",
    "body": [
      "[20:15 · O documento da filial] Lembram da entrega que atrasou doze dias? E12 é só o número dela. Aqui o serviço consulta o aditivo. Nós paramos quando a consulta da assinatura falhou. Por isso aparece “Revisão”.",
      "[20:33 · Uma resposta diferente] E se o serviço conseguir consultar o aditivo e confirmar que a filial assinou a dispensa?",
      "[20:43 · Dispensa válida] A multa foi dispensada. Nos dois casos, o saldo da Filial Sul ficou igual. A diferença é que, no primeiro, ainda falta investigar. Aqui o documento está assinado, está em vigor e vale pra essa entrega.",
      "[21:04 · A outra possibilidade] Agora vou simular que a fonte confirmou que não houve dispensa e que a aprovação da multa está em dia.",
      "[21:15 · Autorização] Agora a multa está autorizada. O serviço conferiu quem aprovou, o limite dessa pessoa e a versão da operação. A carteira ainda precisa confirmar o crédito. E se ela gravou, a resposta se perdeu e o agente tentou de novo?",
      "[21:39 · Confirmação da carteira] O serviço encontra o lançamento da primeira tentativa. Por isso aparece REPETIDO. Agora o agente pode informar que o crédito já existe."
    ],
    "next": "Pra ver o risco de pagar duas vezes, vamos voltar à carteira da Ana.",
    "support": [
      "[Código da demonstração] A função testarEntrega, em exemplos/compensacao.js, chama a mesma regra dos testes. Nos três primeiros casos, muda a informação disponível sobre a dispensa. No último, a operação já tem um lançamento. As fontes, a sessão e a confirmação são simuladas. A função de decisão não grava dinheiro.",
      "[Estados adicionais] Em produção, pode haver envio pendente, falha, conciliação ou contestação. Se uma mudança retroativa chegar depois do crédito, a equipe precisa definir como tratar uma eventual correção.",
      "[Quem pode agir?] Confira a permissão de leitura antes de consultar a fonte. A aprovação e a escrita têm suas próprias regras. A identidade vem da sessão autenticada. O nome de um aprovador no texto do modelo não comprova que aquela pessoa autorizou a operação.",
      "[Teste do limite] A cláusula diz mais de dez dias. No décimo dia, a multa ainda não se aplica. Teste dez e onze. Depois, troque a entrega indicada no aditivo ou a data de vigência e confira a decisão."
    ],
    "sync": [
      0,
      2,
      4,
      5
    ],
    "refs": [
      "rbac",
      "abac",
      "prov"
    ],
    "visual": "O serviço avalia a mesma entrega em três situações. No último avanço a carteira já registrou o crédito.",
    "actions": [
      {
        "after": "…aditivo e confirmar que a filial assinou a dispensa?",
        "key": "→",
        "effect": "Mostrar a dispensa válida"
      },
      {
        "after": "…e que a aprovação da multa está em dia.",
        "key": "→",
        "effect": "Mostrar a multa autorizada"
      },
      {
        "after": "E se ela gravou, a resposta se perdeu e o agente tentou de novo?",
        "key": "→",
        "effect": "Exibir a confirmação da carteira"
      },
      {
        "key": "→",
        "slide": 18,
        "effect": "Como evitar dois créditos pelo mesmo pedido?",
        "after": "Pra ver o risco de pagar duas vezes, vamos voltar à carteira da Ana."
      }
    ]
  },
  {
    "id": "repeticao",
    "title": "Como evitar dois créditos pelo mesmo pedido?",
    "time": "1min40s",
    "start": 1320,
    "seconds": 100,
    "body": [
      "[22:00 · Dez horas] Essa é a mesma devolução do fone. Às dez horas, o agente consulta o pedido 42 e recebe “Pendente”. Enquanto espera uma resposta no chat, a Ana abre o aplicativo e pede o reembolso por lá também.",
      "[22:19 · Dez e um] Um minuto depois, o aplicativo credita os cem reais. O agente ainda está usando o resultado das dez horas. Pra ele, o reembolso continua pendente.",
      "[22:32 · Dez e dois] Às dez e dois, a solicitação do agente chega ao serviço. O serviço valida o acesso e consulta a carteira de novo. Quanto vai entrar a mais na conta da Ana?",
      "[22:48 · O retorno] Zero. É isso que nós chamamos de idempotência. Repetir a mesma operação tem o mesmo efeito de executá-la uma vez. Só que, se os dois canais consultarem a carteira antes de qualquer gravação, ambos vão ler “Pendente”. Como eu protejo a escrita?",
      "[23:10 · A regra no banco] Aqui, UNIQUE impede dois créditos integrais pro mesmo pedido. Se a carteira for externa, essa restrição só protege a minha tabela. Eu preciso saber como o provedor reconhece uma repetição. Se ele aceitar uma chave de idempotência, eu uso a mesma chave nas duas tentativas e confiro o resultado."
    ],
    "cue": "Siga os horários à esquerda. O valor que aparece é o acréscimo da segunda tentativa.",
    "next": "Agora a Ana quer saber se o dinheiro caiu.",
    "refs": [
      "sql",
      "idem",
      "caso"
    ],
    "speaker": "Pedro Mello",
    "support": [
      "[Créditos parciais e carteiras externas] Se houver duas devoluções válidas, cada uma precisa de um ID e o serviço precisa controlar o saldo restante. Se outra empresa processa o crédito, a chave única local protege só a tabela local. Verifique como o provedor trata repetições e como consultar o resultado.",
      "[O que foi testado?] Os horários são fictícios. O script SQLite executa duas tentativas em sequência. A disputa entre duas transações simultâneas é uma hipótese adicional.",
      "[Onde conferir?] Em exemplos/verificar.py, pedido_id é a chave primária de creditos. INSERT ... ON CONFLICT (pedido_id) DO NOTHING insere uma linha na primeira tentativa e nenhuma na segunda. O total para a Ana fica em 10.000 centavos, independentemente da frase que o agente enviar."
    ],
    "sync": [
      0,
      1,
      2,
      3,
      4
    ],
    "visual": "Às 10h01, outro canal credita o reembolso. Às 10h02, a proposta do agente chega à carteira. A segunda tentativa acrescenta R$ 0.",
    "actions": [
      {
        "after": "…o aplicativo e pede o reembolso por lá também.",
        "key": "→",
        "effect": "Mostrar o crédito das 10h01"
      },
      {
        "after": "Pra ele, o reembolso continua pendente.",
        "key": "→",
        "effect": "Mostrar a nova tentativa das 10h02"
      },
      {
        "after": "Quanto vai entrar a mais na conta da Ana?",
        "key": "→",
        "effect": "Revelar o retorno da carteira"
      },
      {
        "after": "Como eu protejo a escrita?",
        "key": "→",
        "effect": "Mostrar a restrição UNIQUE"
      },
      {
        "key": "→",
        "slide": 19,
        "effect": "O que o agente pode afirmar?",
        "after": "Agora a Ana quer saber se o dinheiro caiu."
      }
    ]
  },
  {
    "id": "resposta",
    "title": "O que o agente pode afirmar?",
    "start": 1420,
    "seconds": 70,
    "time": "1min10s",
    "speaker": "Pedro Mello",
    "cue": "Fale como se estivesse respondendo à Ana no chat. D alterna as respostas.",
    "body": [
      "[23:40 · Já creditado] Eu diria pra Ana “O crédito do pedido 42 já consta na carteira”. Se o agente responder “acabei de fazer o reembolso”, dá a impressão de que ela recebeu duas vezes. E se a carteira ficar fora do ar?",
      "[23:59 · Sem confirmação] “Ana, ainda não consegui confirmar o crédito.” A carteira pode ter gravado e a resposta ter se perdido. Antes de repetir, eu consulto a mesma operação. Agora vou mostrar o caso em que só a análise do pedido terminou.",
      "[24:18 · Elegível] “O pedido está elegível. Falta a confirmação do crédito.” Dizer que o dinheiro já entrou seria um erro. E se mudar a permissão da sessão?",
      "[24:30 · Sem acesso] “Esta sessão não permite solicitar o reembolso.” O agente encerra a conversa sem revelar o nome de quem comprou nem o saldo da carteira."
    ],
    "next": "Agora vamos voltar ao atraso da Filial Sul. A carteira vai ajudar a testar a regra da multa.",
    "support": [
      "[Como a tela funciona] A função proximoPasso chama preparar com dados de teste. Ela devolve a decisão e uma frase ilustrativa. A equipe pode usar um texto pronto ou pedir à LLM que redija a resposta. Quem confirma se o dinheiro entrou é a carteira.",
      "[Se a resposta se perder] Consulte o estado pelo mesmo ID da operação. Se ainda faltar uma confirmação confiável, interrompa as tentativas e encaminhe para conciliação."
    ],
    "sync": [
      0,
      1,
      2,
      3
    ],
    "refs": [
      "tools",
      "hooks"
    ],
    "visual": "A solicitação vai ao serviço e o resultado volta ao agente. A rota determina qual resposta tem respaldo. D alterna os cenários.",
    "actions": [
      {
        "after": "E se a carteira ficar fora do ar?",
        "key": "D",
        "effect": "Mudar para Sem confirmação"
      },
      {
        "after": "Agora vou mostrar o caso em que só a análise do pedido terminou.",
        "key": "D",
        "effect": "Mudar para Elegível"
      },
      {
        "after": "E se mudar a permissão da sessão?",
        "key": "D",
        "effect": "Mudar para Sem acesso"
      },
      {
        "key": "→",
        "slide": 20,
        "effect": "Podemos creditar a multa?",
        "after": "A carteira vai ajudar a testar a regra da multa."
      }
    ]
  },
  {
    "id": "testes",
    "title": "Podemos creditar a multa?",
    "time": "1min50s",
    "start": 1490,
    "seconds": 110,
    "body": [
      "[24:50 · O caso inicial] Lembram da entrega da Filial Sul? Foram doze dias de atraso. Passou dos dez do contrato. A Luísa abriu o chamado, a filial não abriu mão da multa e a aprovação é válida. O dinheiro ainda não entrou. Então o serviço autoriza o crédito.",
      "[25:11 · Como comparar] Vou voltar sempre a esse caso da esquerda. Primeiro, vou trocar só quem abriu o chamado.",
      "[25:19 · Quem pediu] Um colega abriu o chamado no lugar da Luísa. O contrato continua cobrindo a Filial Sul. Por isso o crédito continua autorizado. Agora volto ao caso inicial e mudo só a dispensa.",
      "[25:34 · A dispensa] Dessa vez a filial assinou um documento abrindo mão da multa por essa entrega. O fornecedor já não deve a multa. Agora volto ao caso sem dispensa. Vou mudar só quem aprovou.",
      "[25:50 · A aprovação] A pessoa que aprovou só pode liberar créditos pra outra filial. Aqui a multa continua devida. O que falta é uma aprovação válida pra Filial Sul. No último teste, a aprovação está certa. Vou mudar só o registro da carteira.",
      "[26:09 · O que ficou gravado] A carteira já registrou o crédito. Quanto deve entrar a mais? Zero. Nos três últimos testes, eu espero zero créditos novos. Se eu olhar só o saldo, não sei qual regra funcionou. Por isso confiro o motivo da decisão e a quantidade de lançamentos na carteira."
    ],
    "cue": "A coluna da esquerda fica como referência. Cada avanço mostra um teste independente. A faixa amarela indica o único dado que mudou.",
    "next": "Agora o Alexandre vai mostrar como duas equipes podem usar regras diferentes pra mesma entrega. Com vocês, Alexandre Nascimento.",
    "refs": [
      "caso",
      "prov",
      "rbac"
    ],
    "speaker": "Pedro Mello",
    "support": [
      "[Como reproduzir] Os quatro testes partem da mesma entrega. Voltar ao caso inicial significa que uma mudança não se acumula com a seguinte. O código simula os fatos e calcula a decisão. A carteira não é alterada.",
      "[Por que verificar o motivo?] Um serviço que recusa todos os pedidos também impede créditos em duplicidade. O primeiro teste precisa continuar autorizando. Nos outros, diferencie dispensa válida, permissão insuficiente e lançamento anterior.",
      "[Auditoria] Registre a versão da regra, as referências das fontes, o responsável pela aprovação, o resultado e o identificador do lançamento, quando houver. Preserve os dados pessoais."
    ],
    "sync": [
      0,
      2,
      3,
      4,
      5
    ],
    "visual": "A entrega atrasou doze dias. O serviço compara quatro variações independentes do mesmo caso e informa se pode autorizar um novo crédito.",
    "actions": [
      {
        "after": "Primeiro, vou trocar só quem abriu o chamado.",
        "key": "→",
        "effect": "Trocar somente quem abriu o chamado"
      },
      {
        "after": "Agora volto ao caso inicial e mudo só a dispensa.",
        "key": "→",
        "effect": "Aplicar a dispensa assinada"
      },
      {
        "after": "Vou mudar só quem aprovou.",
        "key": "→",
        "effect": "Testar a permissão de quem aprovou"
      },
      {
        "after": "Vou mudar só o registro da carteira.",
        "key": "→",
        "effect": "Conferir se a carteira já fez o crédito"
      },
      {
        "key": "→",
        "slide": 21,
        "effect": "Início do Alexandre · Regras compartilhadas",
        "after": "Com vocês, Alexandre Nascimento."
      }
    ]
  },
  {
    "id": "conclusao",
    "refs": [],
    "title": "Conclusão · Alexandre Nascimento",
    "start": 1600,
    "seconds": 25,
    "time": "25s",
    "speaker": "Alexandre Nascimento",
    "support": [
      "[Tempo] O exemplo do Financeiro começa às 30:55. O fechamento sobre a Olív-IA começa às 35:40. O agradecimento fica com o Alexandre."
    ],
    "cue": "Alexandre abre o bloco de arquitetura com o exemplo da filial.",
    "body": [
      "[26:40 · Alexandre] Boa noite, pessoal. Eu sou o Alexandre Nascimento. Até aqui, quem recebeu a fatura foi a própria Filial Sul. E se amanhã o Grupo Ipê decidir que as faturas de todas as filiais vão sair em nome da matriz?"
    ],
    "next": "Uma mudança dessas revela qual regra cada equipe está usando.",
    "visual": "Alexandre Nascimento assume a conclusão e discute quando formalizar o conhecimento usado pelo agente.",
    "actions": [
      {
        "key": "→",
        "slide": 22,
        "effect": "Todo agente precisa de uma ontologia formal?",
        "after": "Uma mudança dessas revela qual regra cada equipe está usando."
      }
    ]
  },
  {
    "id": "escolha",
    "title": "Todo agente precisa de uma ontologia formal?",
    "time": "1min35s",
    "start": 1625,
    "seconds": 95,
    "body": [
      "[27:05 · Por onde começar] Todo agente precisa de uma ontologia formal? Não. No guia de Noy e McGuinness, uma sugestão é anotar que pergunta o sistema precisa responder. “Quem comprou o fone?” Uma consulta à venda resolve. Agora olhem a Filial Sul.",
      "[27:26 · Duas equipes] Eu pergunto ao Financeiro quem deve receber a multa. A equipe olha a fatura e responde “Filial Sul”. Faço a mesma pergunta pra equipe de Contratos. Eles leem a cláusula de cobertura e também respondem “Filial Sul”.",
      "[27:47 · Uma mudança] Agora o Grupo Ipê centraliza a cobrança na matriz. O Financeiro passa a responder “matriz”. E Contratos continua dizendo “Filial Sul”. Como é que as equipes, que sempre concordaram, começaram a divergir?",
      "[28:04 · A definição comum] Uma equipe conferia quem recebeu a fatura. A outra, quem o contrato cobre. A Filial Sul continua sendo a beneficiária. Neste exemplo, a divergência pede revisão antes de pagar. Se várias aplicações precisam resolver essa mesma dúvida, vale formalizar a definição com as equipes e testar se todas aplicam a mesma regra."
    ],
    "cue": "Compare os dois desenhos. A fatura muda e o contrato permanece igual.",
    "next": "Será que, pra fazer essa consulta, nós precisamos copiar todos os dados?",
    "refs": [
      "ddd",
      "noy"
    ],
    "speaker": "Alexandre Nascimento",
    "support": [
      "[O que pesa na decisão] Considere quem consome esses dados, com que frequência a regra muda, o custo de errar, o tempo de resposta esperado e quem pode manter os mapeamentos. Só contar quantos sistemas existem diz pouco.",
      "[Perguntas de competência] Noy e McGuinness, em Ontology Development 101, usam perguntas de competência para definir o escopo de uma ontologia e verificar o que ela permite responder.",
      "[Outro exemplo] Para Vendas, cliente ativo pode ser um grupo que comprou recentemente. Para Projetos, pode ser uma filial com entrega em andamento. A descrição da ferramenta precisa deixar claro qual pergunta ela responde."
    ],
    "visual": "Uma consulta direta identifica o comprador à esquerda. À direita, CRM, ERP e Contratos referem-se à mesma filial.",
    "actions": [
      {
        "key": "→",
        "slide": 23,
        "effect": "É preciso mover todos os dados?",
        "after": "Será que, pra fazer essa consulta, nós precisamos copiar todos os dados?"
      }
    ]
  },
  {
    "id": "virtual",
    "title": "É preciso mover todos os dados?",
    "start": 1720,
    "seconds": 135,
    "time": "2min15s",
    "speaker": "Alexandre Nascimento",
    "cue": "Percorra a ferramenta, a seta do protocolo e o serviço. Retome a mudança na fatura.",
    "body": [
      "[28:40 · A consulta] Os dados podem continuar nos sistemas de origem. Olhem a função consultarCobertura. O agente informa o número da entrega da Filial Sul. É esse E12 que vocês já viram no código. O serviço precisa descobrir qual filial o contrato cobre.",
      "[29:00 · MCP] Primeiro aparece o MCP, de Model Context Protocol. É um protocolo que permite que uma aplicação descubra quais ferramentas um servidor oferece e como chamá-las. Nesse exemplo, a aplicação descobre que pode consultar a cobertura enviando o identificador da entrega.",
      "[29:21 · Grafo virtual] Olhem agora dentro do serviço. O que é um grafo virtual? É uma forma de consultar os dados como uma rede de relações, mantendo os registros nas tabelas de origem. É o que ferramentas como o Ontop permitem fazer. A entrega leva ao contrato e o contrato leva à filial.",
      "[29:46 · O caminho entre tabelas] Eu encontro o contrato na tabela de entregas. Daí faço um JOIN com a tabela de coberturas pelo identificador do contrato. É assim que eu encontro a filial. E se eu precisar acelerar a consulta, que informação eu poderia manter numa cópia?",
      "[30:08 · Uma cópia de ontem] Eu poderia guardar uma cópia da lista de filiais com a data e a versão. Mas imaginem que a filial assinou a dispensa há cinco minutos. Uma cópia de ontem ainda mostraria a multa como devida. Por isso eu consulto a assinatura e o crédito na origem.",
      "[30:32 · O teste da fatura] E pra testar essa consulta, eu repito a troca da fatura pra matriz. Se o sistema devolver a matriz como beneficiária, vou conferir a tabela que entrou no JOIN. A cobertura ainda vem do contrato."
    ],
    "next": "Vamos olhar a mesma entrega pelos olhos da diretoria da filial.",
    "support": [
      "[Um grafo virtual na prática] O Ontop permite consultar dados relacionais como grafo. O MCP leva a chamada à ferramenta. O serviço define as fontes, o significado das relações e as permissões.",
      "[Se a fonte ficar indisponível] Uma cópia anterior pode servir pra consulta quando a data está clara. Antes de autorizar um crédito, o serviço precisa validar o estado e a versão da regra."
    ],
    "sync": [
      0,
      4,
      5
    ],
    "refs": [
      "ontop",
      "mcp",
      "schema",
      "prov"
    ],
    "visual": "O agente chama a ferramenta via MCP. O serviço combina uma cópia versionada com informações consultadas na origem.",
    "actions": [
      {
        "after": "…a consulta, que informação eu poderia manter numa cópia?",
        "key": "→",
        "effect": "Comparar a cópia com a consulta na origem"
      },
      {
        "after": "Por isso eu consulto a assinatura e o crédito na origem.",
        "key": "→",
        "effect": "Revelar a origem da cobertura"
      },
      {
        "key": "→",
        "slide": 24,
        "effect": "O que comprova uma despesa?",
        "after": "Vamos olhar a mesma entrega pelos olhos da diretoria da filial."
      }
    ]
  },
  {
    "id": "qwantyco",
    "title": "O que comprova uma despesa?",
    "time": "1min35s",
    "start": 1855,
    "seconds": 95,
    "body": [
      "[30:55 · Uma pergunta da diretoria] Agora imaginem a diretoria olhando pro orçamento do trimestre. A Filial Sul teve uma entrega atrasada. Quanto esse atraso custou? Eu trouxe essa pergunta porque ela aparece, de forma parecida, no site da Qwantyco.",
      "[31:13 · Onde procurar] Nesse cenário a filial abriu mão da multa. Então o fornecedor não precisa pagá-la. Mas a filial pode ter precisado contratar um frete emergencial pra manter a operação. Vamos ver o que o Financeiro encontrou.",
      "[31:31 · Uma pista] Reparem como a pergunta mudou. Antes nós queríamos saber se o fornecedor devia pagar a multa. Agora queremos saber quanto a filial gastou com o atraso. O Financeiro encontrou um documento.",
      "[31:48 · O documento] Oitocentos reais. Dá vontade de responder que o atraso custou oitocentos reais, né? Só que olhem a palavra logo abaixo do valor. Cotação. É o preço que alguém ofereceu pelo frete. E o que ficou registrado como despesa?",
      "[32:08 · O que está confirmado] Com esse documento, eu só consigo confirmar a oferta. Pra afirmar quanto foi gasto, preciso consultar o lançamento financeiro. Guardem essa cotação porque nós vamos voltar a ela no final."
    ],
    "cue": "Diferencie a multa dispensada do custo de um possível frete. A cotação é fictícia.",
    "next": "Essa diferença entre uma proposta e uma confirmação também aparece no deploy.",
    "refs": [
      "empresa"
    ],
    "speaker": "Alexandre Nascimento",
    "support": [
      "[Origem] A pergunta sobre custo de atrasos no orçamento é inspirada no site da Qwantyco. O Grupo Ipê, a entrega e o frete de oitocentos reais são fictícios.",
      "[Regra do exemplo] Uma cotação registra o preço oferecido. Neste exemplo, o lançamento financeiro comprova a despesa. A confirmação de pagamento é uma verificação separada."
    ],
    "sync": [
      0,
      2,
      3,
      4
    ],
    "visual": "A diretoria pergunta o custo do atraso. O único documento disponível é uma cotação de R$ 800.",
    "actions": [
      {
        "after": "Vamos ver o que o Financeiro encontrou.",
        "key": "→",
        "effect": "Mostrar a pergunta da diretoria"
      },
      {
        "after": "O Financeiro encontrou um documento.",
        "key": "→",
        "effect": "Apresentar a cotação de R$ 800"
      },
      {
        "after": "E o que ficou registrado como despesa?",
        "key": "→",
        "effect": "Distinguir cotação de despesa"
      },
      {
        "key": "→",
        "slide": 25,
        "effect": "O agente pode publicar o commit B?",
        "after": "Essa diferença entre uma proposta e uma confirmação também aparece no deploy."
      }
    ]
  },
  {
    "id": "referencias",
    "title": "O agente pode publicar o commit B?",
    "time": "1min20s",
    "start": 1950,
    "seconds": 80,
    "body": [
      "[32:30 · O pull request] Imaginem que a Marina revisou um pull request e aprovou o commit A. Depois entrou mais uma alteração nesse mesmo pull request. Agora o agente recebeu a tarefa de publicar o commit B. A regra dessa equipe exige aprovação pra cada versão.",
      "[32:50 · Uma pergunta incompleta] Se o agente consultar se existe uma aprovação nesse pull request, a resposta vai ser sim. Mas qual é a pergunta que o serviço de deploy precisa fazer?",
      "[33:03 · A relação certa] Qual commit a Marina aprovou? Ela aprovou o A. Qual commit o agente quer publicar? O B. É o mesmo raciocínio do pedido da Ana. Existe um registro, mas nós precisamos saber a que ele se refere.",
      "[33:21 · A comparação] O SHA identifica o commit. Aqui a comparação dá falso, então o deploy para e a equipe precisa revisar o B. E tem uma pegadinha nesse teste. Se os dois identificadores estiverem ausentes, a comparação pode dar verdadeiro. Primeiro eu verifico se os dois existem. Depois eu comparo."
    ],
    "cue": "Compare o que a Marina aprovou com o que o agente recebeu para publicar.",
    "next": "Pra fechar a revisão de código, vamos voltar ao pedido 42 da Ana.",
    "refs": [
      "c1",
      "c2"
    ],
    "speaker": "Alexandre Nascimento",
    "support": [
      "[O que a equipe aprova?] O exemplo exige aprovação do commit. Há equipes que aprovam um diff, uma versão do PR ou um artefato gerado por uma fila de merge. Confira se a aprovação existe, é válida e se refere ao que será publicado. Dois SHAs ausentes também podem ser iguais.",
      "[Se o deploy usa uma imagem] Confira se o commit aprovado corresponde ao build que produziu a imagem e se o digest é o da imagem que vai para produção."
    ],
    "sync": [
      0,
      2,
      3
    ],
    "visual": "Os três palestrantes aparecem juntos. A aprovação está em A e o candidato é B. O teste compara os dois SHAs.",
    "actions": [
      {
        "after": "Mas qual é a pergunta que o serviço de deploy precisa fazer?",
        "key": "→",
        "effect": "Revelar a pergunta sobre a aprovação"
      },
      {
        "after": "Existe um registro, mas nós precisamos saber a que ele se refere.",
        "key": "→",
        "effect": "Mostrar a comparação dos dois SHAs"
      },
      {
        "key": "→",
        "slide": 26,
        "effect": "Quem recebe os R$ 100?",
        "after": "Pra fechar a revisão de código, vamos voltar ao pedido 42 da Ana."
      }
    ]
  },
  {
    "id": "revisao",
    "title": "Quem recebe os R$ 100?",
    "start": 2030,
    "seconds": 110,
    "time": "1min50s",
    "speaker": "Alexandre Nascimento",
    "cue": "Faça as duas trocas uma de cada vez. O destino acompanha quem comprou o fone.",
    "body": [
      "[33:50 · De volta ao fone] Olha o nosso fone de novo. No começo, a Glaucia mostrou uma proposta que mandava o dinheiro pro Bruno. Agora o serviço consulta a venda e escolhe a Ana. A resposta está certa. Mas como eu descubro se o serviço chegou a ela pelo motivo certo?",
      "[34:14 · Primeiro teste] Vou mudar um único dado. A Ana continua sendo a compradora. A Bia assume o atendimento no lugar do Bruno.",
      "[34:24 · O destino se mantém] Olhem aqui à direita. Os cem reais continuam indo pra Ana. Até aí, tudo certo. Agora imaginem que um desenvolvedor escreveu uma função que sempre devolve o nome “Ana”. Essa função também passaria no primeiro teste. Por isso nós precisamos de um segundo.",
      "[34:46 · Segundo teste] Vou manter a Bia no atendimento e preparar uma venda de teste em que a Clara comprou o fone.",
      "[34:55 · O destino muda] Agora apareceu Clara. Se o sistema continuasse devolvendo Ana, nós teríamos encontrado um erro. A troca da atendente preservou o destino. Já a troca da compradora mudou pra quem o dinheiro deve ir.",
      "[35:12 · O resultado] A regra da loja virou dois testes. O crédito acompanha quem comprou o fone. Nós usamos vendas de teste, sempre antes do primeiro crédito. Depois que o dinheiro já entrou na carteira, qualquer correção precisa de um processo próprio."
    ],
    "next": "Então, depois de tudo que nós vimos, qual é o papel do modelo nessa decisão?",
    "support": [
      "[Como funciona] Cada etapa chama preparar com uma venda de teste ainda sem crédito. Os resultados esperados são Ana, Ana e Clara. Se o dinheiro já tivesse entrado na carteira, uma troca de compradora exigiria outro processo, com contestação e eventual correção.",
      "[Outro teste de deploy] Se a equipe aprova um commit, mudar o título do PR preserva a aprovação. Quando o SHA muda, o serviço precisa conferir a nova versão.",
      "[Código] Os exemplos e as leituras estão no repositório da palestra. No encerramento, o link do material fica ao lado do contato da Qwantyco."
    ],
    "refs": [
      "caso",
      "tools"
    ],
    "visual": "O fone vermelho e prata volta ao lado do teste do pedido 42. Troque quem atendeu e, depois, quem comprou. A função recalcula o destino do crédito a cada mudança.",
    "sync": [
      0,
      2,
      4,
      5
    ],
    "actions": [
      {
        "after": "A Bia assume o atendimento no lugar do Bruno.",
        "key": "→",
        "effect": "Trocar Bruno por Bia no atendimento"
      },
      {
        "after": "…de teste em que a Clara comprou o fone.",
        "key": "→",
        "effect": "Trocar Ana por Clara na compra"
      },
      {
        "after": "Já a troca da compradora mudou pra quem o dinheiro deve ir.",
        "key": "→",
        "effect": "Revelar a regra do reembolso"
      },
      {
        "key": "→",
        "slide": 27,
        "effect": "O modelo conhece a regra da loja?",
        "after": "Então, depois de tudo que nós vimos, qual é o papel do modelo nessa decisão?"
      }
    ]
  },
  {
    "id": "modelo",
    "seconds": 55,
    "speaker": "Alexandre Nascimento",
    "title": "O modelo conhece a regra da loja?",
    "cue": "Retome o pedido 42. Apresente o modelo, a busca e a validação na ordem em que aparecem.",
    "visual": "Uma mensagem da Ana é interpretada pelo modelo. A busca recupera a política e a venda confirma quem comprou.",
    "next": "É esse trabalho de entender a operação que nós fazemos na Qwantyco.",
    "refs": [
      "rag",
      "tools"
    ],
    "body": [
      "[35:40 · O modelo] A Ana escreve “quero meu dinheiro de volta”. Um modelo de fronteira da OpenAI ou da Anthropic pode reconhecer um pedido de reembolso. Só de chamar a API, ele conhece a política da loja? Não. Nós precisamos dar acesso à regra que vale pra essa compra.",
      "[36:02 · A busca] “Ah, Alexandre, mas eu vou usar RAG.” Ótimo. A busca trouxe a política certa. O crédito vai pra quem comprou. Só que essa frase ainda não identifica a compradora.",
      "[36:16 · A empresa] A aplicação pode buscar a venda também. Aí aparece a Ana. E antes de mexer no saldo, o serviço verifica a permissão e se o dinheiro já voltou."
    ],
    "support": [
      "[Precisão técnica] Uma aplicação com RAG também pode consultar a venda se houver integração autorizada. A política recuperada, por si só, não garante acesso ao pedido ou autorização para a escrita. O exemplo não compara a qualidade dos modelos."
    ],
    "sync": [
      0,
      1,
      2
    ],
    "start": 2140,
    "time": "55s",
    "actions": [
      {
        "after": "Nós precisamos dar acesso à regra que vale pra essa compra.",
        "key": "→",
        "effect": "Revelar a regra recuperada pelo RAG"
      },
      {
        "after": "Só que essa frase ainda não identifica a compradora.",
        "key": "→",
        "effect": "Mostrar o que a venda comprova"
      },
      {
        "key": "→",
        "slide": 28,
        "effect": "O que é a Olív-IA?",
        "after": "É esse trabalho de entender a operação que nós fazemos na Qwantyco."
      }
    ]
  },
  {
    "id": "olivia",
    "seconds": 80,
    "speaker": "Alexandre Nascimento",
    "title": "O que é a Olív-IA?",
    "cue": "A imagem entra sozinha durante a primeira frase. Avance quando chegar à pergunta sobre o custo.",
    "visual": "A arte oficial da Olív-IA acompanha a definição de IA corporativa personalizada e o controle de acesso.",
    "next": "O exemplo é o de contas a pagar que está no nosso site.",
    "refs": [
      "empresa",
      "implantacao"
    ],
    "body": [
      "[36:35 · A definição] Então, o que é a Olív-IA? É a inteligência artificial corporativa da Qwantyco. Ela usa um modelo próprio. Nós treinamos e configuramos a Olív-IA com o conhecimento que a empresa autoriza, a linguagem das equipes e as regras dos processos que ela vai apoiar.",
      "[36:56 · IA soberana] E por que nós falamos em IA soberana? Cada cliente tem uma instância em servidor dedicado. A empresa controla onde os dados são armazenados e processados, quem pode consultar cada fonte e quais ações exigem aprovação humana. Eu posso, por exemplo, consultar um pagamento sem ter autorização pra liberar o dinheiro. E como a empresa planeja o custo desse uso?",
      "[37:25 · Como funciona a cobrança] A Qwantyco chama esse modelo de cobrança de Token Free. A empresa contrata capacidade, com condições de expansão definidas em contrato. Ela não paga uma tarifa por token ou por requisição.",
      "[37:40 · De volta ao frete] Agora vamos voltar à cotação de oitocentos reais. Vou mostrar onde a Olív-IA entra no trabalho do Financeiro."
    ],
    "support": [
      "[Escopo] Segundo a Qwantyco, as integrações dependem do projeto e das interfaces disponíveis. Os dados da organização não são usados para treinar modelos públicos. O controle das fontes ajuda a reduzir erros, mas as respostas precisam ser avaliadas.",
      "[Informações públicas] O site descreve o modelo proprietário, a personalização, os controles de acesso e o servidor dedicado. Nenhum detalhe interno da implementação é necessário."
    ],
    "sync": [
      0,
      2
    ],
    "start": 2195,
    "time": "1min20s",
    "actions": [
      {
        "after": "E como a empresa planeja o custo desse uso?",
        "key": "→",
        "effect": "Mostrar como funciona a cobrança Token Free"
      },
      {
        "key": "→",
        "slide": 29,
        "effect": "Contas a pagar com a Olív-IA",
        "after": "O exemplo é o de contas a pagar que está no nosso site."
      }
    ]
  },
  {
    "id": "diagnostico",
    "seconds": 110,
    "speaker": "Alexandre Nascimento",
    "title": "Contas a pagar com a Olív-IA",
    "cue": "Siga as cinco etapas. A cada avanço, mude apenas a etapa do processo. O exemplo do site foi adaptado ao frete fictício da Filial Sul.",
    "visual": "O diagnóstico e a revisão do trabalho vêm antes da personalização. O exemplo aproxima pedido, nota, recebimento e aprovação humana.",
    "next": "É por isso que a primeira conversa é sobre o processo.",
    "refs": [
      "implantacao"
    ],
    "body": [
      "[37:55 · 1 · Diagnóstico] Lembram do frete da Filial Sul? Imaginem que agora chegou a nota fiscal. Uma pessoa do Financeiro copia os dados da nota, abre outro sistema pra conferir o pedido e procura a confirmação de que o frete foi realizado. É aí que começa o assessment, o diagnóstico. Nós acompanhamos esse trabalho e medimos quanto tempo a equipe leva hoje.",
      "[38:24 · 2 · Revisão do processo] Se eu automatizar essas tarefas do jeito que estão, corro o risco de automatizar o retrabalho. Então nós definimos a prioridade com a equipe. Dá pra juntar a nota, o pedido e o recebimento numa única conferência?",
      "[38:42 · 3 · Personalização] Dá. E lembram da ontologia? A cotação de oitocentos reais é uma oferta. O pedido registra o que foi contratado. O recebimento confirma que o serviço foi prestado. Nós configuramos a Olív-IA com essas definições e com as regras da empresa.",
      "[39:03 · 4 · Integração e validação] Agora lembrem das setas do grafo. Esta nota se refere a qual pedido? O recebimento confirma o serviço desse mesmo pedido? Com os sistemas integrados, nós testamos uma exceção. A nota chegou, mas falta o recebimento. A Olív-IA aponta a pendência. Nesse fluxo, uma pessoa autoriza o pagamento.",
      "[39:26 · 5 · Acompanhamento] Depois, nós comparamos com o ponto de partida. Quanto tempo leva a conferência agora? Quantas notas voltam pra correção? É assim que a equipe mede o resultado."
    ],
    "support": [
      "[Exemplo do site] No exemplo de contas a pagar, a Olív-IA organiza notas, cruza dados, prepara o contexto para a aprovação humana e acompanha prazos. O frete, a filial e a pendência são uma adaptação didática. Não há resultado numérico atribuído a um cliente.",
      "[Assessment] O diagnóstico identifica o processo prioritário e os resultados esperados. A equipe revê responsabilidades, dependências e critérios de autorização. Só então personaliza, integra, valida e acompanha indicadores."
    ],
    "sync": [
      0,
      1,
      2,
      3,
      4
    ],
    "start": 2275,
    "time": "1min50s",
    "actions": [
      {
        "after": "Nós acompanhamos esse trabalho e medimos quanto tempo a equipe leva hoje.",
        "key": "→",
        "effect": "Reunir as conferências num único fluxo"
      },
      {
        "after": "Dá pra juntar a nota, o pedido e o recebimento numa única conferência?",
        "key": "→",
        "effect": "Distinguir cotação, pedido e recebimento"
      },
      {
        "after": "Nós configuramos a Olív-IA com essas definições e com as regras da empresa.",
        "key": "→",
        "effect": "Mostrar o limite da automação"
      },
      {
        "after": "Nesse fluxo, uma pessoa autoriza o pagamento.",
        "key": "→",
        "effect": "Comparar tempo e retrabalho"
      },
      {
        "key": "→",
        "slide": 30,
        "effect": "Como falar com a Qwantyco?",
        "after": "É por isso que a primeira conversa é sobre o processo."
      }
    ]
  },
  {
    "id": "contato",
    "seconds": 40,
    "speaker": "Alexandre Nascimento",
    "title": "Como falar com a Qwantyco?",
    "cue": "Deixe o QR code à vista. Ele abre o formulário oficial da Qwantyco. O endereço também é clicável.",
    "visual": "Convite para conversar com a Qwantyco sobre a Olív-IA com link e QR code para o formulário oficial.",
    "next": "O contato vai continuar na tela.",
    "refs": [
      "empresa",
      "contato"
    ],
    "body": [
      "[39:45 · Um ponto de partida] Se vocês quiserem conhecer a Olív-IA, eu deixo um convite. Tragam um processo em que o time precise abrir dois ou três sistemas pra tomar uma decisão. Pode ser em Compras, no atendimento ou em qualquer outra área.",
      "[40:06 · O contato] Pelo QR code ou pelo endereço na tela, vocês chegam à equipe da Qwantyco. Contem onde o trabalho costuma parar. Nós podemos avaliar juntos onde a Olív-IA faz sentido."
    ],
    "support": [
      "[Para o primeiro contato] A página oficial de contato recebe o nome, a empresa e o motivo do contato. A equipe direciona a conversa conforme a necessidade apresentada.",
      "[Privacidade] Para o primeiro contato, basta descrever o processo de forma geral, sem enviar contratos ou dados de clientes."
    ],
    "start": 2385,
    "time": "40s",
    "actions": [
      {
        "key": "→",
        "slide": 31,
        "effect": "Obrigado, Tech Leads Club!",
        "after": "O contato vai continuar na tela."
      }
    ]
  },
  {
    "id": "obrigado",
    "seconds": 15,
    "speaker": "Alexandre Nascimento",
    "title": "Obrigado, Tech Leads Club!",
    "cue": "Alexandre encerra em nome dos três. O QR code continua disponível.",
    "visual": "Agradecimento com os três palestrantes, o contato da Qwantyco e o material técnico da palestra.",
    "next": "Em nome de nós três, muito obrigado, Tech Leads Club!",
    "refs": [
      "empresa",
      "contato"
    ],
    "body": [
      "[40:25 · Alexandre] Pra Ana, o que importa é que os cem reais voltem pra carteira certa, uma única vez."
    ],
    "support": [
      "[Encerramento] O link da apresentação leva ao código e às referências. As respostas extras ficam disponíveis no painel para consulta, caso surja alguma pergunta."
    ],
    "questions": [
      "[Glaucia · Pra que o agente precisa de significado e contexto?] Eu fiz duas perguntas diferentes. Quem ia receber? Quem tinha comprado? “Destinatário” e “comprador” têm significados diferentes. O contexto aparece quando nós olhamos os detalhes daquela compra. Que pedido é esse? Qual é a venda? O dinheiro já voltou? Dá pra acertar o nome da Ana e ainda errar pagando duas vezes.",
      "[Glaucia · Qual é a diferença entre ontologia e grafo de conhecimento?] Na ontologia nós definimos o que significa um contrato cobrir uma filial. No grafo, registramos que o contrato do Grupo Ipê cobre a Filial Sul. Se a cobertura mudar, o fato pode mudar sem alterar a definição.",
      "[Glaucia · O que é uma ontologia de grafo?] Essa expressão pode indicar uma ontologia sobre grafos ou uma ontologia representada na forma de grafo. No nosso desenho, o que nós mostramos foi um grafo de conhecimento com fatos sobre o grupo, a filial e a Luísa.",
      "[Glaucia · Uma ontologia de contexto também tem semântica?] Tem, sim. Contexto é o que eu escolhi descrever. Por exemplo, em que período a dispensa vale e pra qual entrega. Semântica é o significado dessas relações. Nós podemos descrever a cobertura da filial e a vigência do aditivo no mesmo modelo.",
      "[Glaucia · Quando o RAG resolve?] Se eu perguntar “qual é a política de reembolso?”, localizar a versão em vigor e mostrar o trecho certo pode resolver. Agora, se eu disser “devolve os meus cem reais”, nós acabamos de ver tudo o que o serviço precisa conferir antes de fazer isso.",
      "[Glaucia · E o histórico da conversa?] Ajuda bastante. Se a Ana escreveu “quero devolver aquele fone”, a mensagem anterior pode explicar qual é o fone. Mas se ela comentou duas compras, eu confirmaria qual delas. E a permissão pra mexer naquele pedido eu confiro na hora da operação.",
      "[Glaucia · Onde entra o GraphRAG?] É uma forma de usar um grafo na busca que dá contexto ao modelo. Eu poderia começar no atendimento, seguir a ligação com o pedido e chegar à venda. Se eu já sei que é o pedido 42 e tenho uma consulta direta, eu começaria com essa consulta.",
      "[Pedro · Como a ontologia chega ao agente?] Uma opção é pela ferramenta. Quando nós criamos a ferramenta consultarCobertura, já definimos qual relação aquela ferramenta consulta. O agente passa a entrega e o serviço segue o vínculo com o contrato e a filial. O agente pode usar o resultado sem receber uma cópia de todas as tabelas.",
      "[Pedro · Preciso mesmo de um agente?] Pra executar a regra de reembolso, eu escreveria uma função. O agente pode ser útil na conversa. Ele pode identificar quando falta o número do pedido e pedir esse dado. Se todos os passos da tarefa já estão definidos, eu testaria primeiro um fluxo fixo.",
      "[Pedro · Dá pra validar com JSON Schema, Zod ou Pydantic?] Dá pra conferir o formato com essas ferramentas. E dá pra combinar isso com uma validação de negócio. Pra comparar Bruno e Ana eu preciso trazer a venda de algum lugar confiável. Minha pergunta na revisão seria “onde vocês consultam a venda e o que fazem se a consulta falhar?”.",
      "[Pedro · Se a busca acertou, por que conferir de novo?] Vamos supor que o modelo recebeu a venda da Ana, mas pediu pra pagar o Bruno. A busca passou no teste. O serviço precisa recusar essa proposta. Por isso eu testo separadamente o que chegou ao modelo, o que ele pediu e o que foi gravado.",
      "[Pedro · O RDFS rejeitaria o Bruno como comprador?] Se eu escrever no grafo que o Bruno fez o pedido 42, o RDFS pode inferir que ele é um comprador. Ele segue a informação que eu dei. Pra descobrir que esse fato está errado, eu tenho que conferir o que diz a venda.",
      "[Pedro · E usando SHACL?] O SHACL permite definir restrições sobre o grafo. A que está no nosso exemplo exige um comprador identificado na venda. A venda da Ana passa. Pra rejeitar a proposta do Bruno no próprio grafo, eu precisaria incluir a proposta e comparar o destinatário com a compradora. Hoje quem faz essa comparação no exemplo é o serviço.",
      "[Pedro · Como fica o reembolso parcial?] Se a Ana devolver um item hoje e outro amanhã, as duas devoluções podem ser válidas. Eu identificaria cada devolução separadamente. Se repetir a primeira, uso a mesma chave. Se for a segunda, uso outra. E na gravação confiro se a soma ainda cabe no valor reembolsável.",
      "[Pedro · E se a carteira for de outra empresa?] A regra de unicidade no meu banco protege a minha tabela. Eu preciso descobrir como o provedor identifica uma tentativa repetida. Se ele aceita uma chave de idempotência, mando a mesma chave na repetição. Se eu perder a resposta, consulto o lançamento antes de tentar de novo. Na dúvida, paro pra conferir.",
      "[Pedro · Dá pra testar sem chamar o modelo?] Dá. Quando vocês viram o Bruno e a Ana alternando na tela, nós estávamos enviando propostas conhecidas pra função de decisão. Depois eu rodo outros testes com o modelo. Troco a ordem das mensagens, tiro a venda e observo se ele pede ajuda ou inventa um destinatário.",
      "[Alexandre · Por que não resolver com SQL?] Eu usaria SQL em vários desses casos. Pra escrever a consulta eu preciso saber se junto a entrega com a tabela de faturas ou com a de coberturas. Quando a equipe resolve essa dúvida, uma view com bons testes pode ser suficiente.",
      "[Alexandre · O esquema do banco já expressa significado?] Sim. Quando eu leio comprador_id numa tabela de vendas e vejo a chave que aponta pra uma pessoa, já aprendo algo sobre esse domínio. Agora eu quero saber se quem consome essa tabela dá o mesmo sentido a esse campo.",
      "[Alexandre · E se o próprio cadastro trouxer a pessoa errada?] Se o cadastro trouxer só o Bruno, uma validação que exige um comprador pode passar. Eu iria atrás da origem e da versão do registro. Se houver dúvida sobre o dado, dependendo do risco, vale comparar com outra fonte e encaminhar pra revisão humana.",
      "[Alexandre · A entrega aconteceu com um cliente?] A entrega e a cotação são exemplos fictícios. A pergunta sobre o impacto de atrasos no orçamento se inspira no exemplo público da Qwantyco.",
      "[Alexandre · O que muda com o Token Free da Olív-IA?] Muda a cobrança. O cliente contrata capacidade e não paga uma tarifa por token ou requisição. O modelo continua usando recursos. Pra dimensionar a instância, eu perguntaria quantas pessoas vão usar ao mesmo tempo, qual o volume de dados e quanto elas podem esperar pela resposta.",
      "[Alexandre · Por onde começo com a minha equipe?] Peguem uma ferramenta que já grava alguma coisa. Escolham um campo que hoje o agente preenche. Quem consegue confirmar esse valor? Se vocês conseguirem responder e escrever dois testes que separem o caso certo do errado, já têm um ponto de partida pra próxima revisão."
    ],
    "start": 2425,
    "time": "15s",
    "actions": [
      {
        "end": true,
        "key": "",
        "after": "Em nome de nós três, muito obrigado, Tech Leads Club!",
        "effect": "Fim da apresentação"
      }
    ]
  }
];
if (typeof module !== "undefined" && module.exports) module.exports = falasDoPalco;
