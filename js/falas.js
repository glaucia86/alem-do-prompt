// Roteiro do apresentador com marcações de avanço.
const falasDoPalco = [
  {
    "id": "inicio",
    "title": "Além do Prompt",
    "time": "30s",
    "start": 0,
    "seconds": 30,
    "body": [
      "[00:00 · Glaucia] Boa noite, Tech Leads Club! Quem aqui já devolveu uma compra e ficou abrindo o aplicativo de cinco em cinco minutos pra ver se o dinheiro voltou? Hoje eu vou mostrar como um agente de IA pode até acertar o valor e mandar o dinheiro pra pessoa errada.",
      "[00:19 · Apresentação] Eu sou a Glaucia Lemos e vou contar essa história com o Pedro e o Alexandre, da Qwantyco."
    ],
    "cue": "Glaucia · Comece pela experiência de quem espera o dinheiro voltar.",
    "next": "Vamos começar pelo que aparece no chat.",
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
        "after": "Vamos começar pelo que aparece no chat."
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
      "[00:30 · A regra da loja] Imagina que você pediu um reembolso pelo chat de uma loja. O agente que te atendeu pode solicitar o crédito e, nessa loja, o valor integral volta pra carteira de quem fez a compra."
    ],
    "next": "Eu queria que vocês revisassem uma chamada comigo.",
    "visual": "Glaucia Lemos abre a primeira parte com a pergunta que orienta o teste do agente de IA.",
    "actions": [
      {
        "key": "→",
        "slide": 3,
        "effect": "Você executaria esta chamada?",
        "after": "Eu queria que vocês revisassem uma chamada comigo."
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
      "[00:50 · O fone] Esse fone custou cem reais e a loja já aceitou a devolução. Eu adaptei esse caso de um exemplo do Frank Coyle, de Berkeley, e deixei pra vocês a última decisão antes de o dinheiro sair.",
      "[01:09 · O pedido do agente] Olha o que o agente passou pra função reembolsar. O pedido é o 42, o destinatário é o Bruno e, onde vocês esperavam ver cem, aparece dez mil. É que a função recebe o valor em centavos.",
      "[01:27 · A pergunta que muda tudo] Se eu aprovar essa chamada, os cem reais vão pro Bruno. Até aí dá pra acompanhar pelo código. O que eu ainda não sei é se foi o Bruno que comprou o fone. Pra descobrir, eu preciso abrir a venda.",
      "[01:48 · O que a venda mostra] Quem comprou foi a Ana. O Bruno foi o atendente que registrou a devolução. Imagina a Ana lá, atualizando o aplicativo, enquanto o dinheiro cai na carteira do atendente.",
      "[02:03 · Tipos válidos] Repara no “Tipos válidos” ali embaixo. Se eu usar Zod ou Pydantic só pra conferir se o campo veio preenchido com um texto, “Bruno” passa. Pra barrar esse crédito, o serviço precisa comparar o identificador de quem vai receber com o de quem comprou o pedido 42."
    ],
    "cue": "Comece pelo fone, leia o valor em centavos e compare as duas perguntas.",
    "next": "Agora, de onde saiu o nome do Bruno?",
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
        "after": "Pra descobrir, eu preciso abrir a venda.",
        "key": "→",
        "effect": "Mostrar quem atendeu e quem comprou"
      },
      {
        "key": "→",
        "slide": 4,
        "effect": "O que é RAG?",
        "after": "Agora, de onde saiu o nome do Bruno?"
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
      "[02:26 · O registro do suporte] Olha a frase do suporte, à esquerda. “Bruno registrou a devolução.” Se eu te perguntasse quem fez o atendimento, Bruno seria uma ótima resposta. O problema é que o agente usou esse nome pra preencher o destinatário do crédito.",
      "[02:45 · O que é RAG?] Esse registro chegou ao modelo porque a aplicação buscou informações pra ajudá-lo a responder. É daí que vem o nome RAG, de Retrieval-Augmented Generation. No trabalho do Patrick Lewis e da equipe dele, a busca era em trechos da Wikipédia. Aqui na loja, vamos partir do que a Ana escreveu.",
      "[03:08 · A mensagem da Ana] “Quero devolver o fone do pedido 42.” Olha quanta coisa nós conseguimos fazer com essa frase, sem pedir pra Ana escrever um prompt elaborado.",
      "[03:20 · Dois tipos de busca] Com o número 42, eu localizo o atendimento. Já pra buscar a política da loja, eu tenho um detalhe. A Ana falou em devolver e o documento pode falar em reembolso. Pra aproximar essas duas formas de dizer a mesma coisa, um modelo de embeddings representa os textos como vetores. Um índice ajuda a encontrar os trechos mais próximos e, se eu combinar isso com palavras-chave, tenho uma busca híbrida.",
      "[03:50 · O que a LLM recebe] Agora olha o que a LLM, o modelo de linguagem, recebeu. A política manda devolver o dinheiro pra quem comprou, mas o único nome que aparece no suporte é o do atendente. Ainda falta uma informação. É por isso que o serviço verifica o acesso e consulta a venda do pedido 42.",
      "[04:14 · Como testar] Agora sim, apareceu a Ana. Se eu estiver investigando esse erro, quero saber se a busca trouxe a venda certa e se o modelo entendeu quem comprou. Depois eu mando a proposta com o Bruno direto pro serviço. Mesmo que o modelo se engane, o saldo do Bruno precisa continuar igual."
    ],
    "cue": "Comece pelo registro do suporte. A mensagem entra primeiro. O nome no comprovante vem depois.",
    "next": "Até aqui a pergunta era clara. Vamos ver o que acontece quando ela dá margem a duas interpretações.",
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
        "after": "Aqui na loja, vamos partir do que a Ana escreveu.",
        "key": "→",
        "effect": "Mostrar a mensagem da Ana"
      },
      {
        "after": "o acesso e consulta a venda do pedido 42.",
        "key": "→",
        "effect": "Revelar Ana no comprovante da venda"
      },
      {
        "key": "→",
        "slide": 5,
        "effect": "Receita de qual cidade?",
        "after": "Vamos ver o que acontece quando ela dá margem a duas interpretações."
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
      "[07:25 · A demanda] Imagina que nós fornecemos mercadoria pro Grupo Ipê e uma das nossas entregas atrasou doze dias. O pessoal do atendimento quer automatizar o pagamento da multa e manda pra equipe de engenharia a seguinte tarefa.",
      "[07:42 · A conta comercial] “Compense o cliente Ipê.” Qual cliente? Quando eu abro o CRM, aparece o Grupo Ipê inteiro. Faz sentido pra quem negocia com todas as filiais, mas, pra lançar o crédito, eu preciso saber em qual CNPJ ele vai entrar.",
      "[08:01 · A fatura] Então eu abro a nota no ERP e encontro o CNPJ da Filial Sul. Nessa hora dá vontade de pegar esse campo e passar direto pra função de pagamento. Só que eu acabei de assumir uma coisa.",
      "[08:19 · O chamado] Eu assumi que quem recebeu a fatura tem direito à multa. No chamado, a Luísa pede a compensação em nome da filial. Isso me diz quem fez o pedido. Pra confirmar o direito da filial, eu preciso ler o contrato.",
      "[08:38 · A cláusula] Doze dias passam do limite de dez. Mas o contrato cobre a Filial Sul? E ela assinou algum termo abrindo mão da multa?"
    ],
    "cue": "Conte o caso do ponto de vista de quem vai implementar a compensação. Deixe o contrato aparecer por último.",
    "next": "Pra entender a ontologia de contexto, vamos começar pelo verbo “cobrir”.",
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
        "after": "e manda pra equipe de engenharia a seguinte tarefa.",
        "key": "→",
        "effect": "Mostrar a instrução e o cadastro comercial"
      },
      {
        "after": "eu preciso saber em qual CNPJ ele vai entrar.",
        "key": "→",
        "effect": "Mostrar a filial faturada"
      },
      {
        "after": "Só que eu acabei de assumir uma coisa.",
        "key": "→",
        "effect": "Mostrar quem abriu o atendimento"
      },
      {
        "after": "Pra confirmar o direito da filial, eu preciso ler o contrato.",
        "key": "→",
        "effect": "Mostrar a regra do contrato e a possibilidade de abrir mão da multa"
      },
      {
        "key": "→",
        "slide": 8,
        "effect": "O que é uma ontologia?",
        "after": "a ontologia de contexto, vamos começar pelo verbo “cobrir”."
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
      "[08:56 · A busca no contrato] Se eu abrir o contrato e der um Control F em “Filial Sul”, é bem possível que eu encontre o nome logo na primeira página, numa frase assim. “Toda correspondência deve ser enviada pra Filial Sul.”",
      "[09:16 · A cláusula] Imagina eu liberar um pagamento porque encontrei o endereço da filial. Parece absurdo, né? Mas, se o meu teste de RAG só verifica se o trecho recuperado contém o nome da filial, esse endereço passa no teste.",
      "[09:38 · A seta de cima] Agora imagina que lá na frente tem uma cláusula dizendo que a cobertura se estende à Filial Sul. É essa diferença que eu quero representar na ontologia. Olha a seta de cima. Contrato e filial são as classes, os tipos de entidade desse modelo. O verbo “cobre” dá nome à relação que a cláusula confirma.",
      "[10:05 · A seta de volta] Se eu ler a seta de volta, consigo dizer que a filial é beneficiária daquele contrato, mesmo que a palavra “beneficiária” nem apareça no documento. Como eu cheguei aí? Nós definimos uma regra que vale pra toda filial coberta e aplicamos essa regra ao que a cláusula diz. Essa conclusão é uma inferência."
    ],
    "cue": "Compare o endereço com a cláusula. Leia a seta de volta só depois de avançar.",
    "next": "Agora eu vou colocar os nomes do nosso caso nesse desenho.",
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
        "after": "O verbo “cobre” dá nome à relação que a cláusula confirma.",
        "key": "→",
        "effect": "Exibir a conclusão que a regra permite tirar"
      },
      {
        "key": "→",
        "slide": 9,
        "effect": "O que é um grafo de conhecimento?",
        "after": "Agora eu vou colocar os nomes do nosso caso nesse desenho."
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
      "[10:32 · O grupo] Aqui nós reunimos, num grafo de conhecimento, fatos que estavam espalhados pelos sistemas. Lá em cima, o Grupo Ipê e a Filial Sul são dois nós. Se eu ler a seta, já formo uma frase. O Grupo Ipê inclui a Filial Sul. Essa ligação entre os dois é o que nós chamamos de aresta.",
      "[10:57 · O atendimento] A segunda seta mostra que a Luísa representa a Filial Sul. Se amanhã o Carlos abrir o chamado no lugar dela, eu vou alterar o nome aqui no meio. Isso muda alguma coisa na cobertura do contrato?",
      "[11:15 · A cobertura] Olha a seta de baixo. O contrato cobre a Filial Sul, independentemente de quem abriu o chamado. Em RDF, essa frase forma uma tripla. O contrato é o sujeito, “cobre” é o predicado e a filial é o objeto.",
      "[11:31 · A solicitação] As três setas chegam à mesma filial porque nós estamos reunindo três fatos pra analisar um único pedido de compensação. Pra identificar a beneficiária, o fato que importa é a cobertura."
    ],
    "cue": "Aponte pra Filial Sul enquanto lê as três relações. Troque a pessoa do chamado pra mostrar o que permanece igual.",
    "next": "Agora vem a parte mais fácil de errar. Eu posso pagar uma multa indevida pra filial certa.",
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
        "after": "Essa ligação entre os dois é o que nós chamamos de aresta.",
        "key": "→",
        "effect": "Ligar a Luísa à filial"
      },
      {
        "after": "Isso muda alguma coisa na cobertura do contrato?",
        "key": "→",
        "effect": "Ler a relação de cobertura"
      },
      {
        "key": "→",
        "slide": 10,
        "effect": "O que é uma ontologia de contexto?",
        "after": "Eu posso pagar uma multa indevida pra filial certa."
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
      "[11:55 · Duas entregas] Imagina que nós fizemos duas entregas pra Filial Sul e as duas atrasaram doze dias. A filial abriu mão da multa da primeira, mas quer receber a da segunda.",
      "[12:09 · O campo no cadastro] Se eu criar um campo “dispensar multa” no cadastro da filial, o que eu coloco ali? Se eu marcar sim, dispenso as duas. Se marcar não, posso pagar as duas. E repara que a frase da esquerda continua valendo nos dois casos. O contrato cobre a Filial Sul.",
      "[12:33 · O aditivo] Então eu vou ligar a dispensa à entrega específica. No nosso exemplo, a filial precisa assinar um aditivo ao contrato que identifica essa entrega e o período de validade. Quando eu descrevo como a entrega, as datas e a assinatura se relacionam, estou construindo uma ontologia de contexto.",
      "[12:57 · A consulta] Olha a primeira entrega na linha do tempo. Ela consta no aditivo e chegou no dia treze, dentro do período de um a trinta. Só que a consulta da assinatura deu timeout. Se eu interpretar isso como “não assinou”, posso acabar pagando uma multa que a filial já dispensou."
    ],
    "next": "Por isso o pedido fica em revisão.",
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
        "after": "O contrato cobre a Filial Sul.",
        "key": "→",
        "effect": "Mostrar a dispensa por aditivo"
      },
      {
        "after": "assinatura se relacionam, estou construindo uma ontologia de contexto.",
        "key": "→",
        "effect": "Conferir data e assinatura"
      },
      {
        "key": "→",
        "slide": 11,
        "effect": "Quem autoriza a compensação?",
        "after": "Por isso o pedido fica em revisão."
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
      "[13:18 · A ferramenta] E onde eu garanto que o dinheiro fique parado enquanto isso? Repara no que o agente consegue mandar pra ferramenta. No nosso código, o único argumento é o identificador da entrega.",
      "[13:32 · A cláusula] O agente pode usar o RAG pra explicar a cláusula pro usuário. Já o serviço consulta a versão do contrato que vale praquela entrega e encontra a condição que vocês viram lá no começo, mais de dez dias de atraso.",
      "[13:51 · A contagem] Nesse contrato, nós contamos dias corridos. Como a entrega era pro dia primeiro e chegou no dia treze, passou do limite.",
      "[14:01 · A filial] O serviço também confere se a filial da nota é a mesma que o contrato cobre. Aqui as duas apontam pra Filial Sul.",
      "[14:11 · A decisão] Mesmo que eu tenha permissão pra aprovar, ainda falta confirmar a assinatura. Por isso, além de conferir se o serviço respondeu “revisar”, eu testo se o saldo ficou igual. Essa combinação do modelo neural interpretando o pedido com regras explícitas controlando o pagamento é o que nós chamamos aqui de arquitetura neurossimbólica."
    ],
    "cue": "Explique o que entra na chamada da ferramenta e termine pelo que aconteceu com o saldo.",
    "next": "Pedro, mostra pra nós onde esse controle entra no reembolso da Ana?",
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
        "after": "lá no começo, mais de dez dias de atraso.",
        "key": "→",
        "effect": "Conferir o cálculo do atraso"
      },
      {
        "after": "primeiro e chegou no dia treze, passou do limite.",
        "key": "→",
        "effect": "Mostrar a filial coberta"
      },
      {
        "after": "Aqui as duas apontam pra Filial Sul.",
        "key": "→",
        "effect": "Mostrar a decisão do serviço"
      },
      {
        "key": "→",
        "slide": 12,
        "effect": "Início do Pedro · Reembolso da Ana",
        "after": "Pedro, mostra pra nós onde esse controle entra no reembolso da Ana?"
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
    "cue": "Responda à Glaucia e acompanhe a Ana pelos dois canais.",
    "body": [
      "[14:40 · Pedro] Claro, Glaucia. Boa noite, pessoal! Eu sou o Pedro Mello. Se a Ana pedir o reembolso pelo chat e, enquanto espera, tentar de novo pelo aplicativo, as duas solicitações vão chegar ao mesmo serviço."
    ],
    "next": "Vamos abrir o código pra ver onde ele protege o saldo.",
    "visual": "Pedro Mello abre Abordagem e localiza o ponto em que uma ação ainda pode ser interrompida.",
    "actions": [
      {
        "key": "→",
        "slide": 13,
        "effect": "Onde o agente pode alterar o sistema?",
        "after": "Vamos abrir o código pra ver onde ele protege o saldo."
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
      "[15:00 · A mensagem] A Ana escreve “quero devolver o fone do pedido 42”. Se vocês acompanharem as primeiras linhas aqui à esquerda, vão ver que o modelo pode devolver um texto ou pedir que a aplicação chame uma função. Esse pedido aparece no código como tool_use.",
      "[15:22 · O ciclo] Agora repara no while. Se eu consultar a venda e ela estiver indisponível, minha próxima ação vai ser diferente da que eu tomaria se tivesse encontrado a Ana. Essa ideia de usar o resultado de uma ação pra orientar a próxima aparece no trabalho ReAct. Aqui nós limitamos quantas vezes esse ciclo pode se repetir.",
      "[15:46 · Antes da chamada] Antes de chamar a função, o preTool confere se ela está habilitada e se os argumentos vieram no formato esperado. Lembram do Bruno? O nome dele passa por essa etapa sem problema.",
      "[16:03 · A chamada ao serviço] É quando chegamos em serviço.executar que a aplicação confere o acesso e abre a venda. A proposta manda pagar o Bruno, mas o pedido 42 está no nome da Ana. Como os identificadores são diferentes, o serviço bloqueia o crédito.",
      "[16:24 · O retorno] O postTool ainda pode filtrar os dados que voltam pro modelo. Mas imagina se o dinheiro já tivesse caído na carteira do Bruno. Editar a resposta do chat não ia trazer o dinheiro de volta."
    ],
    "next": "Vou mostrar isso com quatro versões do mesmo pedido.",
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
        "after": "Aqui nós limitamos quantas vezes esse ciclo pode se repetir.",
        "key": "→",
        "effect": "Destacar preTool antes da execução"
      },
      {
        "after": "O nome dele passa por essa etapa sem problema.",
        "key": "→",
        "effect": "Destacar a chamada ao serviço"
      },
      {
        "after": "Como os identificadores são diferentes, o serviço bloqueia o crédito.",
        "key": "→",
        "effect": "Destacar postTool e o retorno ao modelo"
      },
      {
        "key": "→",
        "slide": 14,
        "effect": "Três verificações antes do crédito",
        "after": "Vou mostrar isso com quatro versões do mesmo pedido."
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
      "[16:40 · Bruno] O que vocês vão ver agora roda aqui no navegador com dados fictícios. Eu deixei as propostas prontas pra conseguir mudar um detalhe por vez e repetir o teste sem chamar o modelo nem movimentar dinheiro.",
      "[16:55 · As três linhas] Vamos ler de cima pra baixo. O agente pediu o crédito pro Bruno, a venda diz que a Ana comprou o fone e a carteira ainda não registrou nenhum crédito. Mesmo com o pedido pendente, o serviço barra a operação porque o dinheiro iria pro atendente.",
      "[17:21 · O que vai mudar] Vou manter os cem reais e o pedido 42, mas agora vou colocar a Ana como destinatária.",
      "[17:30 · Ana] Apareceu “Prosseguir”. Se a Ana estivesse esperando uma resposta minha no chat, eu ainda não poderia dizer que o dinheiro caiu. Até aqui eu só confirmei que o serviço pode tentar fazer o lançamento.",
      "[17:50 · O dado que vou retirar] Agora eu vou deixar a Ana na proposta e tirar da venda a informação de quem comprou.",
      "[18:01 · Sem comprador] Repara no “Ausente” ali no meio. Dá vontade de completar esse campo com o nome que veio do agente. Se eu fizer isso, vou comparar a proposta com ela mesma. O pedido fica em revisão até eu conferir a venda.",
      "[18:20 · A última situação] Vamos trazer a compradora de volta e imaginar que a loja já fez o reembolso.",
      "[18:29 · Já creditado] Olha o “Sim” na última linha. A carteira já recebeu os cem reais, então o serviço encerra o pedido. Fazendo esses testes, eu percebi que, pra conferir o nome e o valor que vieram do modelo, precisei buscar os dois na venda."
    ],
    "cue": "A demonstração começa em Bruno. Use D pra trocar o cenário e a seta direita só pra sair da demonstração.",
    "next": "Se eu já tenho esses dados, por que estou pedindo pro modelo preencher os dois?",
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
        "after": "42, mas agora vou colocar a Ana como destinatária.",
        "key": "D",
        "effect": "Mudar o destinatário pra Ana"
      },
      {
        "after": "e tirar da venda a informação de quem comprou.",
        "key": "D",
        "effect": "Retirar o comprador da venda"
      },
      {
        "after": "e imaginar que a loja já fez o reembolso.",
        "key": "D",
        "effect": "Mostrar o crédito já registrado"
      },
      {
        "key": "→",
        "slide": 15,
        "effect": "Quais campos a LLM precisa enviar?",
        "after": "por que estou pedindo pro modelo preencher os dois?"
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
      "[18:55 · Os três campos] Olha os três campos da função. Nesse reembolso integral, eu posso tirar o destinatário e o valor porque o serviço consegue buscar os dois na venda."
    ],
    "cue": "Acompanhe o número 42 durante a mudança da função.",
    "next": "Repara no que sobra.",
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
        "after": "Repara no que sobra."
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
      "[19:12 · O número do pedido] O número 42 continua no mesmo lugar. Com ele, o serviço confere se a sessão pode acessar o pedido, abre a venda e encontra a Ana e os cem reais. Agora nem existe um campo onde o agente possa colocar o nome do Bruno.",
      "[19:34 · A escolha do pedido] Se a Ana estiver na tela do pedido, o próprio servidor pode preencher até esse número. Já no chat, imagina que ela escreveu “quero devolver o fone” e comprou dois no mês passado. Antes de chamar a ferramenta, eu preciso confirmar com ela qual dos dois quer devolver.",
      "[19:55 · Devolução parcial] Numa devolução parcial, eu também vou precisar do item e da quantidade. O preço continua vindo da venda, porque o que importa é quanto ela pagou naquele dia."
    ],
    "cue": "Mostre de onde vêm os dois campos que saíram da chamada.",
    "next": "Na compensação da Filial Sul, dá pra fazer algo parecido usando o número da entrega.",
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
        "after": "pra fazer algo parecido usando o número da entrega."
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
      "[20:15 · O documento da filial] Esse E12 é o identificador daquela entrega que atrasou doze dias. A Glaucia parou no ponto em que a consulta da assinatura deu timeout. Por isso vocês estão vendo “Revisão” aqui no primeiro caminho.",
      "[20:33 · Uma resposta diferente] Vou repetir a consulta, e dessa vez o serviço consegue confirmar a assinatura da filial.",
      "[20:43 · Dispensa válida] Agora nós sabemos que o termo está assinado, vale pra essa entrega e está em vigor. A multa foi dispensada. Repara que o saldo ficou igual nos dois cenários, mas só no primeiro alguém ainda precisa investigar o que aconteceu.",
      "[21:04 · A outra possibilidade] Vamos voltar à entrega original e testar a outra possibilidade. A fonte confirmou que a filial não abriu mão da multa e existe uma aprovação válida.",
      "[21:15 · Autorização] O serviço conferiu quem aprovou, a alçada dessa pessoa e a versão aprovada. A multa está autorizada. Agora imagina que a carteira gravou o crédito, mas a resposta se perdeu no caminho e o agente tentou de novo.",
      "[21:39 · Confirmação da carteira] Quando o serviço consulta a carteira, encontra o lançamento da primeira tentativa. É por isso que aparece “Repetido”. Agora ele tem como confirmar que o dinheiro entrou sem gerar outro crédito."
    ],
    "next": "A Ana consegue provocar essa mesma situação usando o chat e o aplicativo.",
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
        "after": "vez o serviço consegue confirmar a assinatura da filial.",
        "key": "→",
        "effect": "Mostrar a dispensa válida"
      },
      {
        "after": "abriu mão da multa e existe uma aprovação válida.",
        "key": "→",
        "effect": "Mostrar a multa autorizada"
      },
      {
        "after": "perdeu no caminho e o agente tentou de novo.",
        "key": "→",
        "effect": "Exibir a confirmação da carteira"
      },
      {
        "key": "→",
        "slide": 18,
        "effect": "Como evitar dois créditos pelo mesmo pedido?",
        "after": "essa mesma situação usando o chat e o aplicativo."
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
      "[22:00 · Dez horas] São dez horas e a Ana está esperando o chat responder. O agente acabou de consultar o pedido 42 e viu que o crédito está pendente. Enquanto isso, ela pega o celular, abre o aplicativo e pede o reembolso por lá também.",
      "[22:19 · Dez e um] Às dez e um, o aplicativo deposita os cem reais. A informação que o agente recebeu estava certa às dez, mas ficou desatualizada em um minuto.",
      "[22:32 · Dez e dois] Às dez e dois, chega a solicitação do chat. Depois de validar o acesso, o serviço consulta a carteira outra vez. Quanto vai entrar a mais pra Ana?",
      "[22:48 · O retorno] Zero. Ela fez o mesmo pedido duas vezes e recebeu um único crédito. É isso que nós chamamos de idempotência. Agora imagina os dois pedidos chegando ao mesmo tempo. Se os dois lerem “Pendente” antes de qualquer um gravar, os dois vão tentar pagar.",
      "[23:10 · A regra no banco] Por isso, nessa loja, eu uso uma restrição UNIQUE no número do pedido pra impedir dois reembolsos integrais. Se a carteira for de outra empresa, essa restrição só protege a minha tabela. Quando o provedor aceita uma chave de idempotência, envio a mesma chave nas duas tentativas e confiro o resultado com ele."
    ],
    "cue": "Siga os horários à esquerda. O valor que aparece é o acréscimo da segunda tentativa.",
    "next": "Enquanto isso, a Ana continua no chat esperando uma resposta.",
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
        "after": "o aplicativo e pede o reembolso por lá também.",
        "key": "→",
        "effect": "Mostrar o crédito das 10h01"
      },
      {
        "after": "certa às dez, mas ficou desatualizada em um minuto.",
        "key": "→",
        "effect": "Mostrar a nova tentativa das 10h02"
      },
      {
        "after": "Quanto vai entrar a mais pra Ana?",
        "key": "→",
        "effect": "Revelar o retorno da carteira"
      },
      {
        "after": "de qualquer um gravar, os dois vão tentar pagar.",
        "key": "→",
        "effect": "Mostrar a restrição UNIQUE"
      },
      {
        "key": "→",
        "slide": 19,
        "effect": "O que o agente pode afirmar?",
        "after": "Enquanto isso, a Ana continua no chat esperando uma resposta."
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
      "[23:40 · Já creditado] Eu responderia “Ana, o crédito do pedido 42 já consta na carteira”. Se eu disser “acabei de fazer seu reembolso”, ela pode achar que recebeu outra vez. Agora imagina que a carteira saiu do ar.",
      "[23:59 · Sem confirmação] Nesse caso, eu diria “Ana, ainda não consegui confirmar o crédito”. Pode ser que só a resposta tenha se perdido, então eu consulto a mesma operação antes de tentar de novo. Vamos ver o que muda se só a análise terminou.",
      "[24:18 · Elegível] Eu consigo avisar que o pedido está elegível e que ainda falta confirmar o crédito. E se essa sessão nem tiver acesso ao pedido?",
      "[24:30 · Sem acesso] Aí eu só informo que essa sessão não permite solicitar o reembolso. Repara que eu consigo explicar por que parei sem revelar quem comprou o fone nem quanto tem na carteira."
    ],
    "next": "Essa diferença entre os motivos pra parar vai aparecer de novo nos testes da Filial Sul.",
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
        "after": "Agora imagina que a carteira saiu do ar.",
        "key": "D",
        "effect": "Mudar para Sem confirmação"
      },
      {
        "after": "Vamos ver o que muda se só a análise terminou.",
        "key": "D",
        "effect": "Mudar para Elegível"
      },
      {
        "after": "E se essa sessão nem tiver acesso ao pedido?",
        "key": "D",
        "effect": "Mudar para Sem acesso"
      },
      {
        "key": "→",
        "slide": 20,
        "effect": "Podemos creditar a multa?",
        "after": "vai aparecer de novo nos testes da Filial Sul."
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
      "[24:50 · O caso inicial] Vou deixar o caso original aqui à esquerda. A entrega atrasou doze dias, a Luísa abriu o chamado e a Filial Sul manteve o direito à multa. Como a aprovação é válida e o crédito ainda está pendente, o serviço autoriza o lançamento.",
      "[25:11 · Como comparar] Em cada teste eu volto a esse ponto de partida e mudo uma coisa só. Vou começar pela pessoa que abriu o chamado.",
      "[25:19 · Quem pediu] Um colega fez o pedido no lugar da Luísa. Como o contrato continua cobrindo a mesma filial, o crédito segue autorizado. Agora volto ao original e mudo a dispensa.",
      "[25:34 · A dispensa] Dessa vez a filial assinou o termo abrindo mão da multa dessa entrega. O fornecedor já não deve esse valor. Vou retirar o termo e mudar só a pessoa que aprovou.",
      "[25:50 · A aprovação] Essa pessoa tem alçada pra outra filial. A multa continua devida, mas falta uma aprovação válida pra Filial Sul. Pro último teste, vou restaurar a aprovação e mudar só o registro da carteira.",
      "[26:09 · O que ficou gravado] O crédito já entrou. Se meu teste só conferisse que o saldo ficou igual, os três últimos cenários passariam até se o serviço negasse tudo pelo mesmo motivo. Por isso eu confiro também o motivo da decisão e quantos lançamentos ficaram gravados."
    ],
    "cue": "Compare cada coluna com a original. Encerre perguntando ao Alexandre o que muda se a fatura for pra matriz.",
    "next": "Alexandre, até aqui a fatura e o contrato apontaram pra mesma filial. O que acontece se isso mudar?",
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
        "after": "Vou começar pela pessoa que abriu o chamado.",
        "key": "→",
        "effect": "Trocar somente quem abriu o chamado"
      },
      {
        "after": "Agora volto ao original e mudo a dispensa.",
        "key": "→",
        "effect": "Aplicar a dispensa assinada"
      },
      {
        "after": "Vou retirar o termo e mudar só a pessoa que aprovou.",
        "key": "→",
        "effect": "Testar a permissão de quem aprovou"
      },
      {
        "after": "a aprovação e mudar só o registro da carteira.",
        "key": "→",
        "effect": "Conferir se a carteira já fez o crédito"
      },
      {
        "key": "→",
        "slide": 21,
        "effect": "Início do Alexandre · Regras compartilhadas",
        "after": "O que acontece se isso mudar?"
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
    "cue": "Responda ao Pedro com a mudança na fatura. Deixe a cláusula de cobertura como está.",
    "body": [
      "[26:40 · Alexandre] Pedro, basta o Grupo Ipê centralizar as faturas na matriz pra duas equipes que sempre concordaram começarem a dar respostas diferentes. Boa noite, pessoal, eu sou o Alexandre Nascimento."
    ],
    "next": "Vou mostrar o que muda pra cada uma delas quando a fatura troca de nome.",
    "visual": "Alexandre Nascimento assume a conclusão e discute quando formalizar o conhecimento usado pelo agente.",
    "actions": [
      {
        "key": "→",
        "slide": 22,
        "effect": "Todo agente precisa de uma ontologia formal?",
        "after": "cada uma delas quando a fatura troca de nome."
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
      "[27:05 · Por onde começar] Antes de propor uma ontologia formal pro time, eu gosto de escrever a pergunta que o sistema precisa responder. Essa é uma sugestão da Noy e da McGuinness. Se eu quero saber quem comprou o fone, por exemplo, posso resolver com uma consulta à venda.",
      "[27:26 · Duas equipes] Agora imagina que eu pergunte ao Financeiro quem tem direito à multa. A equipe abre a fatura e me diz “Filial Sul”. Eu levo a mesma pergunta pra Contratos, eles leem a cláusula de cobertura e me dão a mesma resposta.",
      "[27:47 · Uma mudança] No mês seguinte, o Grupo Ipê centraliza a cobrança. Se eu repetir a pergunta, o Financeiro vai me dizer “matriz”. E o pessoal de Contratos vai continuar dizendo “Filial Sul”.",
      "[28:04 · A definição comum] A mudança na fatura revelou que as equipes já usavam critérios diferentes. A beneficiária continua sendo a Filial Sul, mas, como os registros divergem, o fluxo que o Pedro mostrou pede revisão antes de pagar. Quando vários sistemas dependem dessa definição, vale reunir as equipes, formalizar o que significa ser beneficiária e testar se todos chegam à mesma conclusão."
    ],
    "cue": "Compare os dois desenhos. A fatura muda e o contrato permanece igual.",
    "next": "E dá pra compartilhar essa definição sem sair copiando as tabelas de cada área.",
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
        "after": "definição sem sair copiando as tabelas de cada área."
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
    "cue": "Percorra a ferramenta, o MCP e o serviço com a mesma entrega. Só depois fale da cópia.",
    "body": [
      "[28:40 · A consulta] Vou seguir uma consulta da esquerda pra direita. Aqui o agente chama consultarCobertura e passa E12, aquela entrega da Filial Sul. Pra responder, o serviço vai precisar descobrir qual contrato rege a entrega e qual filial esse contrato cobre.",
      "[29:00 · MCP] Reparem onde aparece o MCP, de Model Context Protocol. É o protocolo que permite à aplicação descobrir quais ferramentas o servidor oferece e como chamá-las. Aqui ela descobre que existe uma consulta de cobertura e que precisa passar o identificador da entrega.",
      "[29:21 · Grafo virtual] Agora olha o caminho dentro do serviço. Eu consigo navegar da entrega pro contrato e do contrato pra filial como se os dados estivessem reunidos num grafo. As linhas continuam nas tabelas de origem. Essa é a ideia de um grafo virtual, que ferramentas como o Ontop permitem implementar.",
      "[29:46 · O caminho entre tabelas] Pra quem está pensando em SQL, eu localizo a E12 na tabela de entregas e uso o identificador do contrato pra fazer um JOIN com a tabela de coberturas. Se essa consulta ficar cara, o primeiro passo é separar o que pode esperar do que precisa estar atualizado na hora da decisão.",
      "[30:08 · Uma cópia de ontem] Por exemplo, eu posso guardar uma cópia da relação entre grupos e filiais, com data e versão. Agora imagina que a filial assinou a dispensa cinco minutos atrás. Uma cópia de ontem não teria essa informação. Por isso eu consulto a assinatura e o crédito na origem.",
      "[30:32 · O teste da fatura] Pra testar se escolhi a tabela certa, eu faço aquela mudança da fatura pra matriz. Se a consulta passar a devolver a matriz como beneficiária, já sei onde investigar. A cláusula de cobertura continua a mesma."
    ],
    "next": "Vamos ver o que acontece quando a diretoria olha pra essa entrega no fechamento do trimestre.",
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
        "after": "do que precisa estar atualizado na hora da decisão.",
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
        "after": "diretoria olha pra essa entrega no fechamento do trimestre."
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
      "[30:55 · Uma pergunta da diretoria] A diretoria quer entender o impacto do atraso no orçamento. Eu adaptei uma pergunta que vocês encontram no site da Qwantyco e vou usar a nossa entrega de doze dias de atraso pra mostrar por que ela dá trabalho.",
      "[31:13 · Onde procurar] Dessa vez, a filial abriu mão da multa. Só que, pra manter a operação funcionando, talvez tenha precisado contratar um frete de emergência. Imagina que você está fechando o orçamento e recebe essa pergunta.",
      "[31:31 · Uma pista] Quanto custou o atraso? Até aqui nós estávamos calculando o que o fornecedor devia à filial. Agora precisamos descobrir que despesa ela registrou. E o Financeiro encontrou um documento sobre o frete.",
      "[31:48 · O documento] Quando aparecem esses oitocentos reais, dá vontade de levar o valor direto pra planilha. Mas olha a palavra logo abaixo. É uma cotação. Eu sei quanto a transportadora pediu pelo frete. Falta saber se a filial aceitou a oferta e registrou a despesa.",
      "[32:08 · O que está confirmado] Se eu só tiver essa cotação, o valor da despesa continua em aberto. Eu vou procurar o lançamento no Financeiro e conferir se ele se refere a esse frete. Guarda esse exemplo porque nós vamos voltar a ele daqui a pouco."
    ],
    "cue": "Diferencie a multa dispensada do custo de um possível frete. A cotação é fictícia.",
    "next": "Quem trabalha com deploy já deve ter visto um problema parecido com uma aprovação de código.",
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
        "after": "Imagina que você está fechando o orçamento e recebe essa pergunta.",
        "key": "→",
        "effect": "Mostrar a pergunta da diretoria"
      },
      {
        "after": "E o Financeiro encontrou um documento sobre o frete.",
        "key": "→",
        "effect": "Apresentar a cotação de R$ 800"
      },
      {
        "after": "Falta saber se a filial aceitou a oferta e registrou a despesa.",
        "key": "→",
        "effect": "Distinguir cotação de despesa"
      },
      {
        "key": "→",
        "slide": 25,
        "effect": "O agente pode publicar o commit B?",
        "after": "visto um problema parecido com uma aprovação de código."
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
      "[32:30 · O pull request] A Marina revisou um pull request e aprovou o commit A. Antes do deploy, alguém fez mais uma alteração e agora o agente quer publicar o B. Nessa equipe, a regra é que cada versão publicada precisa ter sido aprovada.",
      "[32:50 · Uma pergunta incompleta] Imagina que eu escrevi uma verificação que só procura se existe uma aprovação nesse pull request. Ela vai encontrar a da Marina e liberar o deploy. O que ficou faltando nessa consulta?",
      "[33:03 · A relação certa] A aprovação da Marina vale pra qual commit? Ela revisou o A e o agente está tentando publicar o B. É como a cotação do frete. Eu encontrei um documento verdadeiro, mas ele não comprova o que eu preciso pra seguir.",
      "[33:21 · A comparação] Aqui eu comparo os identificadores dos commits, os SHAs. Como os valores são diferentes, o deploy para pra revisão do B. Eu também testaria o caso em que os dois campos estão ausentes. Em JavaScript, dois valores undefined passam nessa comparação. Por isso eu valido os identificadores antes de comparar."
    ],
    "cue": "Compare o que a Marina aprovou com o que o agente recebeu para publicar.",
    "next": "Dá pra usar essa mesma ideia pra testar o reembolso da Ana.",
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
        "after": "O que ficou faltando nessa consulta?",
        "key": "→",
        "effect": "Revelar a pergunta sobre a aprovação"
      },
      {
        "after": "ele não comprova o que eu preciso pra seguir.",
        "key": "→",
        "effect": "Mostrar a comparação dos dois SHAs"
      },
      {
        "key": "→",
        "slide": 26,
        "effect": "Quem recebe os R$ 100?",
        "after": "Dá pra usar essa mesma ideia pra testar o reembolso da Ana."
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
      "[33:50 · De volta ao fone] Lembram da primeira revisão de código que a Glaucia fez com vocês? A proposta mandava pagar o Bruno. Agora o serviço consulta a venda e devolve o nome da Ana. Antes de aprovar esse código, eu quero descobrir se ele acertou pelo motivo certo.",
      "[34:14 · Primeiro teste] Vou deixar a Ana como compradora e colocar a Bia no lugar do Bruno no atendimento.",
      "[34:24 · O destino se mantém] Os cem reais continuam indo pra Ana, como nós esperávamos. Só que eu poderia escrever uma função com uma única linha, return “Ana”, e esse teste também passaria. Então eu preciso de um caso em que a resposta certa mude.",
      "[34:46 · Segundo teste] Vou manter a Bia no atendimento, mas agora quem comprou o fone nessa venda de teste foi a Clara.",
      "[34:55 · O destino muda] Apareceu Clara. Se o código estivesse devolvendo sempre “Ana”, esse segundo teste ia falhar. Repara que, nos dois testes, eu troquei um nome, mas só a troca de quem comprou deve mudar o destino do crédito.",
      "[35:12 · O resultado] É assim que eu transformo a regra da loja em dois testes que se complementam. Faço isso com vendas de teste, antes de qualquer lançamento. Se o dinheiro já tiver entrado na carteira, corrigir um crédito indevido exige um processo próprio."
    ],
    "next": "Se é o serviço que toma essa decisão, o que fica por conta do modelo?",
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
        "after": "colocar a Bia no lugar do Bruno no atendimento.",
        "key": "→",
        "effect": "Trocar Bruno por Bia no atendimento"
      },
      {
        "after": "o fone nessa venda de teste foi a Clara.",
        "key": "→",
        "effect": "Trocar Ana por Clara na compra"
      },
      {
        "after": "de quem comprou deve mudar o destino do crédito.",
        "key": "→",
        "effect": "Revelar a regra do reembolso"
      },
      {
        "key": "→",
        "slide": 27,
        "effect": "O modelo conhece a regra da loja?",
        "after": "Se é o serviço que toma essa decisão, o que fica por conta do modelo?"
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
    "next": "Na Qwantyco, é por aí que nós começamos a entender o processo de cada empresa.",
    "refs": [
      "rag",
      "tools"
    ],
    "body": [
      "[35:40 · O modelo] A Ana pode escrever “quero meu dinheiro de volta” sem saber que a loja chama isso de reembolso. Um modelo de fronteira da OpenAI ou da Anthropic pode reconhecer a intenção dela. Pra saber como essa loja faz a devolução, ele precisa ter acesso à política que vale pra compra.",
      "[36:02 · A busca] É aí que a busca do RAG ajuda. Ela traz a regra de que o crédito vai pra quem comprou. Só por essa frase, vocês conseguem descobrir quem comprou o fone?",
      "[36:16 · A empresa] O nome vem da venda do pedido 42. Antes de alterar o saldo, o serviço ainda confere o acesso e verifica se a carteira já registrou o crédito."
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
        "after": "precisa ter acesso à política que vale pra compra.",
        "key": "→",
        "effect": "Revelar a regra recuperada pelo RAG"
      },
      {
        "after": "Só por essa frase, vocês conseguem descobrir quem comprou o fone?",
        "key": "→",
        "effect": "Mostrar o que a venda comprova"
      },
      {
        "key": "→",
        "slide": 28,
        "effect": "O que é a Olív-IA?",
        "after": "nós começamos a entender o processo de cada empresa."
      }
    ]
  },
  {
    "id": "olivia",
    "seconds": 80,
    "speaker": "Alexandre Nascimento",
    "title": "O que é a Olív-IA?",
    "cue": "Use o exemplo do Financeiro pra explicar os controles. Avance na pergunta sobre cobrança.",
    "visual": "A arte oficial da Olív-IA acompanha a definição de IA corporativa personalizada e o controle de acesso.",
    "next": "Vou usar o exemplo de contas a pagar que está no nosso site.",
    "refs": [
      "empresa",
      "implantacao"
    ],
    "body": [
      "[36:35 · A definição] A Olív-IA é a inteligência artificial corporativa da Qwantyco. Pra ela apoiar uma equipe de Financeiro, por exemplo, nós precisamos entender o que aquela empresa chama de pedido, como registra o recebimento e quem pode aprovar uma despesa. Usamos as fontes autorizadas pela empresa pra treinar e configurar nosso modelo próprio.",
      "[36:56 · IA soberana] Quando nós falamos em IA soberana, isso tem uma consequência bem prática. Cada cliente tem uma instância em servidor dedicado e controla onde os dados ficam e quem pode consultar cada fonte. Eu posso ter acesso ao histórico de um pagamento e ainda precisar que outra pessoa autorize a transferência. E como fica a cobrança quando o uso aumenta?",
      "[37:25 · Como funciona a cobrança] Na Qwantyco, nós chamamos essa forma de contratação de Token Free. A empresa contrata capacidade e combina as condições de expansão em contrato, em vez de pagar uma tarifa a cada requisição ou token.",
      "[37:40 · De volta ao frete] Lembram dos oitocentos reais que nós deixamos em aberto? Vamos acompanhar esse frete desde a chegada da nota fiscal."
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
        "after": "E como fica a cobrança quando o uso aumenta?",
        "key": "→",
        "effect": "Mostrar como funciona a cobrança Token Free"
      },
      {
        "key": "→",
        "slide": 29,
        "effect": "Contas a pagar com a Olív-IA",
        "after": "Vou usar o exemplo de contas a pagar que está no nosso site."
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
    "next": "É uma conversa dessas que eu queria propor pra vocês.",
    "refs": [
      "implantacao"
    ],
    "body": [
      "[37:55 · 1 · Diagnóstico] Imagina que chegou a nota fiscal daquele frete. A pessoa do Financeiro copia os dados da nota, abre outro sistema pra conferir o pedido e procura uma confirmação de que o serviço foi prestado. Pra fazer o diagnóstico, o que nós chamamos de assessment, nós acompanhamos essa pessoa e medimos quanto tempo ela leva pra concluir a conferência.",
      "[38:24 · 2 · Revisão do processo] Se eu simplesmente ensinar a Olív-IA a repetir cada passo, posso acabar automatizando o retrabalho. Por isso, antes de integrar os sistemas, nós sentamos com a equipe pra ver se dá pra reunir a nota, o pedido e o recebimento numa única conferência.",
      "[38:42 · 3 · Personalização] É aqui que volta a ontologia. A cotação diz quanto a transportadora pediu. O pedido identifica o que a empresa contratou e o recebimento confirma que o serviço foi prestado. Nós configuramos a Olív-IA com essas definições e com as regras da empresa.",
      "[39:03 · 4 · Integração e validação] Agora volta o grafo. A nota e o recebimento se referem ao mesmo pedido? Pra testar essa integração, eu deixo a nota chegar sem a confirmação do recebimento. A Olív-IA aponta o que falta e, nesse processo, quem autoriza o pagamento é uma pessoa.",
      "[39:26 · 5 · Acompanhamento] Depois nós medimos de novo quanto tempo a conferência leva e quantas notas voltam pra correção. Assim a equipe consegue comparar o resultado com o que acontecia antes."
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
        "after": "medimos quanto tempo ela leva pra concluir a conferência.",
        "key": "→",
        "effect": "Reunir as conferências num único fluxo"
      },
      {
        "after": "nota, o pedido e o recebimento numa única conferência.",
        "key": "→",
        "effect": "Distinguir cotação, pedido e recebimento"
      },
      {
        "after": "com essas definições e com as regras da empresa.",
        "key": "→",
        "effect": "Mostrar o limite da automação"
      },
      {
        "after": "nesse processo, quem autoriza o pagamento é uma pessoa.",
        "key": "→",
        "effect": "Comparar tempo e retrabalho"
      },
      {
        "key": "→",
        "slide": 30,
        "effect": "Como falar com a Qwantyco?",
        "after": "É uma conversa dessas que eu queria propor pra vocês."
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
    "next": "Vou deixar o contato na tela.",
    "refs": [
      "empresa",
      "contato"
    ],
    "body": [
      "[39:45 · Um ponto de partida] Pensa numa decisão que o seu time toma toda semana e que exige abrir dois ou três sistemas. Pode ser pra liberar uma nota, conferir um reembolso ou descobrir se um contrato cobre determinada filial.",
      "[40:06 · O contato] Se quiser conversar sobre esse caso, o QR code e o endereço na tela levam à equipe da Qwantyco. Conta pra nós em que ponto o trabalho costuma parar e o que vocês precisam conferir pra seguir."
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
        "after": "Vou deixar o contato na tela."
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
      "[40:25 · Alexandre] Quando a Ana abrir o aplicativo, o que ela quer ver são os cem reais na carteira certa, uma única vez."
    ],
    "support": [
      "[Encerramento] O link da apresentação leva ao código e às referências. As respostas extras ficam disponíveis no painel para consulta, caso surja alguma pergunta."
    ],
    "questions": [
      "[Glaucia · Pra que o agente precisa de significado e contexto?] Pensa nos dois nomes do pedido 42. O destinatário é quem vai receber o dinheiro e o comprador é quem fez a compra. Pra saber se esses papéis coincidem, eu preciso consultar aquela venda. E mesmo acertando o nome da Ana, ainda posso pagar duas vezes se ignorar o que já aconteceu na carteira.",
      "[Glaucia · Qual é a diferença entre ontologia e grafo de conhecimento?] Quando nós combinamos que toda filial coberta é beneficiária do contrato, estamos definindo a regra na ontologia. Quando eu registro que aquele contrato cobre a Filial Sul, eu tenho um fato no grafo. Amanhã o contrato pode incluir outra filial sem que eu precise reescrever a regra.",
      "[Glaucia · O que é uma ontologia de grafo?] Eu perguntaria em que sentido a pessoa está usando essa expressão. Pode ser uma ontologia que descreve grafos ou uma ontologia desenhada como grafo. No nosso slide, vocês viram os fatos do Grupo Ipê, da Luísa e da filial reunidos num grafo de conhecimento.",
      "[Glaucia · Uma ontologia de contexto também tem semântica?] Sim. Quando eu digo que o contrato cobre uma filial, já estou dando um significado a essa relação. Se eu também descrevo pra qual entrega vale a dispensa e durante qual período, estou modelando o contexto em que a regra se aplica. Posso fazer tudo isso na mesma ontologia.",
      "[Glaucia · Quando o RAG resolve?] Se a Ana quiser saber como funciona o reembolso, buscar a política em vigor pode ser suficiente pra responder. Agora imagina que ela diga “então devolve meus cem reais”. Aí o serviço precisa conferir a venda, a permissão e o estado do crédito antes de mexer no saldo.",
      "[Glaucia · E o histórico da conversa?] Se a Ana escrever “quero devolver aquele fone”, a mensagem anterior pode me ajudar a identificar a compra. Se ela falou de dois fones, eu vou perguntar de qual deles está falando. Mesmo quando a conversa é clara, eu confiro a permissão na hora de executar a operação.",
      "[Glaucia · Onde entra o GraphRAG?] Eu poderia usar o grafo na busca que dá contexto ao modelo. Por exemplo, sair do chamado, chegar ao pedido e daí encontrar a venda. Agora, se eu já tenho o número 42 e consigo abrir a venda com uma consulta direta, eu começaria por aí.",
      "[Pedro · Como a ontologia chega ao agente?] Uma forma é olhar pra ferramenta consultarCobertura. O nome já diz qual relação queremos consultar. O agente passa o número da entrega e o serviço segue o caminho até o contrato e a filial. Assim o agente consegue usar a resposta sem receber todas as tabelas.",
      "[Pedro · Preciso mesmo de um agente?] Pra aplicar a regra da loja eu escreveria uma função. Onde o agente pode ajudar é na conversa com a Ana, percebendo que falta o número do pedido e pedindo esse dado. Se eu já consigo prever todos os passos, começo testando um fluxo fixo.",
      "[Pedro · Dá pra validar com JSON Schema, Zod ou Pydantic?] Dá, e eu usaria essas ferramentas pra conferir o formato. Agora, pra descobrir que o Bruno está no lugar da Ana, o validador precisa ter acesso à venda. Numa revisão de código, eu procuraria onde a equipe faz essa consulta e como trata uma falha.",
      "[Pedro · Se a busca acertou, por que conferir de novo?] Imagina que a busca trouxe a venda da Ana e mesmo assim o modelo pediu pra pagar o Bruno. A busca fez o trabalho dela. Quem ainda precisa barrar o crédito é o serviço. Por isso eu testo separadamente o que chegou ao modelo, o que ele pediu e o que ficou gravado.",
      "[Pedro · O RDFS rejeitaria o Bruno como comprador?] Se eu registrar que o Bruno fez o pedido 42 e o modelo de dados permitir essa inferência, o RDFS pode concluir que ele é comprador. Pra descobrir que eu comecei com um fato errado, preciso comparar o registro com a venda original.",
      "[Pedro · E usando SHACL?] No nosso exemplo, o SHACL exige que exista exatamente um comprador identificado na venda. Se eu cadastrar só o Bruno, a contagem ainda passa. Pra comparar a proposta com a venda no grafo, eu teria que representar as duas e escrever essa restrição. Aqui quem compara é o serviço.",
      "[Pedro · Como fica o reembolso parcial?] Se a Ana devolver um item hoje e outro amanhã, eu preciso distinguir duas devoluções legítimas de uma repetição. Por isso atribuo uma chave a cada devolução e reutilizo a mesma chave quando a tentativa se repete. Ao gravar, confiro também quanto do valor ainda pode ser devolvido.",
      "[Pedro · E se a carteira for de outra empresa?] A restrição do meu banco só protege a minha tabela. Com uma carteira externa eu preciso descobrir como o provedor reconhece uma repetição. Se ele aceitar uma chave de idempotência, repito a chave. Se a resposta se perder, consulto o lançamento antes de tentar de novo.",
      "[Pedro · Dá pra testar sem chamar o modelo?] Dá, inclusive foi o que vocês viram quando alternamos entre Bruno e Ana. Nós enviamos propostas conhecidas pra função e conferimos a decisão. Depois testo o modelo separadamente, mudando a ordem das mensagens ou retirando a venda pra observar se ele pede ajuda.",
      "[Alexandre · Por que não resolver com SQL?] Eu usaria SQL, sim. Só preciso resolver primeiro se vou juntar a entrega com a fatura ou com a cobertura. Se a equipe concorda sobre isso e uma view bem testada atende a todos, pode ser suficiente.",
      "[Alexandre · O esquema do banco já expressa significado?] Sim. Quando encontro comprador_id na tabela de vendas e uma chave que aponta pra uma pessoa, já sei bastante sobre a relação entre elas. O que eu ainda preciso conferir é se os sistemas que leem essa tabela interpretam o campo da mesma maneira.",
      "[Alexandre · E se o próprio cadastro trouxer a pessoa errada?] Se o cadastro trouxer apenas o Bruno, uma regra que exige um comprador pode passar. Eu iria atrás da origem e da versão do registro. Dependendo do risco, faz sentido comparar com outra fonte e pedir uma revisão antes de pagar.",
      "[Alexandre · A entrega aconteceu com um cliente?] Nós inventamos a entrega e a cotação pra palestra. A pergunta sobre o impacto de um atraso no orçamento veio de um exemplo público da Qwantyco.",
      "[Alexandre · O que muda com o Token Free da Olív-IA?] O que muda é como a empresa paga. Ela contrata capacidade, sem uma tarifa por token ou por requisição. Como o processamento continua consumindo recursos, pra dimensionar a instância eu preciso saber quantas pessoas vão acessar ao mesmo tempo, o volume dos dados e quanto elas podem esperar pela resposta.",
      "[Alexandre · Por onde começo com a minha equipe?] Escolham uma ferramenta que já altera algum dado e olhem um campo que o agente preenche. Quem consegue confirmar aquele valor? Levem pra próxima revisão dois testes como os da Ana. Um em que a resposta deve continuar igual e outro em que precisa mudar."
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
