/* PsicoTeca | Simulações didáticas locais. Nenhum dado de atendimento. */
(()=>{
'use strict';
const refs={
 "xu": [
  "Xu e Zhang · 2025",
  "A case report of cognitive behavioral therapy for social anxiety",
  "10.3389/fpsyg.2025.1520581",
  "Relato de caso · seção 2.2.3",
  "O relato descreve ansiedade social, evitação, trabalho com previsões e exposição. A apresentação na faculdade é uma situação criada para praticar a entrevista."
 ],
 "zh": [
  "Zhang et al. · 2025",
  "Case Report: An integrative approach to psychotherapy for the mother of a daughter with bulimia nervosa",
  "10.3389/fpsyt.2025.1595758",
  "Relato de caso · seções 4.2.2.1 e 4.2.2.2",
  "O artigo descreve um trabalho sobre triangulação e controle na família. A história aqui muda o motivo da consulta e não atribui à mãe a causa de um transtorno."
 ],
 "av": [
  "Poston e Hanson · 2010",
  "Meta-analysis of psychological assessment as a therapeutic intervention",
  "10.1037/a0018679",
  "Meta-análise · resultados e discussão",
  "A avaliação com devolutiva personalizada e colaborativa apresentou resultados favoráveis, em especial no processo terapêutico. A pesquisa não interpreta um teste específico nem prevê uma reação individual."
 ],
 "mi": [
  "Magill et al. · 2018",
  "A meta-analysis of motivational interviewing process: Technical, relational, and conditional process models of change",
  "10.1037/ccp0000250",
  "Meta-análise · resultados",
  "Condutas incompatíveis com a entrevista motivacional se associaram a mais falas em defesa do comportamento atual. Técnicas compatíveis também podem trazer à tona razões para continuar."
 ],
 "ap": [
  "Apodaca et al. · 2016",
  "Which individual therapist behaviors elicit client change talk and sustain talk in motivational interviewing?",
  "https://pmc.ncbi.nlm.nih.gov/articles/PMC4936274/",
  "Análise sequencial · resultados",
  "Em 92 universitários, perguntas abertas e reflexões foram seguidas tanto por razões para mudar o consumo de álcool quanto por razões para mantê-lo. Explorar os dois lados faz parte da conversa."
 ],
 "ra": [
  "Yeo e Torres-Harding · 2021",
  "Rupture resolution strategies and the impact of rupture on the working alliance after racial microaggressions in therapy",
  "10.1037/pst0000372",
  "Métodos mistos · resultados",
  "Entre 128 participantes nos EUA, microagressões na terapia foram associadas a dificuldades no vínculo. Reparações culturais ativas estiveram ligadas a alianças mais positivas. A situação brasileira é uma adaptação."
 ],
 "gr": [
  "Bryde Christensen et al. · 2021",
  "“Despite the Differences, We Were All the Same”. Group Cohesion in Diagnosis-Specific and Transdiagnostic CBT Groups for Anxiety and Depression: A Qualitative Study",
  "10.3390/ijerph18105324",
  "Entrevistas · seção 3.3",
  "Em 23 entrevistas, os participantes destacaram o pertencimento, o apoio e a ajuda mútua. A dificuldade de compartilhar também podia despertar insegurança nos demais. O episódio de interrupção é fictício."
 ],
 "ve": [
  "MacDonald e Morley · 2001",
  "Shame and non-disclosure: A study of the emotional isolation of people referred for psychotherapy",
  "https://pubmed.ncbi.nlm.nih.gov/11802822/",
  "Diários e entrevistas · resultados",
  "Entre 34 pessoas encaminhadas à psicoterapia, a vergonha e o receio de receber rótulos ou julgamentos apareceram entre os motivos para ocultar experiências. Os registros abrangiam relações além da terapia."
 ],
 "re": [
  "Eubanks, Burckell e Goldfried · 2018",
  "Clinical Consensus Strategies to Repair Ruptures in the Therapeutic Alliance",
  "10.1037/int0000097",
  "Avaliação de especialistas · discussão",
  "Profissionais de diferentes orientações valorizaram compreender a experiência da ruptura e reconhecer a perspectiva do paciente durante o impasse. Trata-se de avaliação profissional, sem teste dessas falas."
 ],
 "al": [
  "Eubanks, Muran e Safran · 2018",
  "Alliance rupture repair: A meta-analysis",
  "10.1037/pst0000185",
  "Meta-análise · primeiro estudo",
  "Em 11 estudos, resolver rupturas esteve associado a melhores resultados. As rupturas podem atingir o vínculo, os objetivos ou a colaboração nas tarefas. Não há um número de falas que determine uma saída."
 ],
 "pr": [
  "Swift et al. · 2018",
  "The impact of accommodating client preference in psychotherapy: A meta-analysis",
  "10.1002/jclp.22680",
  "Meta-análise · resultados",
  "Considerar as preferências dos pacientes esteve associado a menor abandono e resultados mais favoráveis. Os efeitos variaram entre estudos. Um limite pontual não permite prever abandono."
 ],
 "va": [
  "Kuo et al. · 2022",
  "The who and what of validation: an experimental examination of validation and invalidation of specific emotions and the moderating effect of emotion dysregulation",
  "10.1186/s40479-022-00185-x",
  "Experimento · resultados",
  "A resposta à validação variou com a emoção e com a dificuldade de regulação emocional. Reconhecer uma experiência não garante alívio imediato."
 ]
};
const cases=[
 {
  "id": "seminario",
  "name": "Luísa",
  "age": 21,
  "title": "O seminário de sexta",
  "topic": "Ansiedade social",
  "subjects": [
   "tcc",
   "observacao",
   "psicopatologia",
   "sociocognitivas",
   "escolar"
  ],
  "source": "xu",
  "goal": "Investigue a previsão de Luísa antes de propor uma tarefa.",
  "closing": "Luísa sabia o conteúdo e ainda assim esperava que os colegas rissem. Sair trouxe alívio na hora. O receio de apresentar continuou.",
  "steps": [
   {
    "tag": "A primeira pista",
    "ask": "Na sexta eu ia apresentar um seminário. Cheguei até a porta da sala e ouvi meus colegas ensaiando. Dei meia-volta e fui embora. Eu sabia a minha parte de cor.",
    "opts": [
     {
      "say": "O que passou pela sua cabeça ali na porta?",
      "reply": "Vi a cena inteira. Eu travava e meus colegas se olhavam.",
      "why": "A pergunta recupera a previsão que motivou a saída. Isso permite examiná-la junto com Luísa.",
      "refs": [
       "xu"
      ],
      "grade": 2,
      "stop": false,
      "face": "worried"
     },
     {
      "say": "A nota desse trabalho fazia muita diferença pra passar na disciplina?",
      "reply": "Não. Eu já tinha nota pra passar.",
      "why": "A nota dá contexto, mas deixa em aberto o que ela temia naquele instante.",
      "refs": [
       "xu"
      ],
      "grade": 1,
      "stop": false,
      "face": "neutral",
      "factual": true
     },
     {
      "say": "Se sabia tudo, foi só falta de vontade de entrar.",
      "reply": "Eu fui até lá. Nem contei isso pra minha mãe porque ela diria a mesma coisa.",
      "why": "Atribuir preguiça sem investigar o medo torna a conversa mais arriscada para quem já teme julgamento.",
      "refs": [
       "ve",
       "xu"
      ],
      "grade": 0,
      "stop": false,
      "face": "hurt"
     }
    ],
    "face": "worried"
   },
   {
    "tag": "A previsão",
    "ask": "Quando imagino que vou falar na frente da turma, meu rosto esquenta. Se alguém olha pro lado, já acho que está rindo de mim.",
    "opts": [
     {
      "say": "Como você percebe que é de você que estão rindo?",
      "reply": "Na verdade eu vejo o olhar. O resto eu completo sozinha.",
      "why": "Separar observação e interpretação deixa espaço para testar uma hipótese sem negar o medo.",
      "refs": [
       "xu"
      ],
      "grade": 2,
      "stop": false,
      "face": "think"
     },
     {
      "say": "Já tentou respirar fundo antes de apresentar?",
      "reply": "Já. Aí fico conferindo se estou respirando direito.",
      "why": "A estratégia pode ser útil em outro momento. Aqui ela desvia da leitura que Luísa faz dos olhares.",
      "refs": [
       "xu",
       "va"
      ],
      "grade": 1,
      "stop": false,
      "face": "worried"
     },
     {
      "say": "Ninguém liga tanto pra você. Isso é coisa da sua cabeça.",
      "reply": "É por isso que eu prefiro não explicar o que eu sinto.",
      "why": "A correção brusca desqualifica o medo e favorece a omissão de detalhes.",
      "refs": [
       "ve"
      ],
      "grade": 0,
      "stop": false,
      "face": "guard"
     }
    ],
    "face": "worried"
   },
   {
    "tag": "A saída",
    "ask": "Quando voltei pra casa, o coração desacelerou. Depois passei a noite pensando na próxima aula.",
    "opts": [
     {
      "say": "O que mudou logo que você saiu? E o que ficou pra depois?",
      "reply": "Na hora foi um alívio. Agora até abrir o grupo da turma me assusta.",
      "why": "Comparar os dois momentos ajuda a formular o papel do alívio imediato na evitação.",
      "refs": [
       "xu"
      ],
      "grade": 2,
      "stop": false,
      "face": "worried"
     },
     {
      "say": "Você chegou a avisar o professor?",
      "reply": "Mandei um e-mail. Ele deixou apresentar em outra data.",
      "why": "Resolve uma dúvida prática, mas deixa sem exame o contraste entre alívio e medo posterior.",
      "refs": [
       "xu"
      ],
      "grade": 1,
      "stop": false,
      "face": "neutral",
      "factual": true
     },
     {
      "say": "Vamos combinar que você nunca mais se exponha assim.",
      "reply": "Parece ótimo agora. Só que eu ainda preciso defender o trabalho final.",
      "why": "Transformar o afastamento em regra pode estreitar as opções de participação que ela deseja recuperar.",
      "refs": [
       "xu",
       "pr"
      ],
      "grade": 0,
      "stop": false,
      "face": "unsure"
     }
    ],
    "face": "worried"
   },
   {
    "tag": "Um próximo passo",
    "ask": "Eu queria conseguir falar, só não queria que você me mandasse apresentar amanhã.",
    "opts": [
     {
      "say": "Que passo pequeno você toparia testar? O que acha que aconteceria?",
      "reply": "Eu tentaria explicar um slide pra uma amiga e depois perguntar o que ela percebeu.",
      "why": "A tarefa nasce com uma previsão observável e com escolha de tamanho e momento.",
      "refs": [
       "xu",
       "pr"
      ],
      "grade": 2,
      "stop": false,
      "face": "tentative"
     },
     {
      "say": "Podemos deixar a apresentação pra outra consulta.",
      "reply": "Tudo bem. Eu queria sair com alguma ideia, mas pode ser.",
      "why": "O adiamento respeita a hesitação, sem explorar a disposição que ela acabou de manifestar.",
      "refs": [
       "pr"
      ],
      "grade": 1,
      "stop": false,
      "face": "hurt"
     },
     {
      "say": "Ou você apresenta amanhã ou não faz sentido voltar aqui.",
      "reply": "Então eu vou embora. Não foi isso que eu vim buscar.",
      "why": "O ultimato transforma a tarefa em condição para receber escuta. A saída representa uma ruptura possível.",
      "refs": [
       "al",
       "pr"
      ],
      "grade": 0,
      "stop": true,
      "face": "firm"
     }
    ],
    "face": "tentative"
   }
  ],
  "afterPartial": [
   "Não era a nota. Era meu rosto queimando. Se alguém olhasse pro lado, eu ia achar que estava rindo de mim.",
   "A respiração me ocupa na hora. Só que foi saindo da sala que o coração desacelerou. Passei a noite pensando na próxima aula.",
   "Ganhei outra data. E agora? Eu quero falar, mas não quero que me mandem apresentar amanhã."
  ],
  "opening": "Achei que ia ter que apresentar pra turma inteira de uma vez.",
  "focus": {
   "tcc": "Como o medo de ser julgada e o alívio de sair da sala se relacionam?",
   "observacao": "Como descobrir o que Luísa pensou antes de sair da sala?",
   "psicopatologia": "Como o medo de ser julgada afeta a participação de Luísa nas aulas?",
   "sociocognitivas": "Luísa sabe o conteúdo. Ela se sente capaz de apresentá-lo? O que espera dos colegas?",
   "escolar": "O que dificulta a participação de Luísa nas apresentações em sala?"
  },
  "intro": "Luísa faltou ao seminário mesmo sabendo sua parte. Na consulta, conta por que voltou para casa.",
  "afterMood": [
   "worried",
   "worried",
   "tentative"
  ],
  "repairMood": [
   "hurt",
   "tentative",
   "guard",
   "firm"
  ],
  "recallMood": "think"
 },
 {
  "id": "noite",
  "name": "Caio",
  "age": 24,
  "title": "Só nos fins de semana",
  "topic": "Ambivalência e álcool",
  "subjects": [
   "observacao"
  ],
  "source": "ap",
  "goal": "Escute o que o consumo oferece e o que custa ao próprio Caio.",
  "closing": "Uma pessoa pode defender e questionar um hábito na mesma conversa. Escute as razões dela antes de negociar um plano.",
  "steps": [
   {
    "tag": "De quem é a demanda?",
    "ask": "Minha irmã insistiu pra eu vir. Ela acha que eu bebo demais quando saio com meus amigos. Pra mim, é a única hora da semana em que eu desligo.",
    "opts": [
     {
      "say": "E você, o que gostaria de tirar desta conversa?",
      "reply": "Queria entender por que meus domingos estão sumindo.",
      "why": "Devolver a escolha de assunto ajuda a diferenciar a preocupação da família da questão que ele reconhece.",
      "refs": [
       "mi",
       "pr"
      ],
      "grade": 2,
      "stop": false,
      "face": "think"
     },
     {
      "say": "Sua irmã costuma se preocupar com você?",
      "reply": "Desde sempre. Ela é quase uma segunda mãe.",
      "why": "A pergunta abre a história da relação, mas o motivo pessoal para conversar fica em segundo plano.",
      "refs": [
       "ap"
      ],
      "grade": 1,
      "stop": false,
      "face": "neutral",
      "factual": true
     },
     {
      "say": "Se até sua irmã percebeu, você precisa admitir que perdeu o controle.",
      "reply": "Agora são dois contra mim? Eu trabalho a semana inteira.",
      "why": "Confrontar para conseguir uma admissão pode mobilizar argumentos em defesa do comportamento atual.",
      "refs": [
       "mi"
      ],
      "grade": 0,
      "stop": false,
      "face": "angry"
     }
    ],
    "face": "guard"
   },
   {
    "tag": "Dois lados",
    "ask": "Meus amigos se encontram no bar. Se eu não for, vou ficar sozinho. Só que domingo perdi o aniversário do meu sobrinho.",
    "opts": [
     {
      "say": "Você gosta de estar com seus amigos e sentiu falta de ir ao aniversário. Como foi pra você perder a festa?",
      "reply": "Fiquei triste. Eu queria ter visto meu sobrinho abrir o presente.",
      "why": "A reflexão inclui as duas razões. O conflito pode ficar mais claro antes de haver qualquer decisão.",
      "refs": [
       "ap",
       "mi"
      ],
      "grade": 2,
      "stop": false,
      "face": "hurt"
     },
     {
      "say": "A que horas você chegou em casa?",
      "reply": "Perto das quatro. Eu estava com os meus amigos.",
      "why": "Horários podem ser importantes numa avaliação de consumo. Aqui a pergunta deixa o conflito em suspenso.",
      "refs": [
       "ap"
      ],
      "grade": 1,
      "stop": false,
      "face": "neutral",
      "factual": true
     },
     {
      "say": "Você está escolhendo a bebida no lugar da família.",
      "reply": "Você nem me conhece. Eu busco esse menino na escola toda quarta.",
      "why": "O julgamento desloca o esforço para defender a própria identidade.",
      "refs": [
       "mi",
       "ve"
      ],
      "grade": 0,
      "stop": false,
      "face": "angry"
     }
    ],
    "face": "hurt"
   },
   {
    "tag": "A exceção",
    "ask": "Teve uma sexta em que eu fui embora mais cedo. No outro dia até joguei bola.",
    "opts": [
     {
      "say": "O que foi diferente naquela sexta?",
      "reply": "Fui com um amigo que também queria sair cedo. Foi bem mais fácil.",
      "why": "A pergunta explora recursos que ele próprio identificou e dá espaço para falar de mudança.",
      "refs": [
       "ap"
      ],
      "grade": 2,
      "stop": false,
      "face": "warm"
     },
     {
      "say": "Você poderia voltar a jogar todo sábado.",
      "reply": "Até poderia. Depende do horário do jogo.",
      "why": "A sugestão parte de uma pista útil, mas presume qual elemento fez diferença.",
      "refs": [
       "mi",
       "pr"
      ],
      "grade": 1,
      "stop": false,
      "face": "unsure"
     },
     {
      "say": "Então quando você quer consegue. O resto é desculpa.",
      "reply": "Se era pra levar sermão, eu ficava em casa. Vou sair.",
      "why": "A resposta usa uma experiência de sucesso como acusação e fecha o espaço de exploração.",
      "refs": [
       "mi",
       "al"
      ],
      "grade": 0,
      "stop": true,
      "face": "firm"
     }
    ],
    "face": "warm"
   },
   {
    "tag": "Autonomia",
    "ask": "Eu topo pensar nisso, só não quero prometer uma coisa que não vou cumprir.",
    "opts": [
     {
      "say": "O que você quer observar nas próximas saídas, sem fazer uma promessa aqui?",
      "reply": "Vou prestar atenção na hora em que eu queria ir embora e acabei ficando.",
      "why": "A proposta respeita o grau de disposição e permite uma observação definida por ele.",
      "refs": [
       "pr",
       "ap"
      ],
      "grade": 2,
      "stop": false,
      "face": "think"
     },
     {
      "say": "Na próxima vez a gente conversa sobre os domingos.",
      "reply": "Tá bom. Ainda não sei bem o que quero mudar.",
      "why": "Deixa a porta aberta e perde a oportunidade de construir uma pergunta concreta com Caio.",
      "refs": [
       "mi"
      ],
      "grade": 1,
      "stop": false,
      "face": "unsure"
     },
     {
      "say": "Vou anotar que você se recusa a colaborar.",
      "reply": "Pensar não é recusar. Não quero seguir com essa conversa.",
      "why": "Atribui falta de colaboração a uma dúvida e transforma a conversa em coerção.",
      "refs": [
       "al",
       "pr"
      ],
      "grade": 0,
      "stop": true,
      "face": "firm"
     }
    ],
    "face": "tentative"
   }
  ],
  "afterPartial": [
   "Minha irmã só vê o bar. É onde eu encontro os amigos. Mas no domingo eu perdi o aniversário do meu sobrinho.",
   "Você perguntou do horário. Teve uma sexta em que eu saí cedo e no sábado até joguei bola.",
   "Sábado é complicado. Eu topo pensar em mudanças, só não quero prometer o que não vou cumprir."
  ],
  "opening": "Foi bom poder falar dos meus amigos sem ter que defender a bebida.",
  "focus": {
   "observacao": "Como ouvir os motivos que Caio tem para mudar e para continuar bebendo?"
  },
  "intro": "Caio aceitou conversar por insistência da irmã. Ela está preocupada com o quanto ele bebe nas saídas com os amigos.",
  "afterMood": [
   "hurt",
   "think",
   "unsure"
  ],
  "repairMood": [
   "angry",
   "tentative",
   "guard",
   "firm"
  ],
  "recallMood": "neutral"
 },
 {
  "id": "recado",
  "name": "Teresa",
  "age": 48,
  "title": "O recado que sobrou pra ela",
  "topic": "Relações familiares",
  "subjects": [
   "familia",
   "observacao"
  ],
  "source": "zh",
  "goal": "Perceba quando uma terceira pessoa passa a carregar a tensão de um casal.",
  "closing": "Uma coisa é perguntar se a filha chegou bem. Outra é pedir que ela resolva uma conversa entre os pais. Essa diferença ajuda a entender o conflito de Teresa.",
  "steps": [
   {
    "tag": "Uma queixa",
    "ask": "Ontem minha filha demorou pra responder e eu mandei onze mensagens. Ela tem 22 anos e diz que eu sufoco ela.",
    "opts": [
     {
      "say": "Quando ela não responde, o que começa a acontecer com você?",
      "reply": "Minha cabeça dispara. Fico andando pela cozinha com o telefone na mão.",
      "why": "Explorar a experiência de Teresa ajuda a compreender a função das mensagens sem escolher um lado.",
      "refs": [
       "zh",
       "va"
      ],
      "grade": 2,
      "stop": false,
      "face": "worried"
     },
     {
      "say": "Como é a rotina da sua filha hoje? Ela ainda mora com vocês?",
      "reply": "Mora. Faz estágio à tarde e faculdade à noite.",
      "why": "Situa a rotina da filha. A aflição de quem veio conversar ainda fica sem nome.",
      "refs": [
       "zh"
      ],
      "grade": 1,
      "stop": false,
      "face": "neutral",
      "factual": true
     },
     {
      "say": "Onze mensagens? Sua filha tem razão de querer distância.",
      "reply": "Eu já estou com vergonha de contar. Não precisava ouvir mais essa.",
      "why": "Tomar partido reforça o receio de ser julgada e dificulta examinar a própria participação.",
      "refs": [
       "ve",
       "zh"
      ],
      "grade": 0,
      "stop": false,
      "face": "hurt"
     }
    ],
    "face": "worried"
   },
   {
    "tag": "O terceiro lugar",
    "ask": "Às vezes também mando mensagens pra ela por causa do pai. Ele e eu mal conversamos. Quando ele chega tarde, peço pra ela perguntar onde ele estava.",
    "opts": [
     {
      "say": "Como a conversa muda quando é sua filha quem leva a pergunta?",
      "reply": "Com ela ele responde. E eu consigo evitar mais uma discussão.",
      "why": "A sequência permite observar como a tensão entre duas pessoas é deslocada para uma terceira.",
      "refs": [
       "zh"
      ],
      "grade": 2,
      "stop": false,
      "face": "guard"
     },
     {
      "say": "Há quanto tempo vocês estão juntos? Como era a relação de vocês no início?",
      "reply": "Vinte e seis anos. Já fomos muito próximos.",
      "why": "A história do casal pode importar, mas ainda falta entender por que a mensagem passa pela filha.",
      "refs": [
       "zh"
      ],
      "grade": 1,
      "stop": false,
      "face": "sad",
      "factual": true
     },
     {
      "say": "Sua filha é adulta. Ela tem obrigação de ajudar a resolver as brigas de vocês.",
      "reply": "Se você acha isso, vou pedir que ela fale com ele hoje mesmo.",
      "why": "Uma resposta pode soar acolhedora e ainda reforçar a função de intermediária que está gerando conflito.",
      "refs": [
       "zh"
      ],
      "grade": 0,
      "stop": false,
      "face": "neutral"
     }
    ],
    "face": "guard"
   },
   {
    "tag": "Um pedido",
    "ask": "Ontem ela falou que não queria mais ser a mensageira. Fiquei com raiva. Depois chorei no banheiro.",
    "opts": [
     {
      "say": "O que você sentiu quando sua filha disse que não queria mais levar os recados?",
      "reply": "Na hora eu ouvi como se ela estivesse me abandonando.",
      "why": "Reconhecer a dor permite explorar o significado do limite sem pedir que a filha volte a intermediar.",
      "refs": [
       "va",
       "zh"
      ],
      "grade": 2,
      "stop": false,
      "face": "sad"
     },
     {
      "say": "Você já pensou em conversar com ele por conta própria?",
      "reply": "Pensei. Só não sei como seria se a gente começasse a discutir.",
      "why": "Abre uma possibilidade, mas antecipa uma solução sem explorar receios e condições para conversar.",
      "refs": [
       "pr",
       "zh"
      ],
      "grade": 1,
      "stop": false,
      "face": "unsure"
     },
     {
      "say": "Você está usando sua filha. Se continuar assim, vai acabar sozinha.",
      "reply": "Chega. Eu vim pedir ajuda e estou saindo pior. Vou embora.",
      "why": "O rótulo e a ameaça convertem uma hipótese sobre relações em condenação pessoal.",
      "refs": [
       "ve",
       "al"
      ],
      "grade": 0,
      "stop": true,
      "face": "angry"
     }
    ],
    "face": "sad"
   },
   {
    "tag": "Um limite possível",
    "ask": "Eu não quero colocar minha filha no meio. Também não sei se estou pronta pra conversar com ele.",
    "opts": [
     {
      "say": "Da próxima vez que quiser mandar um recado por ela, o que acha que poderia fazer?",
      "reply": "Posso dizer pra ela que aquele recado é meu e que não precisa levar.",
      "why": "Distingue um limite sob controle de Teresa de uma conversa que ainda precisa ser avaliada.",
      "refs": [
       "zh",
       "pr"
      ],
      "grade": 2,
      "stop": false,
      "face": "tentative"
     },
     {
      "say": "Você pode anotar as vezes em que mandar mensagem.",
      "reply": "Posso contar. Mas o difícil é quando quero mandar um recado por ela.",
      "why": "O registro produz informação, mas não distingue contato cotidiano de mediação familiar.",
      "refs": [
       "zh"
      ],
      "grade": 1,
      "stop": false,
      "face": "think"
     },
     {
      "say": "Vamos chamar sua filha e pedir que resolva isso na nossa frente.",
      "reply": "Então eu continuo dependendo dela pra falar com ele?",
      "why": "A proposta repete a dinâmica que Teresa acabou de questionar e pressupõe a participação de outra pessoa.",
      "refs": [
       "zh",
       "pr"
      ],
      "grade": 0,
      "stop": false,
      "face": "unsure"
     }
    ],
    "face": "unsure"
   }
  ],
  "afterPartial": [
   "Mesmo morando na mesma casa, o pai dela e eu mal nos falamos. Quando ele chega tarde, peço pra ela perguntar onde ele estava.",
   "A gente foi se afastando. E ontem minha filha disse que não quer mais ser a mensageira. Fiquei com raiva e depois chorei.",
   "Sobre conversar com ele… não quero colocar minha filha no meio, mas não sei se estou pronta."
  ],
  "opening": "Eu consigo pensar no meu papel sem achar que a culpa toda é minha.",
  "focus": {
   "familia": "O que acontece quando a filha leva os recados de um dos pais para o outro?",
   "observacao": "Como entender o que acontece em casa antes e depois de cada mensagem?"
  },
  "intro": "Teresa procura ajuda por causa das discussões em casa. A filha começou a reclamar das mensagens que recebe da mãe.",
  "afterMood": [
   "guard",
   "sad",
   "unsure"
  ],
  "repairMood": [
   "hurt",
   "hurt",
   "guard",
   "firm"
  ],
  "recallMood": "sad"
 },
 {
  "id": "resultado",
  "name": "Danilo",
  "age": 32,
  "title": "O que esse resultado diz de mim?",
  "topic": "Devolutiva psicológica",
  "subjects": [
   "avaliacao",
   "inteligencia",
   "observacao",
   "etica"
  ],
  "source": "av",
  "goal": "Converse sobre um resultado sem transformar uma tarefa em rótulo pessoal.",
  "closing": "Uma devolutiva colaborativa diferencia o observado, as hipóteses e o que exige outros dados. Não há teste real nem escore clínico aqui.",
  "steps": [
   {
    "tag": "Uma conclusão apressada",
    "ask": "Você disse que eu levei mais tempo em uma das tarefas. Isso quer dizer que eu sou menos inteligente?",
    "opts": [
     {
      "say": "Por enquanto, sabemos só que essa tarefa levou mais tempo. O que mais preocupou você nesse resultado?",
      "reply": "Eu fiquei pensando no que vou contar em casa. E se isso estiver atrapalhando meu trabalho?",
      "why": "Delimita o que foi observado e abre espaço para Danilo dizer o que teme que o resultado signifique.",
      "refs": [
       "av",
       "va"
      ],
      "grade": 2,
      "stop": false,
      "face": "worried"
     },
     {
      "say": "Antes de responder, queria te mostrar o gráfico com os resultados de todas as tarefas.",
      "reply": "Eu vejo uma coluna mais baixa. É essa que me preocupa.",
      "why": "Ver os dados pode ajudar, mas um gráfico sozinho não corrige o significado que ele atribuiu à diferença.",
      "refs": [
       "av"
      ],
      "grade": 1,
      "stop": false,
      "face": "worried"
     },
     {
      "say": "Sim. Esse resultado mostra até onde você consegue chegar.",
      "reply": "Então nem vale a pena tentar mudar de cargo. Prefiro encerrar por aqui.",
      "why": "A fala apresenta um limite global e definitivo sem dados para sustentá-lo. O desfecho dramatiza o custo de um rótulo.",
      "refs": [
       "av",
       "ve"
      ],
      "grade": 0,
      "stop": true,
      "face": "hurt"
     }
    ],
    "face": "worried"
   },
   {
    "tag": "Uma pista do cotidiano",
    "ask": "No trabalho eu reviso cada pedido três vezes. Se passar um erro, a equipe inteira fica até mais tarde.",
    "opts": [
     {
      "say": "Em que situações revisar ajuda? Em quais acaba atrapalhando?",
      "reply": "Quando é uma encomenda grande ajuda. Nos pedidos simples às vezes eu perco o prazo.",
      "why": "Solicitar exemplos contrastantes convida Danilo a avaliar a relação entre tarefa e rotina.",
      "refs": [
       "av"
      ],
      "grade": 2,
      "stop": false,
      "face": "think"
     },
     {
      "say": "Isso acontece desde o seu primeiro emprego?",
      "reply": "Eu acho que comecei no segundo.",
      "why": "A cronologia ajuda a investigar, mas falta entender a função da revisão em contextos diferentes.",
      "refs": [
       "av"
      ],
      "grade": 1,
      "stop": false,
      "face": "neutral",
      "factual": true
     },
     {
      "say": "Pronto, isso confirma que você sempre foi lento.",
      "reply": "Você nem perguntou o que acontece se eu errar.",
      "why": "Selecionar apenas o que confirma a hipótese apaga a explicação que o próprio Danilo trouxe.",
      "refs": [
       "av",
       "re"
      ],
      "grade": 0,
      "stop": false,
      "face": "guard"
     }
    ],
    "face": "guard"
   },
   {
    "tag": "Uma discordância",
    "ask": "Na tarefa eu parei porque achei que tinha entendido a regra errado. Fiquei com vergonha de perguntar.",
    "opts": [
     {
      "say": "Qual parte da regra ficou confusa pra você naquela hora?",
      "reply": "Eu achei que tinha que conferir tudo de novo antes de avançar.",
      "why": "A nova informação merece investigação e registro dos limites de interpretação. Sozinha, ela não determina a causa do resultado.",
      "refs": [
       "av",
       "ve"
      ],
      "grade": 2,
      "stop": false,
      "face": "unsure"
     },
     {
      "say": "É normal ficar nervoso numa avaliação.",
      "reply": "Talvez. Eu ainda queria saber se entendi a regra.",
      "why": "A tentativa de tranquilizar atribui nervosismo sem esclarecer a dúvida sobre a tarefa.",
      "refs": [
       "va",
       "av"
      ],
      "grade": 1,
      "stop": false,
      "face": "unsure"
     },
     {
      "say": "Agora é fácil inventar uma justificativa.",
      "reply": "Eu levei um tempão pra te falar isso. Vou guardar o resto pra mim.",
      "why": "A acusação pune uma revelação difícil e pode reduzir o acesso a informações relevantes.",
      "refs": [
       "ve",
       "re"
      ],
      "grade": 0,
      "stop": false,
      "face": "guard"
     }
    ],
    "face": "ashamed"
   },
   {
    "tag": "O que fica",
    "ask": "Quando eu chegar em casa, como explico o que aconteceu aqui?",
    "opts": [
     {
      "say": "O que ficou claro pra você até aqui? Vamos separar juntos o que vimos do que ainda é dúvida.",
      "reply": "Eu levei mais tempo naquela tarefa. Ainda precisamos entender por quê. É isso?",
      "why": "Uma síntese nas palavras dele permite corrigir mal-entendidos e registrar perguntas em aberto.",
      "refs": [
       "av"
      ],
      "grade": 2,
      "stop": false,
      "face": "unsure"
     },
     {
      "say": "Eu posso escrever um resumo pra você levar.",
      "reply": "Ajudaria. Só que ainda não sei como dizer isso em voz alta.",
      "why": "Um apoio escrito é útil, mas não verifica o sentido que a pessoa está levando da conversa.",
      "refs": [
       "av"
      ],
      "grade": 1,
      "stop": false,
      "face": "unsure"
     },
     {
      "say": "Basta dizer que a avaliação confirmou um déficit.",
      "reply": "Vou sair daqui com mais medo do que entrei.",
      "why": "O roteiro não oferece base para essa conclusão. A interpretação excede as informações disponíveis.",
      "refs": [
       "av",
       "ve"
      ],
      "grade": 0,
      "stop": false,
      "face": "worried"
     }
    ],
    "face": "unsure"
   }
  ],
  "afterPartial": [
   "O gráfico não mostra que eu reviso cada pedido três vezes. Se passar um erro, a equipe inteira fica até mais tarde.",
   "Pensando em quando isso começou, lembrei de uma coisa da tarefa. Achei que tinha entendido a regra errado e fiquei com vergonha de perguntar.",
   "Talvez eu estivesse nervoso. Mas quando eu chegar em casa, como explico o resultado?"
  ],
  "opening": "Eu estava com medo de sair com um rótulo.",
  "focus": {
   "avaliacao": "Como conferir o que Danilo entendeu dos resultados da avaliação?",
   "inteligencia": "O que o tempo de uma tarefa permite concluir sobre a inteligência de Danilo?",
   "observacao": "Como descobrir o que Danilo entendeu da sua explicação?",
   "etica": "Como explicar os limites de um resultado sem rotular Danilo?"
  },
  "intro": "Danilo veio receber os resultados de uma avaliação psicológica. Uma das tarefas levou mais tempo do que ele esperava.",
  "afterMood": [
   "guard",
   "ashamed",
   "worried"
  ],
  "repairMood": [
   "worried",
   "firm",
   "guard",
   "firm"
  ],
  "recallMood": "worried"
 },
 {
  "id": "reuniao",
  "name": "Joana",
  "age": 29,
  "title": "Você também duvidou de mim",
  "topic": "Racismo e ruptura do vínculo",
  "subjects": [
   "social",
   "direitos",
   "etica",
   "observacao"
  ],
  "source": "ra",
  "goal": "Escute uma crítica dirigida a você sem exigir que Joana prove o que viveu.",
  "closing": "Quando a própria conversa vira parte do problema, reparar envolve ouvir o impacto, assumir a sua parte e aceitar que a pessoa pode não querer continuar.",
  "steps": [
   {
    "tag": "O retorno",
    "ask": "Na última sessão eu contei que me senti discriminada no trabalho. Quando você perguntou se era mesmo racismo, eu quase não voltei.",
    "opts": [
     {
      "say": "Eu coloquei sua experiência em dúvida. Sinto muito. Como foi ouvir isso aqui?",
      "reply": "Parecia que eu tinha que trazer uma testemunha até pra terapia.",
      "why": "Assumir a própria intervenção abre espaço para falar da ruptura sem pedir à paciente que cuide da intenção do profissional.",
      "refs": [
       "ra",
       "re"
      ],
      "grade": 2,
      "stop": false,
      "face": "hurt"
     },
     {
      "say": "Obrigada por voltar. Podemos retomar a reunião do começo?",
      "reply": "Posso repetir o que aconteceu. Só não sei se você vai acreditar agora.",
      "why": "Oferece tempo, mas passa por cima do que aconteceu entre os dois na sessão anterior.",
      "refs": [
       "ra"
      ],
      "grade": 1,
      "stop": false,
      "face": "guard"
     },
     {
      "say": "Sem uma prova, eu continuo achando que você interpretou mal.",
      "reply": "Eu não vou ficar me defendendo aqui de novo. Vou encerrar.",
      "why": "Repete a exigência de prova que motivou a queixa. Sair é uma possibilidade do roteiro, sem prever como outra pessoa reagiria.",
      "refs": [
       "ra",
       "al"
      ],
      "grade": 0,
      "stop": true,
      "face": "firm"
     }
    ],
    "face": "hurt"
   },
   {
    "tag": "O custo de explicar",
    "ask": "Meu chefe me chamou de agressiva quando dei uma sugestão. Um colega branco repetiu a mesma ideia. Aí meu chefe elogiou a firmeza dele.",
    "opts": [
     {
      "say": "O que essa diferença de tratamento mudou pra você nas reuniões?",
      "reply": "Passei a escrever tudo que vou dizer. Até ensaio meu tom no banheiro.",
      "why": "A pergunta investiga o impacto concreto da disparidade narrada sem disputar a experiência de Joana.",
      "refs": [
       "ra"
      ],
      "grade": 2,
      "stop": false,
      "face": "worried"
     },
     {
      "say": "Você já conversou com alguém do setor de recursos humanos sobre o que aconteceu na reunião?",
      "reply": "Ainda não. Pensei que você fosse me perguntar como eu fiquei.",
      "why": "O encaminhamento pode ser relevante se ela quiser. Neste momento desvia do efeito da experiência.",
      "refs": [
       "pr",
       "ra"
      ],
      "grade": 1,
      "stop": false,
      "face": "hurt"
     },
     {
      "say": "Talvez você devesse sorrir mais antes de discordar.",
      "reply": "Então o problema é o meu rosto também?",
      "why": "A sugestão desloca para Joana a responsabilidade pelo tratamento desigual. A ironia sinaliza uma possível ruptura.",
      "refs": [
       "ra",
       "re"
      ],
      "grade": 0,
      "stop": false,
      "face": "angry"
     }
    ],
    "face": "angry"
   },
   {
    "tag": "A relação",
    "ask": "Aqui eu também fico escolhendo as palavras. Se eu levantar a voz, você vai achar que sou agressiva?",
    "opts": [
     {
      "say": "Quero entender o que fiz aqui pra você sentir que precisa se vigiar comigo.",
      "reply": "Eu olho pra sua cara o tempo inteiro pra ver se você está duvidando.",
      "why": "A pergunta acolhe uma crítica e permite que Joana descreva como acompanha a reação do profissional.",
      "refs": [
       "re",
       "ra"
      ],
      "grade": 2,
      "stop": false,
      "face": "guard"
     },
     {
      "say": "Pode falar do jeito que quiser. Eu sou uma pessoa tranquila.",
      "reply": "Eu queria conseguir confiar nisso.",
      "why": "A intenção de tranquilizar é compreensível, mas a declaração sobre si pouco repara a experiência dela.",
      "refs": [
       "ra",
       "re"
      ],
      "grade": 1,
      "stop": false,
      "face": "unsure"
     },
     {
      "say": "Se você já decidiu o que eu penso, não vejo por que veio.",
      "reply": "Eu vim tentar conversar. Agora vou embora.",
      "why": "Responder à crítica com rejeição pode inviabilizar a tentativa de reparação que ela iniciou.",
      "refs": [
       "al",
       "ra"
      ],
      "grade": 0,
      "stop": true,
      "face": "angry"
     }
    ],
    "face": "guard"
   },
   {
    "tag": "O combinado",
    "ask": "Se isso acontecer outra vez, eu não quero ter que dar uma aula pra você.",
    "opts": [
     {
      "say": "Faz sentido. É minha responsabilidade rever minhas perguntas. Quer combinar como eu posso checar se entendi você?",
      "reply": "Pergunta o que eu quis dizer antes de explicar por mim. E me dá tempo pra responder.",
      "why": "Assume a parte profissional e negocia uma forma concreta de checagem sem exigir educação sobre racismo.",
      "refs": [
       "ra",
       "pr"
      ],
      "grade": 2,
      "stop": false,
      "face": "firm"
     },
     {
      "say": "Vou prestar mais atenção na próxima vez.",
      "reply": "Espero que sim. Como eu vou perceber a diferença?",
      "why": "Reconhece a preocupação, mas ainda não oferece uma mudança que Joana possa reconhecer.",
      "refs": [
       "re"
      ],
      "grade": 1,
      "stop": false,
      "face": "unsure"
     },
     {
      "say": "Então me entregue uma lista do que eu não posso dizer.",
      "reply": "Isso é exatamente o que eu acabei de pedir pra não fazer. Vou parar por aqui.",
      "why": "O pedido devolve a ela o trabalho que acabou de recusar. A contradição é o ponto central desta decisão.",
      "refs": [
       "ra",
       "al"
      ],
      "grade": 0,
      "stop": true,
      "face": "firm"
     }
    ],
    "face": "firm"
   }
  ],
  "afterPartial": [
   "Tudo bem, vou repetir. Meu chefe me chamou de agressiva. Um colega branco repetiu a sugestão e foi elogiado por ser firme.",
   "Antes de pensar em recursos humanos, quero falar daqui. Se eu levantar a voz, você vai me achar agressiva?",
   "Você diz que é uma pessoa tranquila. Mas se isso acontecer de novo, eu não quero ter que te dar uma aula."
  ],
  "opening": "Hoje você me ouviu até quando eu discordei de você.",
  "focus": {
   "social": "Por que o chefe de Joana considera a mesma fala agressiva ou firme dependendo de quem fala?",
   "direitos": "Como acolher um relato de discriminação racial quando a própria escuta foi posta em dúvida?",
   "etica": "Como responder quando a paciente conta que se sentiu desacreditada por você?",
   "observacao": "Como ouvir uma crítica à sua pergunta na sessão anterior?"
  },
  "intro": "Joana relatou um episódio de racismo no trabalho. Na última sessão, você questionou a interpretação dela. Hoje ela voltou para falar sobre isso.",
  "afterMood": [
   "angry",
   "guard",
   "firm"
  ],
  "repairMood": [
   "angry",
   "guard",
   "guard",
   "firm"
  ],
  "recallMood": "firm"
 },
 {
  "id": "roda",
  "name": "Henrique",
  "age": 39,
  "title": "O silêncio depois da roda",
  "topic": "Pertencimento e grupos",
  "subjects": [
   "grupos",
   "grupos2",
   "observacao"
  ],
  "source": "gr",
  "goal": "Em uma conversa individual após o grupo, investigue o silêncio sem decidir por Henrique o que ele significa.",
  "closing": "Henrique queria concluir o relato. Uma pessoa conseguiu ouvi-lo no corredor. O desafio é criar esse espaço no grupo sem expor o que ele contou em particular.",
  "steps": [
   {
    "tag": "Depois do encontro",
    "ask": "Na reunião do grupo, eu estava contando um problema do trabalho. Quando todo mundo começou a me dar conselho, parei de falar. Só fiquei até o fim porque ia ser estranho sair.",
    "opts": [
     {
      "say": "O que estava acontecendo pra você enquanto ouvia os conselhos?",
      "reply": "Eu ainda estava tentando terminar a história. Ninguém percebeu.",
      "why": "A pergunta abre mais de uma interpretação para o silêncio e situa a experiência de pertencimento.",
      "refs": [
       "gr"
      ],
      "grade": 2,
      "stop": false,
      "face": "hurt"
     },
     {
      "say": "Você lembra quantas pessoas deram conselho?",
      "reply": "Umas três. Eu parei de contar.",
      "why": "A quantidade ajuda a reconstruir a cena, mas ainda não explica a interrupção da fala.",
      "refs": [
       "gr"
      ],
      "grade": 1,
      "stop": false,
      "face": "neutral",
      "factual": true
     },
     {
      "say": "Com esse silêncio, parece que você nem quer fazer parte do grupo.",
      "reply": "Eu estava tentando participar. Você também não viu?",
      "why": "Atribui falta de interesse a um comportamento ambíguo. Henrique contesta a interpretação.",
      "refs": [
       "gr",
       "re"
      ],
      "grade": 0,
      "stop": false,
      "face": "angry"
     }
    ],
    "face": "hurt"
   },
   {
    "tag": "Uma crítica",
    "ask": "Você estava coordenando. Achei que ia me devolver a palavra, mas você olhou o relógio.",
    "opts": [
     {
      "say": "Eu olhei o relógio e não te devolvi a palavra. O que você pensou naquele momento?",
      "reply": "Pensei que até você estava com pressa de me ouvir terminar.",
      "why": "Reconhecer a ação específica permite que ele descreva o impacto sem discutir as intenções do coordenador.",
      "refs": [
       "re"
      ],
      "grade": 2,
      "stop": false,
      "face": "hurt"
     },
     {
      "say": "Eu precisava garantir que a reunião terminasse no horário.",
      "reply": "Entendo. Eu também tinha hora pra sair.",
      "why": "O horário é legítimo. A concordância de Henrique pode encerrar o assunto antes de esclarecer o desconforto.",
      "refs": [
       "re",
       "gr"
      ],
      "grade": 1,
      "stop": false,
      "face": "neutral"
     },
     {
      "say": "Se quisesse terminar, era só falar mais alto.",
      "reply": "Disputar espaço é o que eu faço o dia inteiro no serviço.",
      "why": "Converte uma dificuldade coletiva e de coordenação em falha individual.",
      "refs": [
       "gr",
       "al"
      ],
      "grade": 0,
      "stop": false,
      "face": "guard"
     }
    ],
    "face": "hurt"
   },
   {
    "tag": "Uma exceção",
    "ask": "Antes de ir embora, uma pessoa ficou comigo no corredor e perguntou como a história terminava. Foi a melhor parte.",
    "opts": [
     {
      "say": "O que ela fez que ajudou você a continuar?",
      "reply": "Ela esperou. Não tentou consertar nada.",
      "why": "Uma experiência de apoio entre membros oferece pistas de como favorecer a participação.",
      "refs": [
       "gr"
      ],
      "grade": 2,
      "stop": false,
      "face": "warm"
     },
     {
      "say": "Que bom que você fez uma amizade.",
      "reply": "Foi uma conversa boa. Não sei se somos amigos.",
      "why": "A leitura positiva vai além do que ele disse e pode apagar o ingrediente útil da experiência.",
      "refs": [
       "gr",
       "va"
      ],
      "grade": 1,
      "stop": false,
      "face": "unsure"
     },
     {
      "say": "Viu como o grupo funciona? Você está reclamando sem motivo.",
      "reply": "Um momento bom não apaga o resto. Vou embora por hoje.",
      "why": "Usa a exceção para invalidar o restante da experiência e encerrar a crítica.",
      "refs": [
       "re",
       "al"
      ],
      "grade": 0,
      "stop": true,
      "face": "firm"
     }
    ],
    "face": "warm"
   },
   {
    "tag": "Voltar ou não",
    "ask": "Quero tentar mais uma vez. Só não quero que você conte pra turma o que eu te disse aqui.",
    "opts": [
     {
      "say": "Posso propor uma rodada sem interrupções, sem citar nossa conversa. Como seria isso pra você?",
      "reply": "Assim eu tentaria. Queria poder passar a vez se precisasse.",
      "why": "Negocia uma mudança no manejo coletivo que preserva o limite apresentado por Henrique.",
      "refs": [
       "gr",
       "pr"
      ],
      "grade": 2,
      "stop": false,
      "face": "tentative"
     },
     {
      "say": "Então vamos esperar pra ver como vai ser o próximo encontro.",
      "reply": "Posso esperar. E se começarem a me interromper outra vez?",
      "why": "Respeita o pedido de reserva, mas não combina como manejar o obstáculo que ele identificou.",
      "refs": [
       "gr",
       "pr"
      ],
      "grade": 1,
      "stop": false,
      "face": "worried"
     },
     {
      "say": "Vou abrir o grupo contando sua queixa. Assim todos aprendem.",
      "reply": "Eu pedi justamente o contrário. Não vou participar disso.",
      "why": "A proposta ignora um limite explícito. A recusa é um desfecho possível de uma ruptura de confiança.",
      "refs": [
       "al",
       "pr"
      ],
      "grade": 0,
      "stop": true,
      "face": "angry"
     }
    ],
    "face": "tentative"
   }
  ],
  "afterPartial": [
   "Eram umas três pessoas dando conselho. Você estava coordenando. Achei que ia me devolver a palavra, mas você olhou o relógio.",
   "O tempo acabou e uma pessoa ficou comigo no corredor. Ela perguntou como a história terminava. Foi a melhor parte.",
   "Não sei se virou amizade. Quero voltar, mas não quero que você conte pra turma o que eu te disse aqui."
  ],
  "opening": "Eu consegui terminar de falar aqui.",
  "focus": {
   "grupos": "Como as interrupções influenciam o sentimento de pertencer ao grupo?",
   "grupos2": "Que mudanças na coordenação podem abrir espaço para a fala de Henrique?",
   "observacao": "Como investigar por que Henrique se calou sem presumir o motivo?"
  },
  "intro": "Você coordenou um encontro de grupo. Henrique, que parou de falar no meio do relato, pediu uma conversa em particular depois da reunião.",
  "afterMood": [
   "hurt",
   "warm",
   "guard"
  ],
  "repairMood": [
   "hurt",
   "firm",
   "guard",
   "firm"
  ],
  "recallMood": "neutral"
 }
];
const repairs={
 "seminario": [
  "Era importante pra mim você acreditar que eu tentei.",
  "Você foi até a sala e eu acabei julgando o seu esforço. O que eu deixei de ouvir?",
  "Que eu queria muito entrar. Só de você perguntar assim já dá pra tentar contar.",
  "Eu queria muito entrar."
 ],
 "noite": [
  "Você está me ouvindo ou tentando me convencer?",
  "Eu me adiantei e falei por você. Qual parte da sua experiência ficou de fora?",
  "Eu ainda tenho dúvidas. Quero poder dizer isso sem ter que me defender.",
  "Eu quero decidir o que fazer."
 ],
 "recado": [
  "Eu queria que você entendesse como é difícil estar no meio disso.",
  "Tomei uma posição sem entender o que isso custa a você. Como foi me ouvir?",
  "Eu me senti encurralada. Posso contar uma coisa que acontece lá em casa?",
  "Eu já me cobro bastante."
 ],
 "resultado": [
  "Agora estou com receio de contar as coisas e elas virarem uma conclusão sobre mim.",
  "Eu me precipitei. O que você gostaria que eu reconsiderasse?",
  "Quero que você ouça como eu faço as coisas antes de me definir por uma tarefa.",
  "Um resultado não conta a história inteira."
 ],
 "reuniao": [
  "Reparou em quem você está colocando a responsabilidade?",
  "Eu coloquei em você a responsabilidade pelo modo como te trataram. Sinto muito. O que isso mudou aqui?",
  "Ainda estou com o pé atrás. Mas você percebeu o que fez.",
  "Eu não queria ter que me justificar."
 ],
 "roda": [
  "Você reparou que eu estou tentando explicar o que faltou naquela roda?",
  "Eu tirei uma conclusão sobre você. Como foi ouvir isso de quem coordenou o encontro?",
  "Foi como ser interrompido de novo. Quero que você ouça até o fim.",
  "Meu silêncio também tinha um motivo."
 ]
};
const names=['Pode prejudicar','Parcial','Mais adequada aqui'];
const unique=arr=>[...new Set(arr)];
const risk=s=>s.log.reduce((sum,t)=>Math.max(0,sum+(t.factual?0:[3,1,-1][t.grade])-(t.repair&&t.grade===2?1:0)),0);
function prepare(c){
 return {c,step:0,log:[],repair:false,done:false,exit:false};
}
function current(s){
 if(!s.repair){
  const step=s.c.steps[s.step],last=s.log?.at(-1);
  if(!last||last.repair||last.grade!==1)return step;
  return {...step,ask:s.c.afterPartial[s.step-1],face:s.c.afterMood[s.step-1]};
 }
 const [ask,say,reply]=repairs[s.c.id];
 return {tag:'Retomar o vínculo',face:s.c.repairMood[0],ask,opts:[
 {say,reply,face:s.c.repairMood[1],grade:2,refs:['re','al'],why:'Reconhece sua participação na tensão e pergunta pelo impacto. A pessoa pode aceitar continuar e ainda manter reservas.'},
 {face:s.c.repairMood[2],say:'Não era minha intenção. Podemos seguir com o assunto?',reply:'A gente pode continuar. Eu só vou pensar melhor antes de falar.',grade:1,refs:['re','ve'],why:'Explicar a intenção sem verificar o efeito deixa a queixa em aberto. A concordância pode coexistir com receio.'},
 {face:s.c.repairMood[3],say:'Você está levando pro lado pessoal. Eu só disse a verdade.',reply:'Eu tentei te explicar como foi pra mim. Prefiro encerrar agora.',grade:0,refs:['re','al'],why:'Defender seu julgamento logo após a pessoa sinalizar incômodo repete a ruptura. A saída é uma decisão narrativa.',stop:true}
 ]};
}
function choose(s,o){
 if(s.done)return;
 const prev=s.log, before=risk(s), last=prev.at(-1),state=current(s);
 const item={...o,refs:[...o.refs],ask:state.ask,tag:state.tag,repair:s.repair,step:s.step,echo:'',note:''};

 const prior=prev.find(t=>t.grade===0),strong=prev.find(t=>t.grade===2);
 const repeated=!!prior&&o.grade===0&&!s.repair;
 if(repeated){
  item.echo='Antes você disse ‘'+prior.say+'’ Agora eu me sinto assim de novo.';
  item.note='A nova intervenção soma-se a uma ruptura anterior, mesmo que tenha havido uma tentativa de reparação.';
  item.refs.push('al');
 }else if(!s.repair&&o.grade===0&&strong){
  item.echo='Quando você disse ‘'+strong.say+'’ eu achei que podia falar.';
  item.note='O contraste com uma fala anterior que favoreceu a abertura torna a mudança de postura perceptível.';
  item.refs.push('al');
 }else if(!s.repair&&prior&&before>=2&&o.grade===2){
  item.face='hurt';item.echo='Ainda estou pensando naquilo que você disse. ‘'+prior.say+'’';
  item.note='A frase atual convida à colaboração. Na simulação, a ruptura anterior ainda pesa e a abertura é cautelosa.';
  item.refs.push('re');
 }else if(!s.repair&&before>=2&&o.grade===1&&!o.factual){
  item.face='guard';item.echo='Acho que vou deixar uma parte pra depois.';
  item.note='Perguntas que passam ao lado da preocupação principal se acumularam. O roteiro representa essa distância pela redução do relato.';
  item.refs.push('ve');
 }else if(!s.repair&&s.step===3&&prev.every(t=>t.grade===2)&&o.grade===2){
  item.echo=s.c.opening;
  item.note='O roteiro reconhece a sequência de respostas colaborativas com uma fala de maior abertura. Isso não indica melhora clínica.';
  item.refs.push('al');
 }else if(!s.repair&&last?.grade===1&&!last.factual&&o.grade===2&&s.step>1){
  item.face=s.c.recallMood;item.echo=repairs[s.c.id][3];item.note='Depois de um ponto pouco explorado, a pessoa volta ao tema que considera importante.';item.refs.push('re');
 }
 s.exit=!!o.stop||repeated;
 if(repeated&&!o.stop)item.reply+=' Por hoje eu vou parar por aqui.';
 if(s.exit){item.refs.push('al');item.note+=' A saída nesta cena é uma possibilidade dramatizada. Nenhum estudo estabelece esse ponto de corte.'}
 item.refs=unique(item.refs);
 prev.push(item);
 if(!s.repair)s.step++;
 s.done=s.exit||s.step===s.c.steps.length;
 s.repair=!s.done&&!item.repair&&o.grade===0;
 // A expressão segue a fala escrita, inclusive nas lembranças e no encerramento.
 item.mood=item.face;

 return item;
}
function recommendation(s,t){
 return current({c:s.c,step:t.step,repair:t.repair}).opts[0];
}
const styles={
 seminario:['#ce8764','#8c493d','#33232d','#447e82','#bcd8c7',0],
 noite:['#ae6949','#6c3932','#211d27','#5b759c','#bfd5ec',1],
 recado:['#e4aa85','#a16050','#754239','#984958','#eed7bf',2],
 resultado:['#925133','#572b27','#251c22','#416355','#c5d9c4',3],
 reuniao:['#864429','#4b2324','#251b29','#a95832','#f1c894',4],
 roda:['#e5ac89','#9e5c50','#453d42','#5d537d','#d2ccec',5]
};
function portrait(c,mood='listen',small=false){
 const [skin,shade,hair,cloth,light,n]=styles[c.id],id='ptc'+n+(small?'p':'s');
 const open=mood==='warm',sad=mood==='hurt'||mood==='sad',guard=mood==='guard',female=[0,2,4].includes(n);
 // Inclinação, altura, olhar, sobrancelhas e desenho da boca para cada fala.
 const [tilt,drop,gaze,down,outer,inner,curve]=({
  neutral:[0,0,0,0,-14,-14,216],listen:[0,0,0,0,-14,-14,217],
  warm:[-3,0,0,0,-13,-15,225],tentative:[-4,0,1,0,-13,-17,218],
  hurt:[-5,4,-2,1,-10,-21,206],sad:[-3,8,-2,2,-9,-21,204],
  ashamed:[6,9,3,2,-10,-19,210],angry:[0,1,0,0,-20,-8,209],
  firm:[1,-2,0,0,-17,-11,215],worried:[-2,2,1,0,-12,-22,209],
  unsure:[6,0,-3,0,-12,-18,213],think:[4,4,3,1,-14,-15,216],
  guard:[6,1,-3,0,-15,-11,213]
 })[mood];
 const color=(a,b)=>`<linearGradient id="${id+a}" x2="1" y2="1"><stop stop-color="${b[0]}"/><stop offset="1" stop-color="${b[1]}"/></linearGradient>`;
 const url=a=>`url(#${id+a})`,curl=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}"/>`;
 const back=[
 '<path d="M151 256Q119 239 137 180Q112 157 141 125Q154 55 220 65Q306 49 310 142Q336 155 318 205L329 280L245 304Z"/>',
 '', '<path d="M151 211Q124 191 145 123Q155 54 224 63Q299 52 311 137Q300 170 320 218Q304 258 268 247L170 258Z"/>','',
 Array.from({length:24},(_,i)=>curl(229+73*Math.sin(i*.262),140+82*Math.cos(i*.262),26+(i*7)%15)).join('')+curl(230,128,90),''][n];
 const fringe=[
 'M164 162Q144 126 165 93Q186 56 239 75Q288 56 307 124L293 183L284 135Q260 138 237 99Q204 143 174 141Z',
 'M164 161Q140 147 151 121Q140 82 182 80Q196 55 218 67Q249 46 269 72Q309 70 305 125L293 166L281 129Q248 112 215 123Q186 129 174 120Z',
 'M163 166Q130 114 175 86Q225 44 272 82Q316 113 295 168L282 149Q254 130 251 101Q219 147 169 150Z',
 'M165 153Q140 103 180 86Q222 66 266 85Q309 103 296 161L285 142L279 122Q252 113 231 120Q192 114 176 123Z',
 'M162 164Q126 102 188 73L256 68Q319 94 295 161L278 144Q272 117 242 130Q218 133 207 108Q203 136 173 136Z',
 'M165 165Q146 136 162 111Q136 87 161 71Q180 87 207 68Q252 39 275 84Q313 93 296 163L287 139Q285 104 266 103Q231 126 178 116Z'][n];
 const eye=(x,side)=>`<g transform="translate(${x} 170) scale(${side} 1)">
 <path d="M-15 ${outer} Q-1 ${Math.min(outer,inner)-4} 17 ${inner+(mood==='unsure'?side*4:0)}" stroke="${hair}" stroke-width="${female?4:5.5}" fill="none" stroke-linecap="round"/>
 <g class="ptc-eye"><path d="M-12 1Q0 ${open?-7:-10} 12 1Q1 8-12 1" fill="#ffede0"/>
 <circle cx="${gaze*side}" cy="${down}" r="5" fill="${hair}"/><circle cx="${gaze*side-1}" cy="${down-1.4}" r="1.4" fill="white"/>
 <path d="M-13 1Q0 ${open?-8:-11} 12 1" stroke="${hair}" stroke-linecap="round" stroke-width="2.6" fill="none"/></g>
 ${n===2||n===5?`<path d="M-13 10Q0 16 10 10" fill="none" stroke="${shade}" opacity=".5" stroke-width="1.5"/>`:''}</g>`;
 const face=`<g transform="rotate(${tilt} 230 250) translate(${guard?6:0} ${drop})">
 <g fill="${skin}">${curl(165,177,15)}${curl(295,177,15)}</g>
 <path d="M164 153Q156 84 230 84Q302 84 296 154L288 206Q285 222 254 244Q230 260 206 244Q174 222 172 206Z" fill="${skin}"/>
 ${[1,5].includes(n)?`<path d="M169 174Q180 212 200 211Q230 191 259 211Q280 211 291 174L288 207Q284 231 252 250Q229 262 207 250Q178 231 172 208Z" fill="${hair}" opacity="${n===5?.88:.48}"/>`:''}
 <path d="${fringe}" fill="${hair}"/>
 ${n===1?`<g fill="${hair}">${Array.from({length:10},(_,i)=>curl(162+i*14,97-Math.sin(i*.34)*17,15+i%5)).join('')}</g>`:''}
 ${n===2||n===5?'<path d="M162 108Q179 90 189 88M169 115Q181 100 198 97M272 95Q289 109 291 130" stroke="#e3cfc1" fill="none" stroke-width="3" opacity=".55"/>':''}
 ${eye(202,1)}${eye(258,-1)}
 <path d="M230 173L224 192Q228 196 236 193" stroke="${shade}" fill="none" stroke-linecap="round" stroke-width="3"/>
 <path d="M213 216Q230 ${curve} 247 216" stroke="${n===5?'#e8a086':n===1?'#451e23':'#713530'}" fill="none" stroke-width="3.5" stroke-linecap="round"/>
 ${n===0?'<g opacity=".6" fill="#884332"><circle cx="189" cy="188" r="1.5"/><circle cx="194" cy="191" r="1.3"/><circle cx="202" cy="187" r="1.7"/><circle cx="260" cy="188" r="1.5"/><circle cx="267" cy="191" r="1.6"/></g>':''}
 ${female?`<g stroke="#ffdb87" stroke-width="3" fill="none">${curl(161,196,n===4?11:5)}${curl(299,196,n===4?11:5)}</g>`:''}
 ${n===3||n===2?`<g stroke="${n===2?'#76324a':'#251f23'}" stroke-width="4" fill="none"><rect x="176" y="154" width="47" height="34" rx="14"/><rect x="237" y="154" width="47" height="34" rx="14"/><path d="M223 166Q230 162 237 166M176 162L162 157M284 162L297 157"/></g>`:''}
 </g>`;
 return `<svg class="ptc-view" viewBox="${small?'60 6 340 340':(window.matchMedia?.('(max-width:780px)').matches?'0 -32 460 429':'0 0 460 429')}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
 ${color('room',[light,'#b7a49c'])}${color('coat',[cloth,'#262947'])}${color('seat',['#556067','#313745'])}
 </defs><path fill="${url('room')}" d="M0 0h460v429H0z"/>
 <path fill="#fff4dd" opacity=".45" d="M0 0h119v196H0z"/><path stroke="#fff8e5" stroke-width="8" fill="none" d="M65 0v196M0 105h116M0 196h126"/>
 <path fill="#fff6dd" opacity=".28" d="M0 200L460 19v127L0 337Z"/>
 <path fill="#906d58" d="M352 35h81v106h-81z"/><path fill="#fcf2df" d="M357 40h71v96h-71z"/><path fill="${cloth}" opacity=".78" d="M365 123v-13q19-38 55-41v54Z"/><circle cx="383" cy="71" r="11" fill="#e09a65"/>
 <g transform="translate(${n%2?375:13},212)"><path d="M5 44h70l-9 65H14Z" fill="#95644b"/><path fill="#57776b" d="M39 49Q-13 31 3-12Q34-5 39 49M41 49Q75-16 88 2Q95 23 41 49M40 49Q9-23 43-59Q64-42 40 49"/><path d="M-25 109h120v110H-25Z" fill="#7f5645"/></g>
 <rect x="82" y="190" width="296" height="251" rx="58" fill="${url('seat')}"/><path d="M101 319V249Q101 207 141 207H319Q358 207 358 249V319" stroke="#ffffff" fill="none" opacity=".13" stroke-width="3"/>
 <g class="ptc-person" data-expression="${mood}"><g fill="${hair}">${back}</g>
 <path fill="${url('coat')}" d="M79 429L100 326Q105 286 145 277L204 258H256L315 277Q355 286 360 326L381 429Z"/>
 <path fill="${skin}" d="M202 222H258V263L280 270Q264 307 230 313Q196 307 180 270L202 263Z"/><path fill="${shade}" opacity=".52" d="M202 222H258V247L203 268Z"/>
 ${n===2||n===3?'<path d="M181 268L230 314L278 268L301 277L266 328L230 314L194 328L158 277Z" fill="#fff0d8"/><path stroke="#fff0d8" opacity=".6" d="M230 314V429" stroke-width="3"/>':`<path d="M175 270Q229 358 285 270" stroke="${light}" opacity=".7" stroke-width="5" fill="none"/>`}
 ${face}
 <path d="M127 308L156 416M333 308L304 416" stroke="#101731" opacity=".18" stroke-width="5" fill="none"/>
 ${guard||sad?`<path d="M150 361l127-18q50-10 51 7t-54 29l-107 20Z" fill="${skin}"/><path d="M336 329Q368 393 339 403L140 378Q124 357 146 345L296 359Z" fill="${cloth}"/>`:`<path d="M144 376Q222 382 254 415L268 429H169Z" fill="${skin}"/><path d="M310 380Q235 389 196 429H289Z" fill="${skin}"/><path d="M101 337Q72 425 115 429H201L182 374Z M359 337Q388 425 345 429H259L278 374Z" fill="${cloth}"/>`}
 </g>
 <path d="M-12 429Q25 363 143 414L186 429M472 429Q410 377 372 418L360 429" fill="#28283b" opacity=".86"/>
 </svg>`;
}
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const arrow='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12H20M13 5L20 12L13 19"/></svg>';
function shelf(key){
 const related=cases.filter(c=>c.subjects.includes(key));
 if(!related.length)return '<section class="ptc-list ptc-empty"><h2>Estudos de caso</h2><p role="status">Ainda não há estudos de caso para esta disciplina.</p></section>';
 const cards=related.map(c=>`<button type="button" data-ptc-start="${c.id}" style="--case:${styles[c.id][4]}">
 <span aria-hidden="true" class="ptc-portrait">${portrait(c,'listen',true)}</span>
 <span class="ptc-copy"><small>${esc(c.topic)}</small><b>${esc(c.title)}</b>
 <span class="ptc-focus">${esc(c.focus[key])}</span>
 <span class="ptc-invite"><span>${c.name} · ${c.age} anos</span><span>Iniciar ${arrow}</span></span></span></button>`).join('');
 return `<section class="ptc-list"><div class="ptc-label">Prática de entrevista</div><h2>Estudos de caso</h2>
 <p>Escolha como responder em cada momento. No fim, reveja o que aconteceu na conversa.</p>
 <div class="ptc-cards${related.length===1?' ptc-single':''}">${cards}</div>
 <p class="ptc-disclaimer">Simulações com personagens fictícios. As referências estão disponíveis em cada caso.</p></section>`;
}
let dialog,session,phase,tab,order,origin,priorFocus;
const button=(id,label,cls='')=>`<button type="button" class="${cls}" data-ptc="${id}">${label}</button>`;
function shuffle(){
 order=[0,1,2];
 for(let i=2;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
}
function start(c){
 session=prepare(c);tab='';phase='ask';shuffle();draw();
}
function open(c,b){
 if(dialog?.open)return;
 origin=b;const d=document.createElement('dialog');dialog=d;
 d.className='ptc-dialog';d.setAttribute('aria-label','Estudo de caso · '+c.name);
 document.body.append(d);
 d.addEventListener('close',()=>{d.remove();if(dialog===d){dialog=null;session=null;document.documentElement.classList.remove('ptc-playing');if(origin?.isConnected)origin.focus({preventScroll:true})}});
 d.addEventListener('cancel',e=>{if(tab){e.preventDefault();view('')}});
 d.addEventListener('click',click);d.showModal();document.documentElement.classList.add('ptc-playing');start(c);
}
function view(next){
 const scroller=dialog.querySelector('.ptc-content');
 if(!tab)priorFocus=scroller.scrollTop;
 tab=next;draw();if(!tab)dialog.querySelector('.ptc-content').scrollTop=priorFocus||0;
}
function click(e){
 const b=e.target.closest('[data-ptc]');if(!b||!session)return;
 const a=b.dataset.ptc,s=session;
 if(a==='close'){dialog.close();return}
 if(a==='notes'&&phase!=='summary')return;
 if(['sources','notes','back'].includes(a)){view(a==='back'?'':a);return}
 if(a==='reset'){start(s.c);return}
 if(tab)return;
 if(a==='next'&&phase==='reply'){phase=s.done?'summary':'ask';shuffle();draw();return}
 if(phase==='ask'&&a.startsWith('opt-')){
  const o=current(s).opts[Number(a.slice(4))];if(!o)return;
  choose(s,o);phase='reply';draw();
 }
}
const urlFor=link=>link.startsWith('https:')?link:'https://doi.org/'+link;
const sourceIds=c=>unique([c.source,...c.steps.flatMap(st=>st.opts.flatMap(o=>o.refs)),'re','al','ve']);
function paper(id,detailVisible=true){
 const [author,title,url,method,detail]=refs[id];
 return `<article class="ptc-paper"><small>${method}</small><h4>${author}</h4>${detailVisible?`<p>${detail}</p>`:''}<a href="${urlFor(url)}" target="_blank" rel="noopener noreferrer">${title} ↗</a><small>${url}</small></article>`;
}
function citations(ids){
 return `<div class="ptc-cites">${ids.map(id=>`<a href="${urlFor(refs[id][2])}" target="_blank" rel="noopener noreferrer">${refs[id][0]} ↗</a>`).join('')}</div>`;
}
function debrief(t,i,notes){
 const best=recommendation(session,t),alt=current({c:session.c,step:t.step,repair:t.repair}).opts;
 return `<article class="ptc-row" data-grade="${t.grade}"><small>${i+1} · ${t.tag} <em>${names[t.grade]}</em></small>
 <h4>${esc(t.ask)}</h4><p><b>Você</b> “${esc(t.say)}”</p><p><b>${session.c.name}</b> “${esc([t.echo,t.reply].filter(Boolean).join(' '))}”</p>
 <p>${esc(t.why)}</p>${t.note?`<p class="ptc-note">${esc(t.note.trim())}</p>`:''}
 ${notes?`${t.refs.map(id=>`<p><b>${refs[id][0]}</b> · ${refs[id][4]}</p>`).join('')}`:t.grade===2?'':`<p class="ptc-alt"><b>Outra forma de responder</b><br>“${esc(best.say)}”</p>`}
 ${citations(t.refs)}
 ${notes?'':`<details><summary>Comparar as três respostas</summary>${alt.map(o=>`<section><small>${names[o.grade]}${o.grade===t.grade?' · sua escolha':''}</small><p>“${esc(o.say)}”</p><p>${esc(o.why)}</p>${citations(o.refs)}</section>`).join('')}</details>`}</article>`;
}
function panels(s){
 const c=s.c,summary=!tab;
 const hasRepair=s.log.some(t=>t.repair&&t.grade===2);
 const lead=s.exit?'A conversa terminou mais cedo.':hasRepair?'Você voltou a uma fala que gerou tensão.':risk(s)>=2?'Algumas questões ficaram em aberto.':'A conversa chegou ao fechamento.';
 const title=tab==='sources'?'Referências do caso':tab==='notes'?'Reações e evidências':'Como foi a conversa?';
 const meaningful=s.log.filter(t=>!t.factual);
 return `<section class="ptc-reading"><small>${c.name} · ${c.topic}</small><h3 tabindex="-1">${title}</h3>
 ${tab==='sources'?`<p>O primeiro estudo orienta o tema. Os demais ajudam a interpretar as decisões. As falas, expressões, lembranças e saídas foram escritas para o jogo. Nenhum texto é uma transcrição de consulta.</p>${sourceIds(c).map(id=>paper(id,phase==='summary')).join('')}`:
 `${summary?`<p>${lead} ${c.closing}</p>`:
 `<p>Aqui estão os momentos que mudaram a conversa. As pesquisas orientaram o roteiro. A reação de cada personagem é uma possibilidade criada para esta história.</p>
 <p>A avaliação considera o objetivo desta conversa. Em outra situação, a mesma pergunta pode ter outro efeito.</p>`}
 ${meaningful.map((t,i)=>debrief(t,i,!summary)).join('')}`}
 <footer>${tab?button('back',phase==='summary'?'Voltar à devolutiva':'Voltar à conversa','ptc-main'):button('reset','Tentar de novo','ptc-main')+button('close','Escolher outro caso','ptc-sub')}</footer></section>`;
}
function scene(s){
 const c=s.c,last=s.log.at(-1),answered=phase==='reply';
 const turn=answered?last:current(s),pos=answered?last.step+1:s.step+1;
 const mood=answered?last.mood:turn.face;
 const speech=answered?[last.echo,last.reply].filter(Boolean).join(' '):turn.ask;
 return `<div class="ptc-scene">
 <div class="ptc-room${s.exit?' ptc-leaving':''}">${portrait(c,mood)}<div class="ptc-person-label"><strong>${c.name}</strong> · ${c.age} anos<span>${s.exit?'Encontro encerrado':c.topic}</span></div></div>
 <div class="ptc-script">
 <div class="ptc-meter"><small>${turn.repair?'Na mesma conversa':`Momento ${pos} de 4`}</small><span aria-hidden="true">${[1,2,3,4].map(i=>`<i class="${i<=pos?'on':''}"></i>`).join('')}</span></div>
 ${answered?`<p class="ptc-previous"><b>Você</b> ${esc(last.say)}</p>`:''}
 <h3 tabindex="-1"><span class="ptc-speaker">${c.name}</span>“${esc(speech)}”</h3>
 ${answered?`<p class="ptc-reaction">${s.exit?c.name+' encerra a conversa e sai.':s.done?'A conversa chegou ao fim.':''}</p>
 <div class="ptc-controls">${button('next',(s.done?'Ver devolutiva':'Continuar')+arrow,'ptc-main')}</div>`:
 `<p class="ptc-question">Como você responderia?</p>
 <div class="ptc-opts">${order.map((v,i)=>button('opt-'+v,`<span>${'ABC'[i]}</span>${esc(turn.opts[v].say)}`)).join('')}</div>`}
 </div></div>`;
}
function draw(){
 const s=session,c=s.c,ref=refs[c.source],label=phase==='summary'?'Devolutiva':'Conversa';
 dialog.innerHTML=`<div class="ptc-wrap${phase==='summary'?' ptc-finished':''}"><header>
 ${button(tab?'back':'close',`<span aria-hidden="true">‹</span> ${tab?label:'Casos'}`,'ptc-return')}
 <strong>${c.title}</strong>
 ${button('sources',`<span>Referências</span><small>${ref[0]}</small>`,'ptc-source'+(tab==='sources'?' active':''))}
 </header>${phase==='summary'?`<nav aria-label="Estudo de caso">${button('back',label,!tab?'active':'')}${button('notes','Reações e evidências',tab==='notes'?'active':'')}</nav>`:''}
 <div class="ptc-content">${tab||phase==='summary'?panels(s):scene(s)}</div>
 <div class="ptc-foot">${!tab&&phase!=='summary'?'Simulação didática · '+(s.step===0?c.intro:'Personagens e falas fictícios.'):'Personagens fictícios · As reações são possibilidades, não previsões clínicas.'}</div></div>`;
 dialog.querySelector('h3')?.focus({preventScroll:true});
}
document.addEventListener('click',e=>{
 const b=e.target.closest?.('button[data-ptc-start]');if(!b)return;
 const c=cases.find(x=>x.id===b.dataset.ptcStart);if(c)open(c,b);
});
window.addEventListener('uentzoul:route',()=>{if(dialog?.open&&document.documentElement.dataset.pmRoute!=='subject')dialog.close()});
window.addEventListener('popstate',()=>{if(dialog?.open)dialog.close()});
window.PSICO_CONVERSAS=Object.freeze({shelf});

})();
