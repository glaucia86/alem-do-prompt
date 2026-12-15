// Falas aprovadas para a janela do apresentador (S).
const falasDoPalco = [
  {
    "id": "inicio",
    "title": "Além do Prompt",
    "time": "30s",
    "start": 0,
    "seconds": 30,
    "body": [
      "[00:00  ·  Glaucia] Boa noite, Tech Leads Club! Eu sou a Glaucia Lemos. Comigo estão o Pedro Mello e o Alexandre Nascimento, da Qwantyco. Hoje a gente vai revisar um pull request que dá a um agente de IA acesso à carteira de uma loja.",
      "[00:20  ·  A pergunta do PR] Os testes passaram. Mesmo assim, cem reais podem ir pra pessoa errada."
    ],
    "cue": "Abra as notas com S. Compartilhe só a janela dos slides e inicie o cronômetro na saudação. Espere um instante depois da pergunta.",
    "next": "Que teste faltou nesse PR?",
    "refs": [
      "c1"
    ],
    "speaker": "Glaucia Lemos",
    "support": [
      "[Tempo] Glaucia até 14:00, Pedro até 26:00 e Alexandre até 35:00. Os três voltam para as perguntas até 45:00. Se surgir um bom exemplo da plateia, retome no fim.",
      "[Durante a apresentação] M abre o índice. D troca o cenário nos slides 13 e 18. Use as setas nos slides 16 e 25. No diagrama da carteira, R mostra todas as etapas. As notas são públicas. Use apenas exemplos fictícios."
    ],
    "visual": "Capa com título, data do encontro e os três nomes."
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
    "cue": "Apresente a regra da loja antes de mostrar o código. Deixe a plateia decidir o que vai procurar na chamada.",
    "body": [
      "[00:30  ·  A regra da loja] Faltou testar quem recebe o dinheiro. A loja devolve o valor integral, de uma vez, na carteira de quem comprou. Então o teste precisa conferir se o destinatário do crédito é o comprador daquele pedido."
    ],
    "next": "Vamos abrir o PR e ver se a chamada traz essa garantia.",
    "visual": "Glaucia Lemos abre a primeira parte com a pergunta que orienta o teste do agente de IA."
  },
  {
    "id": "chamada",
    "title": "Você executaria esta chamada?",
    "time": "1min50s",
    "start": 50,
    "seconds": 110,
    "body": [
      "[00:50  ·  O pedido 42] Eu seguraria essa chamada até conferir a venda. Alguém devolveu um fone de cem reais. O modelo de linguagem, a LLM, propôs reembolsar o pedido 42 na carteira do Bruno. A API trabalha em centavos, por isso aparecem dez mil ali.",
      "[01:14  ·  O que o schema verifica] Nosso schema exige dois inteiros positivos e um identificador em texto. Passou. Conferi o cadastro e o Bruno existe. Qual dado ainda falta? Quem comprou o fone no pedido 42. Vamos abrir os registros.",
      "[01:37  ·  Avanço 1  /  Abra o chamado] A Ana comprou o fone. O Bruno foi quem atendeu a Ana quando ela devolveu o produto. O nome dele aparece no chamado porque foi ele que registrou a devolução. Se essa chamada passasse, os cem reais iam cair na carteira dele.",
      "[02:00  ·  O detalhe do teclado] Agora, digamos que o Bruno tenha comprado um teclado nessa loja, no pedido 43. Se o meu teste perguntar se ele é cliente da loja, vai passar também. Eu quero saber se foi o Bruno que comprou o fone do pedido 42.",
      "[02:22  ·  Compare os dois IDs] Eu escreveria uma comparação. De um lado, o destinatário da chamada. Do outro, o comprador que Vendas devolve quando consulto o pedido 42. Bruno é diferente de Ana. O serviço precisa rejeitar a chamada e manter o saldo intacto."
    ],
    "cue": "Aponte para os três argumentos. Dê uma pausa antes de responder qual dado falta. Avance uma vez para mostrar os papéis de Ana e Bruno.",
    "next": "O nome do Bruno veio do chamado. Como o chamado foi parar na resposta do modelo?",
    "refs": [
      "tools",
      "c1"
    ],
    "speaker": "Glaucia Lemos",
    "support": [
      "[Sobre o schema] Zod e Pydantic permitem validações adicionais. Aqui conferimos só os tipos. Para validar o destinatário, o serviço precisa consultar a venda atual com a devida autorização e comparar os identificadores.",
      "[Sobre os nomes] Ana e Bruno representam IDs estáveis. Duas pessoas podem ter o mesmo nome de exibição. Em produção, compare os IDs."
    ],
    "sync": [
      0,
      2
    ],
    "visual": "À direita está o fone vermelho e prata do pedido 42. A proposta passa na validação de tipos. Um avanço identifica quem comprou e quem atendeu."
  },
  {
    "id": "busca",
    "title": "O que é RAG?",
    "time": "1min30s",
    "start": 160,
    "seconds": 90,
    "body": [
      "[02:40  ·  Definição] O que é RAG? É uma técnica em que o sistema busca informações em fontes externas e entrega os resultados ao modelo para orientar a resposta. A sigla vem de Retrieval-Augmented Generation, ou geração aumentada por recuperação.",
      "[02:59  ·  Só com esses dois trechos] No pedido 42, a busca trouxe a regra da loja e o chamado do suporte. Com esses dois trechos, dá pra identificar quem comprou? Ainda não. O único nome que apareceu foi o de quem registrou a devolução. Falta consultar a venda.",
      "[03:19  ·  Avanço 1  /  Mostre o comprovante] Ao consultar o pedido 42 em Vendas, eu encontro a Ana. Agora o modelo tem a informação que faltava. Ainda assim ele pode copiar o nome errado. Por isso vale separar a qualidade da busca da segurança da operação.",
      "[03:41  ·  Como testar] Eu separaria dois testes. Primeiro inspeciono o que chegou ao modelo. Veio a venda certa? Depois envio Bruno direto ao serviço, sem passar pelo modelo. Se a carteira mudar, encontrei uma falha na API mesmo com a busca perfeita."
    ],
    "cue": "Defina RAG. Aponte os dois trechos, faça a pergunta e dê uma pausa. Avance uma vez para mostrar a compradora.",
    "next": "Como a gente descobre se a consulta do agente buscou a informação certa?",
    "refs": [
      "rag"
    ],
    "speaker": "Glaucia Lemos",
    "support": [
      "[Como avaliar a busca] Junte a política, o chamado e a venda. Retire só a venda e observe se o agente pede a informação que falta. Depois, troque a venda por outra e repita. Meça em quantos casos a busca devolveu a evidência necessária.",
      "[O que mostrar ao modelo] A plateia vê o comprovante para entender o erro. Se o serviço já consegue identificar o destinatário, a LLM pode receber só o resultado da operação, sem os dados da compra."
    ],
    "sync": [
      0,
      2
    ],
    "visual": "A política da loja e o chamado apontam para uma lacuna. A consulta a Vendas revela o comprovante do pedido 42."
  },
  {
    "id": "agente",
    "title": "Se o SQL rodou, a resposta está certa?",
    "start": 250,
    "seconds": 110,
    "time": "1min50s",
    "speaker": "Glaucia Lemos",
    "cue": "O 11 é o número de modelos. Use o exemplo das cidades para explicar a ambiguidade. Faça dois avanços para comparar as condições do teste. O link leva ao relato de Syed Humair.",
    "body": [
      "[04:10  ·  Receita de qual cidade?] Se o SQL rodou, a resposta está certa? Só dá pra saber comparando o resultado com a definição da métrica. Em texto para SQL, o modelo traduz uma pergunta em uma consulta. Se a pergunta for “quanto vendemos por cidade?”, ele precisa decidir qual endereço usar.",
      "[04:32  ·  Duas consultas que rodam] A Ana mora no Rio e mandou entregar o fone em São Paulo. Para a logística, que mede receita por destino, os cem reais entram em São Paulo. Se o SQL agrupar pelo cadastro, entram no Rio. As duas consultas rodam e o total nacional bate.",
      "[04:55  ·  Avanço 1  /  Sem exemplo] Esse exemplo da Ana é nosso. O Syed Humair relatou um experimento de texto para SQL com onze modelos e uma pergunta sobre receita por cidade. Foram três tentativas por modelo. Sem uma consulta de exemplo, quase todos erraram.",
      "[05:17  ·  Avanço 2  /  Com exemplo] Com a consulta de exemplo, quase todos acertaram. O autor avaliou uma pergunta numa base de demonstração. Se eu fosse testar o agente do meu time, usaria outras vendas em que a cidade de cadastro é diferente da cidade de entrega.",
      "[05:40  ·  O relatório] Se a Ana morasse em São Paulo, as duas consultas dariam o mesmo resultado nessa venda. Um bom teste separa os valores que o código pode confundir. Foi por isso que separamos o Bruno da Ana."
    ],
    "next": "A palavra “cidade” escondia dois critérios. Na próxima solicitação, prestem atenção à palavra “cliente”.",
    "support": [
      "[Fonte] Syed Humair, guia NVIDIA Auto Ontology, seção The model comparison e vídeo a partir de 21:04. O presente entre Rio e São Paulo é uma ilustração nossa. O autor relata resultados qualitativos de uma tarefa específica. Evite extrapolar porcentagens ou atribuir os erros a uma causa única.",
      "[O que conferir] Um retorno de sucesso indica que a consulta rodou. Compare o resultado com a consulta de referência na mesma granularidade. Se a pergunta é por cidade, compare cada cidade, mesmo que o total geral coincida."
    ],
    "sync": [
      0,
      2,
      3
    ],
    "refs": [
      "humair"
    ],
    "visual": "Onze modelos, uma pergunta sobre receita por cidade, duas condições de teste. Link para o relato do autor."
  },
  {
    "id": "cliente",
    "title": "Quem é o cliente Ipê?",
    "time": "1min45s",
    "start": 360,
    "seconds": 105,
    "body": [
      "[06:00  ·  O pedido feito ao agente] Quem é o cliente Ipê pra fins de compensação? É a filial que o contrato cobre. Vamos ver por que isso pode ser difícil de descobrir. A entrega E12 chegou doze dias atrasada. No CRM do fornecedor, Ipê identifica o grupo econômico inteiro.",
      "[06:21  ·  Avanço 1  /  Faturamento] Em Faturamento encontro o CNPJ da Filial Sul. Isso comprova quem recebeu a fatura. Se a matriz centralizar o pagamento de cinco filiais, o CNPJ faturado pode mudar sem que nenhum contrato de cobertura mude.",
      "[06:42  ·  Avanço 2  /  Suporte] O Suporte me devolve a Luísa. Ela representa a Filial Sul neste atendimento. Lembram do Bruno? Assim como a troca de atendente não muda quem comprou o fone, trocar a pessoa que abriu o chamado não transfere o direito à multa.",
      "[07:04  ·  Avanço 3  /  Contrato] Olhem a cláusula do C9. Acima de dez dias de atraso, a filial coberta tem direito a uma multa, salvo se houver dispensa assinada. A entrega atrasou doze dias. O limite foi ultrapassado.",
      "[07:26  ·  O que entra na consulta] Ainda faltam duas verificações. Primeiro precisamos identificar a filial coberta. Depois temos que descobrir se a multa continua devida. Vamos resolver a primeira antes de discutir qualquer pagamento."
    ],
    "cue": "Mostre a diferença entre grupo, filial faturada e solicitante em dois avanços. No terceiro, leia a cláusula. Separe a identificação da beneficiária da autorização do crédito.",
    "next": "Como o software distingue uma filial mencionada no contrato de uma filial coberta por ele?",
    "refs": [
      "ddd"
    ],
    "speaker": "Glaucia Lemos",
    "support": [
      "[Ponto de vista] O fornecedor avalia se deve compensar a contratante pelo atraso. A cláusula, os prazos e a forma de crédito são fictícios.",
      "[E se houver um ID global?] O ID ajuda a saber se dois registros se referem à mesma entidade. A Luísa, o grupo e a filial continuam sendo entidades distintas. Mesmo com um cadastro central, precisamos dizer como elas se relacionam."
    ],
    "sync": [
      0,
      1,
      2,
      3
    ],
    "visual": "Uma solicitação se divide em três caminhos. CRM, ERP e Suporte apontam para o grupo, a filial e uma pessoa. A cláusula entra por último."
  },
  {
    "id": "ontologia",
    "title": "O que é uma ontologia?",
    "time": "1min50s",
    "start": 465,
    "seconds": 110,
    "body": [
      "[07:45  ·  Definição] O que é uma ontologia? É um modelo que define os conceitos de um domínio, as relações entre eles e as regras que permitem tirar conclusões a partir dessas relações. Na prática, ela permite que duas equipes usem a mesma palavra com o mesmo significado.",
      "[08:08  ·  Exemplo] No nosso contrato, temos dois conceitos, contrato e filial. A seta entre eles se chama “cobre”. A equipe de Contratos definiu uma regra. Se um contrato cobre uma filial, essa filial é beneficiária daquele contrato.",
      "[08:31  ·  Teste a diferença] Imaginem que a Filial Norte apareça no contrato só como endereço de correspondência. A Filial Sul aparece na cláusula de cobertura. As duas são mencionadas. Posso concluir que a Norte também recebe a multa? Não. Ter o nome no documento só comprova a menção.",
      "[08:55  ·  Avanço 1  /  Inferência] O que é uma inferência? É uma conclusão que a gente obtém ao aplicar uma regra a um fato. Leiam a seta tracejada de volta. Se o contrato cobre a Filial Sul, posso concluir que a Filial Sul é beneficiária. A regra veio da área de Contratos.",
      "[09:16  ·  Como consultar] Se eu pedir ao sistema todas as filiais citadas, ele devolve Norte e Sul. Se eu pedir as cobertas, ele devolve só a Sul. Agora precisamos registrar qual contrato cobre qual filial."
    ],
    "cue": "Comece pela definição. Mostre os dois conceitos e leia a seta contínua. Ao avançar, leia a seta tracejada da direita para a esquerda.",
    "next": "Como representar esses fatos de um jeito que o agente possa consultar?",
    "refs": [
      "gruber",
      "noy",
      "owl"
    ],
    "speaker": "Glaucia Lemos",
    "support": [
      "[Se pedirem uma definição curta] Na definição clássica de Tom Gruber, uma ontologia explicita uma conceitualização. Aqui, o significado de cobertura precisa ser claro tanto para Contratos quanto para quem implementa a ferramenta. Uma classe descreve um tipo de coisa, uma propriedade liga entidades entre si ou a valores, e um axioma registra uma afirmação do modelo.",
      "[O Bruno pode ser comprador e atendente?] Pode. Declarar Comprador e Atendente como classes globalmente disjuntas geraria uma inconsistência se a mesma pessoa exercesse os dois papéis. Se a loja exigir pessoas diferentes numa venda, compare os papéis dentro daquele pedido.",
      "[Quantos compradores?] Uma propriedade funcional em OWL admite no máximo um valor distinto por sujeito. Ela não exige que o valor esteja presente e pode levar à inferência de que dois IDs representam a mesma entidade. Se a aplicação exige exatamente um comprador informado, valide os dados ou imponha essa regra na transação."
    ],
    "sync": [
      0,
      3
    ],
    "visual": "Dois tipos e uma relação. A seta contínua vai do contrato à filial. A tracejada volta da filial ao contrato e mostra o papel que a cobertura permite inferir neste modelo."
  },
  {
    "id": "grafo",
    "title": "O que é um grafo de conhecimento?",
    "time": "1min25s",
    "start": 575,
    "seconds": 85,
    "body": [
      "[09:35  ·  Definição e primeira relação] O que é um grafo de conhecimento? É uma forma de organizar fatos em que os nós representam entidades e as arestas descrevem as relações entre elas. Na primeira linha, o Grupo Ipê inclui a Filial Sul. G1 e F2 são os identificadores dessas entidades.",
      "[09:54  ·  Avanço 1  /  Representação] Na segunda linha, a Luísa representa a Filial Sul. A seta mudou de nome, então conseguimos responder outra pergunta. Quem abriu o chamado em nome de F2? A Luísa. Nenhuma dessas duas linhas ainda mostra qual contrato cobre a filial.",
      "[10:16  ·  Avanço 2  /  Cobertura] A terceira linha é a que resolve o caso. C9 cobre F2. Se eu registrar essa frase em RDF, ela vira uma tripla, ou seja, um fato em três partes. C9 é o sujeito, “cobre” é o predicado e F2 é o objeto.",
      "[10:39  ·  Conclusão] Qual é a diferença entre ontologia e grafo? A ontologia define o que “cobre” permite concluir. O grafo registra que C9 cobre F2. Aplicando a regra ao fato, concluímos que a beneficiária de C9 é a Filial Sul."
    ],
    "cue": "Dê a definição antes de ler os códigos. Mostre a primeira relação. Avance para a representação e depois para a cobertura. Feche com a conclusão sobre F2.",
    "next": "Isso resolve quem receberia. A multa ainda é devida?",
    "refs": [
      "kg",
      "c2"
    ],
    "speaker": "Glaucia Lemos",
    "support": [
      "[Por que a seta volta?] A frase começa na filial quando dizemos “F2 é beneficiária de C9”. A regra do exemplo só permite inferir esse papel a partir da cobertura. Ela não diz que toda beneficiária tem de ser uma filial coberta, nem autoriza o crédito.",
      "[Sobre os IDs] A Luísa tem o ID U7 no Suporte. Para ligar as fontes, preserve o ID de cada entidade e a correspondência com o sistema de origem. Por exemplo, a Filial Sul é F2 e a fatura identifica o CNPJ dela.",
      "[E o grafo de contexto?] Dá pra chamar de grafo de contexto o recorte das relações que ajudam a situar uma decisão. Um grafo de conhecimento pode conter muitos outros fatos que não entram nessa execução.",
      "[“Ontologia de grafo” e “grafo de conhecimento” são sinônimos?] Não. É possível representar uma ontologia como grafo ou criar uma ontologia sobre grafos. Aqui, o termo para a rede de fatos como “C9 cobre F2” é grafo de conhecimento."
    ],
    "sync": [
      0,
      1,
      2
    ],
    "visual": "Os tipos do modelo ganham identificadores. G1 inclui F2, U7 representa F2 e C9 cobre F2. Só o último fato sustenta a conclusão sobre o contrato."
  },
  {
    "id": "semantica",
    "title": "O que é uma ontologia de contexto?",
    "start": 660,
    "seconds": 90,
    "time": "1min30s",
    "speaker": "Glaucia Lemos",
    "cue": "Responda à pergunta sobre a multa. Defina semântica à esquerda. No primeiro avanço, defina ontologia de contexto. No segundo, mostre a vigência e a assinatura.",
    "body": [
      "[11:00  ·  Semântica] Ainda não dá pra saber. Falta verificar se houve uma dispensa válida. A semântica é o significado que damos aos termos e às relações. Aqui, “cobre” identifica a beneficiária. Essa relação continua verdadeira mesmo se a filial tiver dispensado a multa.",
      "[11:25  ·  Avanço 1  /  Definição e exemplo] O que é uma ontologia de contexto? É um modelo que define quais circunstâncias descrevem uma situação e como elas se relacionam. No nosso caso, existe um aditivo, o A3. Pra saber se a dispensa vale, precisamos ligar esse aditivo à entrega, ao período de vigência e à assinatura.",
      "[11:52  ·  Avanço 2  /  Evidência] O A3 inclui a E12 e a entrega ocorreu dentro da vigência. A assinatura está confirmada? A consulta expirou. Se o código interpretar essa falha como ausência de assinatura, pode liberar um crédito indevido. O serviço devolve REVISAR.",
      "[12:12  ·  Decisão] A consulta voltou e confirmou a assinatura. Agora podemos responder. A multa foi dispensada. A F2 continua sendo a beneficiária do contrato, mas a carteira não recebe crédito por essa entrega."
    ],
    "next": "Onde o sistema aplica essa regra antes de mexer no saldo?",
    "support": [
      "[Um exemplo publicado] Wang e colaboradores modelaram conceitos como pessoa, localização e atividade na CONON, uma ontologia de contexto em OWL. O aditivo é um exemplo que criamos para a palestra.",
      "[E se o aditivo for retroativo?] A data em que consultamos uma assinatura pode ser diferente da data a partir da qual ela produz efeito. Combine com quem responde pela política qual data rege a decisão. Registre o instante da consulta e o intervalo de validade do fato.",
      "[Três sentidos de contexto] Em DDD, o contexto delimitado indica onde um termo tem um significado específico. Na execução, importam os fatos atuais do caso e da sessão. Já na janela de contexto da LLM entra o material que o modelo recebe. O serviço pode ler o contrato e devolver só a decisão com uma justificativa autorizada."
    ],
    "sync": [
      0,
      1,
      2
    ],
    "refs": [
      "conon",
      "owl",
      "context",
      "ddd"
    ],
    "visual": "O contrato identifica a beneficiária. A linha do tempo situa a entrega E12 no intervalo do aditivo A3. Se a assinatura continua incerta, o agente pede revisão."
  },
  {
    "id": "camadas",
    "title": "Quem autoriza a compensação?",
    "time": "1min30s",
    "start": 750,
    "seconds": 90,
    "body": [
      "[12:30  ·  A cláusula] Quem autoriza a compensação? O serviço que executa a operação. O que chamamos aqui de arquitetura neurossimbólica combina um modelo de linguagem com regras explícitas. O modelo interpreta “compense o cliente Ipê”. O serviço precisa conferir a cláusula que vale para a E12.",
      "[12:52  ·  Avanço 1  /  Os doze dias] A cláusula usa dias corridos. É assim que sabemos o que “atraso” significa neste cálculo. Uma entrega prometida pro dia 1º e feita no dia 13 do mesmo mês tem doze dias de atraso. Doze é maior que dez, então vale investigar a multa.",
      "[13:12  ·  Avanço 2  /  A beneficiária] Usamos a entrega pra localizar o contrato e o contrato pra localizar a beneficiária. O caminho é E12, C9, F2. Se o agente sugerir pagar à pessoa que abriu o chamado, a relação de cobertura permite detectar a troca.",
      "[13:32  ·  Avanço 3  /  A decisão] Por fim, o serviço verifica a permissão, a situação da dispensa e o estado da carteira. No cenário em que já confirmamos a dispensa, o processo termina sem crédito. Mesmo se o agente repetir o pedido, a decisão continua valendo."
    ],
    "cue": "Siga a proposta do agente até o serviço. Faça três avanços para mostrar as evidências da entrega E12. Na última etapa, chame o Pedro e deixe a pergunta para ele responder.",
    "next": "Pedro, em que ponto do código você bloquearia essa operação?",
    "refs": [
      "rag",
      "metric",
      "neuro"
    ],
    "speaker": "Glaucia Lemos",
    "support": [
      "[Sobre a arquitetura] Essas responsabilidades podem ficar no mesmo serviço. O RAG pode usar busca vetorial, busca por palavras ou consultas a grafos. A camada semântica também pode incluir relações. Cada entrada do desenho indica o que testar.",
      "[Sobre as garantias] Uma busca determinística também pode trazer a versão errada. Repetir a decisão com os mesmos dados e regras ajuda a investigar uma falha. Ainda precisamos conferir a qualidade dos dados e lidar com indisponibilidade e transações entre serviços."
    ],
    "sync": [
      0,
      1,
      2,
      3
    ],
    "visual": "O agente propõe uma compensação. O serviço confere a cláusula, a contagem do atraso, a beneficiária e as condições para autorizar a operação."
  },
  {
    "id": "abordagem",
    "refs": [],
    "title": "Abordagem · Pedro Mello",
    "start": 840,
    "seconds": 20,
    "time": "20s",
    "speaker": "Pedro Mello",
    "support": [
      "[Controles] D muda os cenários dos slides 13 e 18. Nos slides 16 e 17, avance com a seta direita para revelar cada etapa do desenho."
    ],
    "cue": "Pedro entra assim que a Glaucia fizer a pergunta. Responda antes de mostrar o código.",
    "body": [
      "[14:00  ·  Pedro] Glaucia, eu colocaria a regra dentro do serviço que mexe no saldo. Imagina que eu bloqueie a proposta no agente e amanhã o aplicativo da loja mande a mesma chamada. Se o serviço aceitar, o problema continua lá."
    ],
    "next": "Vamos localizar no código a linha que pode mudar o saldo.",
    "visual": "Pedro Mello abre Abordagem e localiza o ponto em que uma ação ainda pode ser interrompida."
  },
  {
    "id": "loop",
    "title": "Onde o agente pode alterar o sistema?",
    "start": 860,
    "seconds": 105,
    "time": "1min45s",
    "speaker": "Pedro Mello",
    "cue": "Acompanhe o código com o cursor. A cada um dos três avanços, mostre onde a linha destacada entra no ciclo à direita. Pare um instante na chamada do serviço.",
    "body": [
      "[14:20  ·  O ciclo do agente] O saldo só pode mudar na chamada ao serviço. Como o agente chega até ali? Ele roda em um ciclo. O modelo lê o contexto e responde em texto ou pede uma ferramenta. A aplicação executa a chamada permitida e devolve o resultado ao modelo.",
      "[14:45  ·  O limite do while] Quando a Ana escreve “quero devolver o fone do pedido 42”, o pedido de ferramenta aparece como tool_use. O while deixa o modelo usar o resultado no passo seguinte. Se a consulta nunca responder, limitamos as tentativas e encaminhamos o caso pra revisão.",
      "[15:04  ·  Avanço 1  /  Antes da chamada] Antes da execução, o preTool verifica se a ferramenta está habilitada e se a proposta tem o formato esperado. Se o agente mandar o pedido 42 e o Bruno, os campos passam. Por isso a verificação do serviço na linha seguinte é essencial.",
      "[15:27  ·  Avanço 2  /  A chamada ao serviço] Em serviço.executar, o servidor recebe a sessão autenticada, confere o acesso ao 42 e consulta a venda. Se o comprador é Ana e veio Bruno, ele bloqueia antes de gravar. A mesma proteção vale se amanhã o aplicativo chamar esse serviço.",
      "[15:47  ·  Avanço 3  /  O retorno] Depois da execução, o postTool filtra o retorno que o modelo vai receber. Se o dinheiro já entrou na carteira do Bruno, esconder o nome dele da resposta não desfaz o depósito."
    ],
    "next": "Vamos rodar essa comparação e ver o que acontece quando falta um dado.",
    "support": [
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
    "visual": "À esquerda, o pseudocódigo. À direita, o ciclo entre a LLM, o PreToolUse, o serviço e o PostToolUse. A linha em destaque marca a chamada que pode alterar o saldo."
  },
  {
    "id": "simulacao",
    "title": "Três verificações antes do crédito",
    "time": "2min30s",
    "start": 965,
    "seconds": 150,
    "body": [
      "[16:05  ·  Bruno  /  O formato] A resposta pra essa primeira proposta é bloquear. Vamos entender por quê. Estamos de volta à API original. A sessão tem acesso ao pedido 42. A proposta é fixa e o código roda no navegador, sem movimentar dinheiro. A primeira verificação passa porque “bruno” é um identificador em texto.",
      "[16:29  ·  Bruno  /  A compra] A segunda verificação compara o identificador do destinatário com o do comprador. O nome no chamado é Bruno, mas a venda registra Ana. O serviço encontra a diferença e bloqueia. Agora vou mudar só o destinatário e manter os cem reais e o número do pedido.",
      "[16:54  ·  D  /  Ana] Os identificadores coincidem. O pedido é elegível e a carteira ainda não tem um lançamento. O serviço devolve PROSSEGUIR. Já posso dizer que a Ana recebeu? Ainda não. O resultado permite tentar o lançamento. Só a carteira pode confirmar que o saldo mudou.",
      "[17:20  ·  D  /  Sem comprador] Aqui a proposta continua dizendo Ana. Reparem que o comprador sumiu do registro de Vendas. Se eu preencher esse campo com o nome que veio do agente, vou comparar a proposta com ela mesma. Aqui o serviço pede revisão. Eu consultaria a fonte de novo ou pediria que alguém autorizado conferisse a venda.",
      "[17:46  ·  D  /  Já creditado] A compra voltou a aparecer em nome da Ana. Agora olhem a última linha. Já existe um crédito de cem reais pra esse pedido. O serviço encerra a solicitação. Mesmo que o agente faça o pedido outra vez, o resultado que a gente quer é um único crédito.",
      "[18:11  ·  A revisão da API] Em todos os casos, precisei consultar Vendas. Então por que pedir ao modelo que escolha o destinatário? Aqui a gente pode eliminar essa escolha. A mesma consulta já me diz quanto a Ana pagou."
    ],
    "cue": "Comece em Bruno. Use D três vezes, uma para cada novo cenário. Deixe a plateia prever o resultado antes de cada troca. O navegador executa o código da decisão com dados fictícios, sem chamar uma LLM nem movimentar dinheiro.",
    "next": "Vamos revisar a assinatura da função.",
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
      2,
      3,
      4
    ],
    "visual": "Simulação local com quatro cenários. A tecla D muda proposta e evidência. Três verificações aparecem ao lado da decisão."
  },
  {
    "id": "api",
    "title": "Quais campos a LLM precisa enviar?",
    "time": "17s",
    "start": 1115,
    "seconds": 17,
    "body": [
      "[18:35  ·  O que dá pra tirar?] Pra um reembolso integral nesta loja, a LLM só precisa enviar o número do pedido. Dos três campos que aparecem aqui, tanto o destinatário quanto o valor já estão na venda."
    ],
    "cue": "Aponte para o destinatário e o valor. Faça uma pausa depois da pergunta e acompanhe o 42 durante a transição.",
    "next": "Acompanhem o 42 quando eu mudar a função.",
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
    "visual": "O agente propõe três campos para o reembolso integral do pedido 42. Quem deve definir o destinatário e o valor?"
  },
  {
    "id": "contrato",
    "title": "O serviço consulta a venda",
    "time": "1min03s",
    "start": 1132,
    "seconds": 63,
    "body": [
      "[18:52  ·  Só o número do pedido] Agora a ferramenta recebe só o pedido. A sessão vem da aplicação. O serviço verifica o acesso, procura a venda 42 e encontra Ana e dez mil centavos. A própria interface impede o modelo de escolher outra carteira nesse reembolso integral.",
      "[19:12  ·  O teste que continua valendo] O agente ainda pode trocar o 42 pelo 43. Por isso o serviço confere se o pedido é o que a sessão autoriza naquele atendimento. Se a Ana tiver dois pedidos, o teste também precisa verificar qual deles ela quis devolver.",
      "[19:33  ·  E se a devolução for parcial?] E se a Ana comprou dois fones e devolveu um? O número do pedido sozinho deixa de bastar. Eu pediria o item e a quantidade. O servidor calcularia o valor com base no preço pago e no que já foi devolvido."
    ],
    "cue": "Espere a transição terminar. Aponte para o 42 e mostre de onde vêm os dois campos que saíram da chamada.",
    "next": "E quando a ferramenta recebe só a entrega E12, como ela decide se pode autorizar o crédito?",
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
    "visual": "Destinatário e valor saem da chamada. Com solicitarReembolso({ pedido: 42 }), o servidor valida o acesso e consulta a venda."
  },
  {
    "id": "estados",
    "title": "O agente já pode pedir o crédito?",
    "start": 1195,
    "seconds": 115,
    "time": "1min55s",
    "speaker": "Pedro Mello",
    "cue": "Aponte para a chamada de E12. Os três primeiros caminhos são alternativas para a mesma entrega. No último avanço, repita a chamada depois do crédito. Leia o retorno do serviço abaixo do fluxo.",
    "body": [
      "[19:55  ·  Assinatura incerta] O serviço decide com base no estado atual da operação. Estado é a situação em que ela se encontra e que define o próximo passo permitido. Vamos olhar três caminhos pra mesma entrega. No primeiro, a assinatura do A3 continua incerta. O resultado é REVISAR. A carteira fica intacta.",
      "[20:20  ·  Avanço 1  /  Dispensa confirmada] No segundo caminho, a fonte confirma que a dispensa estava assinada, em vigor e incluía a E12. O resultado é DISPENSADA. Nos dois caminhos o saldo ficou igual. A diferença é que só no primeiro a equipe ainda precisa investigar.",
      "[20:43  ·  Avanço 2  /  Multa autorizada] No terceiro caminho, a fonte confirmou a ausência de dispensa. O serviço verifica se o aprovador tem permissão pra essa filial e esse valor, a alçada dele, e se a aprovação vale pra versão atual. AUTORIZADA permite solicitar o lançamento. Já dá pra dizer que pagamos? Ainda não.",
      "[21:10  ·  Avanço 3  /  Nova tentativa] A confirmação vem da carteira. Imaginem que ela registrou o crédito, mas a resposta se perdeu. Repetimos a solicitação e o serviço encontra o identificador do lançamento. O resultado é REPETIDO. Assim o agente consegue informar que o crédito já existe.",
      "[21:34  ·  Para investigar depois] Se amanhã a Filial Sul contestar o resultado, quero recuperar a versão do contrato, a confirmação da assinatura, quem aprovou e o identificador do lançamento. Isso permite reconstruir a decisão."
    ],
    "next": "Como evitar um segundo crédito se a mesma solicitação chegar por dois canais?",
    "support": [
      "[Código da demonstração] A função testarEntrega, em exemplos/compensacao.js, chama a mesma regra dos testes. Nos três primeiros casos, muda a informação disponível sobre a dispensa. No último, a operação já tem um lançamento. As fontes, a sessão e a confirmação são simuladas. A função de decisão não grava dinheiro.",
      "[Estados adicionais] Em produção, pode haver envio pendente, falha, conciliação ou contestação. Se uma mudança retroativa chegar depois do crédito, a equipe precisa definir como tratar uma eventual correção.",
      "[Quem pode agir?] Confira a permissão de leitura antes de consultar a fonte. A aprovação e a escrita têm suas próprias regras. A identidade vem da sessão autenticada. O nome de um aprovador no texto do modelo não comprova que aquela pessoa autorizou a operação.",
      "[Teste do limite] A cláusula diz mais de dez dias. No décimo dia, a multa ainda não se aplica. Teste dez e onze. Depois, troque a entrega indicada no aditivo ou a data de vigência e confira a decisão."
    ],
    "sync": [
      0,
      1,
      2,
      3
    ],
    "refs": [
      "rbac",
      "abac",
      "prov"
    ],
    "visual": "Uma única chamada para E12. O diagrama acompanha os resultados do serviço conforme mudam a evidência sobre a dispensa e o estado da carteira."
  },
  {
    "id": "repeticao",
    "title": "Como evitar dois créditos pelo mesmo pedido?",
    "time": "1min45s",
    "start": 1310,
    "seconds": 105,
    "body": [
      "[21:50  ·  Idempotência] A garantia que queremos é a idempotência. Repetir a mesma operação deve ter o mesmo efeito que executá-la uma vez. No pedido 42, isso significa que os cem reais só entram uma vez na carteira da Ana.",
      "[Mostre 10h00] Às dez horas o agente consulta a venda. O reembolso está pendente. Enquanto o agente prepara a chamada, a Ana fala com a loja por outro canal.",
      "[22:10  ·  Avanço 1  /  10h01] Um minuto depois, o outro canal credita os cem reais. A carteira confirmou o lançamento.",
      "[Aponte para o crédito das 10h01] O agente ainda tem a informação das dez. Mesmo que ele tenha entendido tudo certo, o saldo mudou.",
      "[22:30  ·  Avanço 2  /  10h02] Às dez e dois chega a solicitação do agente. A aplicação verifica se ele pode pedir o reembolso daquele pedido. O serviço consulta a carteira de novo.",
      "[Espere uma previsão antes de avançar] Que resposta vocês esperam?",
      "[22:50  ·  Avanço 3  /  O retorno] REPETIDO. Só entraram os cem reais do primeiro canal. Agora imaginem que os dois consultem antes de qualquer gravação. Ambos vão ler “pendente”. Essa é uma condição de corrida. O resultado depende da ordem em que os dois acessam a carteira.",
      "[Ouça uma sugestão da plateia] O que impede duas gravações?",
      "[23:10  ·  Avanço 4  /  A escrita] Nesta loja, inserir uma linha na carteira já efetiva o crédito integral. Uma chave única por pedido impede a segunda inserção. A outra chamada recupera o lançamento que existe.",
      "[Se a carteira for externa] Com uma carteira externa, eu usaria o mesmo identificador nas tentativas e confirmaria o resultado com o provedor."
    ],
    "cue": "Percorra os horários em ordem. Faça quatro avanços. Se alguém sugerir mais um SELECT, pergunte se as duas leituras ainda poderiam acontecer antes do primeiro lançamento.",
    "next": "Agora a Ana pergunta no chat se o dinheiro entrou. O que a gente pode garantir em cada retorno?",
    "refs": [
      "sql",
      "idem",
      "caso"
    ],
    "speaker": "Pedro Mello",
    "support": [
      "[Créditos parciais e carteiras externas] Se houver duas devoluções válidas, cada uma precisa de um ID e o serviço precisa controlar o saldo restante. Se outra empresa processa o crédito, a chave única local protege só a tabela local. Verifique como o provedor trata repetições e como consultar o resultado.",
      "[O que foi testado?] Os horários são fictícios. O script SQLite executa duas tentativas em sequência. A corrida entre duas transações é uma hipótese para discutir com a plateia.",
      "[Onde conferir?] Em exemplos/verificar.py, pedido_id é a chave primária de creditos. INSERT ... ON CONFLICT (pedido_id) DO NOTHING insere uma linha na primeira tentativa e nenhuma na segunda. O total para a Ana fica em 10.000 centavos, independentemente da frase que o agente enviar."
    ],
    "sync": [
      0,
      2,
      4,
      6,
      8
    ],
    "visual": "Às 10h01, outro canal credita o reembolso. Às 10h02, a proposta do agente chega à carteira. A segunda tentativa acrescenta R$ 0."
  },
  {
    "id": "resposta",
    "title": "O que o agente pode afirmar?",
    "start": 1415,
    "seconds": 70,
    "time": "1min10s",
    "speaker": "Pedro Mello",
    "cue": "Leia a frase como se estivesse respondendo à Ana. Use D três vezes. A chamada continua igual. Mostre como a resposta do serviço muda o que o agente pode dizer. As frases são exemplos fixos.",
    "body": [
      "[23:35  ·  REPETIDO] O agente só pode afirmar o que o serviço confirmou. Para REPETIDO eu diria “O crédito do pedido 42 já consta na carteira”. Se disser “acabei de fazer o reembolso”, a Ana pode entender que recebeu duas vezes.",
      "[23:53  ·  D  /  REVISAR] Aqui a carteira não confirmou o resultado. Eu diria “Ainda estou verificando o crédito do pedido 42”. Um timeout cabe em duas histórias. A carteira pode ter falhado antes de gravar ou ter gravado e perdido a resposta.",
      "[24:11  ·  D  /  PROSSEGUIR] Agora o serviço confirmou que o pedido está elegível. Eu posso dizer “Seu pedido atende às regras de reembolso”. Se o agente disser “o dinheiro já entrou”, meu teste de resposta deve falhar, mesmo que o saldo esteja correto.",
      "[24:29  ·  D  /  NEGAR] Aqui a sessão não tem acesso. O agente encerra a solicitação sem revelar o saldo nem quem fez a compra."
    ],
    "next": "Testamos o que o agente diz à Ana. Como testar o que ele faz com o crédito da Filial Sul?",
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
    "visual": "A solicitação vai ao serviço e o resultado volta ao agente. A rota determina qual resposta tem respaldo. D alterna os cenários."
  },
  {
    "id": "testes",
    "title": "O que deve mudar a decisão?",
    "time": "1min15s",
    "start": 1485,
    "seconds": 75,
    "body": [
      "[24:45  ·  Antes dos testes] Mude um fato de cada vez e confira a resposta e o saldo. Os quatro testes partem da E12, com atraso de doze dias, sem dispensa e com aprovação válida pra F2.",
      "[24:59  ·  Avanço 1  /  Troque a pessoa] Troco a Luísa por outro representante da filial. A beneficiária continua sendo F2 porque a cobertura é a mesma. Se mudar, eu confiro a integração com o Suporte.",
      "[25:12  ·  Avanço 2  /  Confira o aditivo] No segundo teste, apareceu a dispensa assinada e válida pra E12. A aprovação anterior já não basta. Espero que o serviço interrompa o lançamento e registre qual versão mudou a decisão.",
      "[25:27  ·  Avanço 3  /  Verifique a alçada] O aprovador só pode autorizar pagamentos pra outra filial. A operação precisa ser negada. Além de conferir a resposta, eu verificaria se o saldo ficou igual.",
      "[25:42  ·  Avanço 4  /  Repita a chamada] Por último, repito uma solicitação já creditada. Espero recuperar o mesmo lançamento. Se a resposta disser REPETIDO e houver duas linhas na carteira, o teste precisa falhar."
    ],
    "cue": "Cada linha parte da mesma situação inicial. Dê tempo para a plateia prever o resultado e avance uma vez por linha. No quarto avanço, mostre também o que fica registrado.",
    "next": "Alexandre, no pedido 42 bastou consultar a venda. Na E12 cruzamos quatro sistemas. Quando vale construir um modelo comum?",
    "refs": [
      "prov"
    ],
    "speaker": "Pedro Mello",
    "support": [
      "[Como medir] Conte separadamente as propostas erradas, os créditos indevidos e os pedidos legítimos que o serviço recusou. Se o serviço bloquear tudo, pode parecer ótimo na primeira análise. Compare as versões com os mesmos casos.",
      "[Como investigar] Registre a fonte, o ID e a versão do aditivo, a hora da consulta, a política aplicada e a decisão. Prefira referências com acesso controlado a copiar o contrato, a conversa ou os dados pessoais para os logs.",
      "[Teste da integração] Se o conector preencher comprador_id com atendente_id, você pode receber um único ID válido e errado. Use dados de teste com pessoas diferentes nos dois papéis e compare o resultado com o registro de Vendas."
    ],
    "sync": [
      0,
      1,
      2,
      3,
      4
    ],
    "visual": "Tabela de quatro testes independentes e campos da trilha de auditoria."
  },
  {
    "id": "conclusao",
    "refs": [],
    "title": "Conclusão · Alexandre Nascimento",
    "start": 1560,
    "seconds": 25,
    "time": "25s",
    "speaker": "Alexandre Nascimento",
    "support": [
      "[Tempo] Retome a entrega com o exemplo da Olív-IA às 30:15. Volte ao pedido 42 às 33:10. Chame a Glaucia e o Pedro para as perguntas às 35:00."
    ],
    "cue": "Alexandre assume a palavra. Responda à pergunta do Pedro a partir do primeiro teste da tabela. Reserve os dois minutos finais do bloco para voltar ao fone.",
    "body": [
      "[26:00  ·  Alexandre] Pedro, vale formalizar quando várias equipes dependem da mesma definição e chegam a resultados diferentes. Se um serviço confunde quem abriu o chamado com quem recebe a multa, corrigir o prompt de um agente resolve só um dos caminhos."
    ],
    "next": "Comparem o reembolso do fone com a compensação da filial.",
    "visual": "Alexandre Nascimento assume a conclusão e discute quando formalizar o conhecimento usado pelo agente."
  },
  {
    "id": "escolha",
    "title": "Todo agente precisa de uma ontologia formal?",
    "time": "1min35s",
    "start": 1585,
    "seconds": 95,
    "body": [
      "[26:25  ·  À esquerda  /  A venda] Todo agente precisa de uma ontologia formal? Não. Pra devolver o valor do fone, a venda já diz quem comprou e quanto pagou. Se um único serviço cuida disso, uma consulta pelo número do pedido, a verificação de acesso e os testes que vimos podem bastar.",
      "[26:51  ·  À direita  /  A filial] Agora imaginem dois serviços que decidem quem recebe a multa. O primeiro usa o CNPJ da fatura e o segundo consulta a cobertura. Na E12 os dois chegam à Filial Sul. Isso dá uma falsa sensação de que as equipes concordam.",
      "[27:15  ·  Como decidir] Agora a matriz centraliza as faturas e o C9 continua cobrindo a Filial Sul. A cobertura mudou? Não. O vínculo continua sendo C9 com F2. Mas na nossa simulação a divergência entre a filial faturada e a coberta exige revisão antes de qualquer crédito.",
      "[27:38  ·  Até onde formalizar] A pergunta “quem o contrato cobre?” tem uma resposta. A pergunta “já posso pagar?” exige outra verificação. Eu começaria formalizando essa diferença e faria as equipes testarem o cenário em que as filiais divergem."
    ],
    "cue": "Compare os dois desenhos. À esquerda, uma consulta à venda. À direita, várias áreas precisam interpretar a mesma relação. Se perguntarem sobre banco de grafos, o próximo slide mostra uma alternativa.",
    "next": "Precisamos copiar todos os dados pra consultar essas relações?",
    "refs": [
      "ddd",
      "noy"
    ],
    "speaker": "Alexandre Nascimento",
    "support": [
      "[O que pesa na decisão] Considere quem consome esses dados, com que frequência a regra muda, o custo de errar, o tempo de resposta esperado e quem pode manter os mapeamentos. Só contar quantos sistemas existem diz pouco.",
      "[Por onde começar] Escreva a pergunta que a ferramenta precisa responder. Coloque lado a lado os termos de cada sistema e compare dois casos de teste. Se a mesma inferência tiver que ser reutilizada por várias aplicações, avalie quanto vale formalizá-la.",
      "[Outro exemplo] Para Vendas, cliente ativo pode ser um grupo que comprou recentemente. Para Projetos, pode ser uma filial com entrega em andamento. A descrição da ferramenta precisa deixar claro qual pergunta ela responde."
    ],
    "visual": "Uma consulta direta identifica o comprador à esquerda. À direita, CRM, ERP e Contratos referem-se à mesma filial."
  },
  {
    "id": "virtual",
    "title": "É preciso mover todos os dados?",
    "start": 1680,
    "seconds": 135,
    "time": "2min15s",
    "speaker": "Alexandre Nascimento",
    "cue": "Comece pela chamada à esquerda. No primeiro avanço, compare o que se pode copiar com o que é preciso reler. No segundo, descreva o que você revisaria no PR.",
    "body": [
      "[28:00  ·  A ferramenta] Não. Um grafo virtual é uma forma de consultar as relações como um grafo, usando dados que continuam nas fontes de origem. Por exemplo, a ferramenta consultarCobertura recebe E12. Queremos descobrir qual contrato rege a entrega e qual filial ele cobre.",
      "[28:24  ·  Onde entra o MCP] O que é MCP? É o Model Context Protocol, um protocolo que permite a uma aplicação descobrir e chamar ferramentas oferecidas por um servidor. Aqui ele permite chamar consultarCobertura. A definição de cobertura e as permissões ficam no nosso serviço.",
      "[28:49  ·  O grafo virtual] Imaginem duas tabelas. Em entregas, a linha E12 aponta pra C9. Em coberturas, a linha C9 aponta pra F2. O mapeamento do grafo traduz a consulta num JOIN pelo identificador do contrato. A aplicação recebe a filial sem precisar conhecer os nomes das tabelas.",
      "[29:14  ·  Avanço 1  /  O que precisa estar atualizado?] Se a estrutura do grupo muda pouco, talvez compense guardar uma cópia com a versão e a hora da atualização. Já a assinatura pode ter acabado de chegar. Eu consultaria a fonte antes de autorizar. E se ela estiver indisponível, vale a decisão que o Pedro mostrou. A operação fica em revisão.",
      "[29:43  ·  Avanço 2  /  A revisão do PR] No teste da matriz, a consulta de cobertura ainda precisa devolver F2. Se vier a matriz, eu vou examinar a junção com a tabela de faturas. Já o serviço de pagamento deve sinalizar a divergência. Com esses dois testes eu separo o erro de consulta do erro de autorização."
    ],
    "next": "Até aqui a pergunta era quem recebe. E se a diretoria perguntar quanto esse mesmo atraso custou?",
    "support": [
      "[Um exemplo de grafo virtual] O Ontop permite consultar dados relacionais como um grafo por meio de mapeamentos. O MCP leva a chamada à ferramenta. A integração precisa definir o significado das relações, o prazo de atualização e as garantias de leitura e escrita.",
      "[O que revisar] Para E12, peça a origem do contrato, a versão do aditivo e o nome de quem responde pela definição de cobertura. Se o cadastro do grupo divergir do cadastro da filial, o que a ferramenta devolve?",
      "[Cópia ou consulta na fonte?] Defina quanto tempo cada dado pode esperar por uma atualização. Uma cópia antiga pode servir para navegar se a data estiver visível. Antes da escrita, confira a versão do registro e da regra. Ler duas fontes em tempo real não cria uma transação entre elas."
    ],
    "sync": [
      0,
      3,
      4
    ],
    "refs": [
      "ontop",
      "mcp",
      "schema",
      "prov"
    ],
    "visual": "O agente chama a ferramenta via MCP. O serviço combina uma cópia versionada com informações consultadas na origem."
  },
  {
    "id": "qwantyco",
    "title": "Olív-IA e o custo de um atraso",
    "time": "1min35s",
    "start": 1815,
    "seconds": 95,
    "body": [
      "[30:15  ·  Olív-IA] Por enquanto, o custo está em aberto. Vou explicar com um exemplo fictício de uma pergunta que alguém poderia fazer à Olív-IA, a IA corporativa que desenvolvemos na Qwantyco. Cada cliente tem uma instância dedicada e as consultas respeitam as permissões do usuário. Token Free significa que o contrato prevê capacidade sem tarifa por token ou por requisição.",
      "[30:45  ·  Avanço 1  /  A pergunta do orçamento] Imaginem que a diretoria da Filial Sul queira saber quanto o atraso da E12 custou no trimestre. Compras confirmou doze dias de atraso e Contratos confirmou a dispensa. Isso prova que o custo foi zero? Não. A empresa pode ter pago um frete emergencial.",
      "[31:11  ·  Avanço 2  /  A cotação] O Financeiro achou um documento de oitocentos reais pra um frete emergencial. Quem colocaria esse valor no total de despesas do trimestre? É uma cotação. Com esse documento, eu não consigo afirmar que o custo foi oitocentos. Nem que foi zero.",
      "[31:31  ·  Avanço 3  /  A resposta do agente] Eu responderia “A multa foi dispensada. Encontrei uma cotação de frete de oitocentos reais e ainda preciso confirmar se o frete foi contratado e lançado neste trimestre”. A palavra cotação define o que posso afirmar sobre aquele valor."
    ],
    "cue": "Explique o que a Olív-IA faz e o significado de Token Free. Retome o exemplo fictício do ponto de vista de quem contratou o fornecedor. Quando aparecerem os R$ 800, peça um voto antes de mostrar a resposta.",
    "next": "A cotação comprova um preço oferecido. Em engenharia, uma aprovação de deploy comprova exatamente o quê?",
    "refs": [
      "empresa"
    ],
    "speaker": "Alexandre Nascimento",
    "support": [
      "[O que é público] A Qwantyco descreve a Olív-IA como sua IA proprietária, personalizada para cada organização. O site qwantyco.com informa que há um servidor dedicado por cliente e que a capacidade e as condições de expansão são definidas em contrato.",
      "[E os tokens?] O modelo pode continuar processando tokens e consumindo recursos. Token Free significa que a cobrança não varia por token nem por requisição. Para dimensionar a operação, vale perguntar quantas pessoas usam ao mesmo tempo, qual é o volume de dados e quanto tempo cada resposta pode levar. O termo não implica uso gratuito ou capacidade ilimitada.",
      "[O que é fictício] A pergunta sobre orçamento vem do site. Nós criamos a entrega, o contrato, os valores e os exemplos de decisão para a palestra. O desenho e o código de exemplo são independentes da arquitetura da Olív-IA."
    ],
    "sync": [
      0,
      1,
      2,
      3
    ],
    "visual": "O atraso da entrega E12 gerou uma despesa? Compras confirma o atraso, Contratos confirma a dispensa da multa e o Financeiro encontra uma cotação de R$ 800. Falta comprovar a despesa."
  },
  {
    "id": "referencias",
    "title": "O agente pode publicar o commit B?",
    "time": "1min20s",
    "start": 1910,
    "seconds": 80,
    "body": [
      "[31:50  ·  Peça um voto] Ela comprova que alguém aprovou uma versão específica, se essa for a política da equipe. Aqui a Marina revisou o commit A. Depois alguém acrescentou o B ao mesmo pull request. O agente pode publicar B? Com a aprovação de A, não.",
      "[32:14  ·  Avanço 1  /  Aprovação de qual commit?] O erro seria consultar só se existe uma aprovação no PR. Isso equivale a conferir se o Bruno já fez alguma compra na loja. O registro existe, mas está ligado a outro objeto. Qual é o identificador que resolve o problema no deploy? O SHA do commit.",
      "[32:36  ·  Avanço 2  /  Compare os SHAs] Aqui o serviço compara o SHA do commit aprovado com o que vai publicar. São diferentes. O deploy para e a equipe pede uma nova revisão. Pra reproduzir o problema no teste, basta trocar o commit candidato, mantendo o PR e a pessoa que aprovou.",
      "[32:56  ·  A revisão] Eu procuraria no código onde o serviço confere se aquilo que vai executar ainda é o que alguém aprovou."
    ],
    "cue": "Aponte o commit A e o candidato B. No primeiro avanço, mostre a pergunta sobre a aprovação. No segundo, compare os identificadores.",
    "next": "Vamos fechar a revisão do PR da loja com os dois testes que faltavam.",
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
      1,
      2
    ],
    "visual": "Os três palestrantes aparecem juntos. A aprovação está em A e o candidato é B. O teste compara os dois SHAs."
  },
  {
    "id": "revisao",
    "title": "Quem recebe os R$ 100?",
    "start": 1990,
    "seconds": 110,
    "time": "1min50s",
    "speaker": "Alexandre Nascimento",
    "cue": "Antes dos dois primeiros avanços, peça à plateia o nome de quem deve receber. No terceiro, feche o teste. Os valores são calculados pelo mesmo código da demonstração.",
    "body": [
      "[33:10  ·  O PR da abertura] Quem recebe os cem reais? A Ana, porque ela comprou o fone do pedido 42. Pra provar que o serviço usa essa relação, vou fazer dois testes. No primeiro, mantenho a venda e troco apenas quem atendeu. No segundo, mantenho o atendimento e troco quem comprou. Vamos rodar o primeiro.",
      "[33:38  ·  Avanço 1  /  Mude quem atendeu] Continua a Ana. Se aparecesse Bia como destinatária, eu iria conferir se a integração tinha lido o campo de atendente no lugar do campo de comprador. Esse teste passou. Já dá pra aprovar? Vamos manter a Bia no atendimento. Em outra versão desse mesmo teste, a venda registra a Clara como compradora. E agora, quem recebe?",
      "[34:09  ·  Avanço 2  /  Mude quem comprou] Agora o crédito tem que ir pra Clara. Por que eu insisti no segundo teste? Se alguém tivesse escrito “return Ana” no código, o primeiro teria passado. Com os dois, a gente testa se o destino acompanha a compradora quando a venda muda.",
      "[34:35  ·  Avanço 3  /  Feche o teste] A conclusão que eu deixaria no PR é esta. Trocar o atendente deve preservar o destino. Trocar a compradora deve mudar o destino. A ontologia explica a diferença entre os papéis, os dados mostram quem exerceu cada um e o serviço verifica se ainda pode creditar."
    ],
    "next": "Glaucia e Pedro, vamos aplicar esses dois testes a um caso da plateia?",
    "support": [
      "[Como funciona] Cada etapa chama preparar com uma venda de teste ainda sem crédito. Os resultados esperados são Ana, Ana e Clara. Se o dinheiro já tivesse entrado na carteira, uma troca de compradora exigiria outro processo, com contestação e eventual correção.",
      "[Se preferirem o caso do deploy] Nesta equipe, mudar o título do PR preserva a aprovação para o mesmo commit. Trocar o SHA exige uma nova conferência. Peça um exemplo parecido à plateia.",
      "[Para levar ao time] O guia reúne quatro ações para a revisão. Reduza os argumentos da ferramenta, separe a leitura da escrita, confira os termos entre áreas e teste permissão, repetição e rastreabilidade. O link aparece na tela de perguntas."
    ],
    "refs": [
      "caso",
      "tools"
    ],
    "visual": "O fone vermelho e prata volta ao lado do teste do pedido 42. Troque quem atendeu e, depois, quem comprou. A função recalcula o destino do crédito a cada mudança.",
    "sync": [
      0,
      1,
      2,
      3
    ]
  },
  {
    "id": "perguntas",
    "title": "Qual ação passaria nos testes de tipo e daria errado em produção?",
    "time": "10min00s",
    "start": 2100,
    "seconds": 600,
    "body": [
      "[35:00  ·  Glaucia abre a conversa] Pensem numa ferramenta que vocês já têm ou querem dar a um agente. Que ação passaria nos testes de tipo e daria errado em produção? Contem o caso sem dados da empresa. Vamos tentar montar os dois testes juntos. O que pode mudar sem afetar a decisão? E o que tem que mudar o resultado?",
      "[Glaucia  /  Por que o agente precisa de significado e contexto?] Porque o significado determina qual relação consultar e o contexto define quais fatos importam agora. Na loja, “comprador” precisa estar ligado a um pedido específico. Mesmo depois de confirmar a Ana no pedido 42, o agente ainda precisa descobrir se aquele reembolso já foi feito.",
      "[Pedro  /  Como a ontologia chega ao agente?] Ela pode orientar a definição das ferramentas que o agente usa. O agente passa E12 pra consultarCobertura. O serviço consulta os vínculos que a equipe definiu e devolve só o que a sessão permite. Se a assinatura estiver incerta, a ferramenta de decisão pede revisão.",
      "[Pedro  /  Preciso mesmo de um agente?] Se eu consigo desenhar de antemão a sequência inteira, provavelmente consigo implementá-la num fluxo fixo. O agente pode ajudar quando o que eu preciso consultar muda conforme a conversa e o resultado da ferramenta. Aí eu limito os passos e comparo o que ele pediu, o que o serviço fez e o que ele contou pra pessoa.",
      "[Alexandre  /  Por que não resolver com SQL?] Em muitos casos eu resolveria com SQL. Uma view com testes e alguém responsável pode atender muito bem. O trabalho que vem antes é combinar quais registros se relacionam e quais exceções valem. Se várias equipes precisam chegar à mesma conclusão, vale avaliar uma definição comum que elas consigam verificar e manter.",
      "[Glaucia  /  Quando o RAG basta?] Pra responder “qual é a política?”, localizar e citar o documento em vigor pode resolver. Quando o pedido é “aplique a política a esta entrega”, eu preciso saber quem o contrato cobre, se existe uma dispensa válida e se aquela pessoa pode pedir a operação. Mesmo uma busca que sempre devolve o mesmo documento pode deixar tudo isso de fora.",
      "[Alexandre  /  A entrega é um caso real de cliente?] Não. A entrega, os valores e as empresas do cenário são fictícios. A pergunta sobre o impacto dos atrasos no orçamento veio do site da Qwantyco. A cotação de frete é um exemplo de como testar se o agente exige uma despesa confirmada.",
      "[Alexandre  /  O que muda com o Token Free da Olív-IA?] Muda a forma de cobrança. O cliente não paga uma tarifa por token ou por requisição. A capacidade e as condições de expansão ficam no contrato. Pra dimensionar o serviço, eu ainda preciso saber quantas pessoas vão usar ao mesmo tempo, qual é o volume esperado e quanto elas podem esperar pela resposta.",
      "[Glaucia  /  Qual é a diferença entre ontologia e knowledge graph?] A ontologia define conceitos, relações e regras. O grafo de conhecimento organiza fatos sobre entidades e pode incluir a própria ontologia. Se amanhã C9 cobrir outra filial, eu atualizo o vínculo no grafo. O significado de “cobre” pode continuar igual. Os dois podem ser representados em RDF.",
      "[Glaucia  /  Existe ontologia de contexto versus ontologia semântica?] “De contexto” indica o que a gente está modelando. Pode ser o papel de uma pessoa numa atividade, o lugar ou o período de validade. A semântica diz o que essas afirmações significam e o que podemos concluir. Uma ontologia de contexto pode ter semântica formal. A CONON, por exemplo, foi escrita em OWL. No nosso caso, dá pra modelar a cobertura e a vigência juntas.",
      "[Alexandre  /  O schema do banco também expressa semântica?] Sim. O nome comprador_id, a chave estrangeira e as restrições da tabela já dizem algo sobre o que a equipe entende por compra. Se a venda é a fonte que responde por essa relação, eu começaria aí. Com vários consumidores, compararia o custo de manter a definição em cada serviço com o de manter um modelo comum.",
      "[Pedro  /  Dá pra validar isso com JSON Schema, Zod ou Pydantic?] Dá pra fazer a validação de estrutura e acrescentar uma verificação que consulte a venda. No nosso exemplo, o primeiro teste só olhava o formato. Pra conferir o comprador, eu preciso saber de onde veio a venda, se ainda está atualizada e se existe algum caminho que grava sem comparar os IDs.",
      "[Glaucia  /  O histórico do chat já serve como contexto?] Serve pra entender o que a pessoa pediu. Agora, a Ana pode ter falado de dois pedidos na mesma conversa. E uma permissão que ela tinha na hora da primeira mensagem pode ter expirado. Antes de agir, eu confirmo qual é o pedido e consulto o que a sessão permite fazer naquele momento.",
      "[Pedro  /  Se a busca trouxe o documento certo, pra que validar de novo?] Porque o agente pode ler a venda da Ana e ainda mandar o ID do Bruno. Eu mediria separadamente se a busca trouxe a venda, se a proposta apontou pra compradora e se o crédito de fato chegou à carteira certa. Uma falha em cada ponto pede uma correção diferente.",
      "[Glaucia  /  Onde entra o GraphRAG?] GraphRAG usa um grafo na recuperação de informações que vão orientar a resposta do modelo. Por exemplo, a busca pode partir do chamado, chegar ao pedido e encontrar a venda. No pedido 42, uma consulta direta já bastaria. A validação do crédito continua no serviço.",
      "[Pedro  /  Por que o RDFS não rejeita uma propriedade usada de forma incorreta?] Porque o domínio de uma propriedade em RDFS serve para inferir o tipo de quem participa da relação. Se a integração disser por engano que o Bruno fez o pedido 42, o RDFS pode classificá-lo como comprador. Pra detectar o erro, precisamos conferir a venda.",
      "[Pedro  /  O SHACL poderia recusar a proposta pro Bruno?] Poderia, se o grafo incluísse a proposta e a restrição comparasse o destinatário com quem fez a compra. No repositório, o shape SHACL olha só a venda e exige exatamente um comprador identificado. A venda da Ana passa. No nosso código, quem compara a proposta com a venda é o serviço em JavaScript.",
      "[Alexandre  /  E se o próprio cadastro disser que foi o Bruno?] Se o sistema de origem mandar só o Bruno, o teste que exige um comprador pode passar. Eu precisaria recuperar a fonte e a versão do dado e entender como corrigir uma divergência. Dependendo do risco, faz sentido exigir uma evidência independente ou levar o caso pra aprovação de uma pessoa.",
      "[Pedro  /  Como fica um reembolso parcial ou em parcelas?] A chave por pedido ficou restritiva demais. Eu daria um identificador pra cada operação, ligado ao pedido e aos itens devolvidos. Uma nova tentativa da mesma devolução usa a mesma chave. Outra devolução legítima tem outra chave. Na hora de gravar, o serviço ainda precisa garantir que a soma não ultrapasse o valor reembolsável.",
      "[Pedro  /  E se a carteira for de outro fornecedor?] O provedor não participa automaticamente da transação do meu banco. Se o provedor aceitar uma chave de idempotência, eu mando a mesma chave nas tentativas da mesma operação. Se a resposta se perder, tento consultar a operação por esse ID. Sem consulta confiável nem garantia contra duplicidade, eu paro pra conciliar antes de tentar outra vez.",
      "[Pedro  /  Dá pra testar sem chamar a LLM ao vivo?] Foi o que fizemos aqui. A gente entrega propostas conhecidas e testa a decisão. Também vale verificar o que ficou gravado. Em outra bateria de testes, aí sim eu rodo o modelo, troco os nomes, mudo a ordem das mensagens e retiro uma informação. Comparo as propostas erradas, os bloqueios indevidos e os créditos incorretos entre uma versão e outra.",
      "[Alexandre  /  Por onde eu começo no meu time?] Escolha uma ferramenta que já altera algum registro. Pegue um campo que o agente preenche e pergunte quem pode confirmar aquele valor. Leve pra revisão dois casos quase iguais, um em que a operação deve passar e outro em que deve parar. Se as pessoas discordarem do resultado, vocês já sabem qual definição precisa ser discutida.",
      "[44:00  ·  Glaucia encerra] Lembram da pergunta da abertura? Pra testar o reembolso do pedido 42, a gente trocou o atendente e a Ana continuou recebendo. Quando a compradora passou a ser a Clara, o destino mudou. Esse é o exercício que vocês podem levar pro time. Escolham uma ação do agente, identifiquem a relação que determina o resultado e testem o que deve permanecer igual e o que deve mudar. O código e as referências estão no link da tela."
    ],
    "cue": "Glaucia modera. As respostas abaixo são opções para consulta. Escolham as que combinarem com as perguntas da sala. Às 42:00, peça a última pergunta. Reserve o minuto final para a Glaucia fechar.",
    "next": "Em nome de nós três, obrigada ao Tech Leads Club e a vocês pela conversa!",
    "refs": [
      "c1",
      "c2",
      "caso",
      "conon",
      "owl"
    ],
    "speaker": "Glaucia, Pedro e Alexandre",
    "support": [
      "[Se a sala ficar em silêncio] Volte ao commit que a Marina aprovou. Pergunte o que a equipe precisaria conferir se a aprovação fosse de uma versão anterior. Peça a alguém que conte como o sistema faz essa verificação.",
      "[Se pedirem uma referência] Wang e colaboradores apresentam a CONON, uma ontologia de contexto em OWL. Na palestra, usamos um aditivo fictício para explicar como a vigência e a confirmação da assinatura interferem na decisão do agente."
    ],
    "visual": "O fone dá lugar ao Q. A pergunta abre o debate com os três palestrantes e os links para o exercício e as fontes."
  }
];
if (typeof module !== "undefined" && module.exports) module.exports = falasDoPalco;
