(()=>{
const pilot=[[0,"O que eu fiz de errado?","Durante uma semana, Lia ensaiou como dar a notícia. Agora, sentada diante de Helena, ela não tira os olhos da bolsa."],[0,"Lia","Passei na seleção da companhia de dança. Os ensaios começam em março. Eu… acho que vou trancar a faculdade."],[0,"No consultório","Helena apoia a caneta no caderno. Por alguns segundos, nenhuma das duas fala."],[0,"Lia","É… falta só um ano pra eu me formar. Quer saber? Vou avisar agora que não fico com a vaga."],[0,"Helena","Quando tu chegou, estava animada pra me contar que tinha passado. O que aconteceu aqui entre a gente que te fez querer desistir?"],[0,"Lia","Quando tu largou a caneta, eu pensei “pronto, decepcionei ela”. Se eu desistisse logo, talvez tu parasse de me olhar daquele jeito."],[0,"Helena","Como tu sentiu que eu tava te olhando?"],[0,"Lia","Como se eu tivesse feito uma coisa horrível e precisasse dar um jeito de consertar. Que estranho… acabei de lembrar do barulho de uma colher."],[1,"Doze anos antes","Na cozinha de casa, Lia mostra à mãe a ficha de inscrição para a primeira apresentação de dança. O ensaio é na véspera da prova de matemática."],[1,"Lia, aos 11 anos","Só precisa assinar aqui, mãe. A professora disse que eu posso abrir o espetáculo."],[1,"À mesa","A mãe pousa a colher. Olha para a ficha, depois para Lia. A menina já conhece aquele silêncio."],[1,"Lia, aos 11 anos","Deixa. Eu nem queria tanto assim. Vou estudar com a Júlia."],[1,"Mãe","Eu sabia que podia contar contigo, filha."],[0,"De volta à sessão","Lia olha para o celular. Já tinha escrito “Agradeço a oportunidade, mas…”. Apaga a última palavra."],[0,"Lia","Quando eu desistia, a mãe voltava a falar comigo. Foi isso que eu tentei fazer agora, né? Queria ter certeza de que tu ainda gostava de mim."],[0,"Helena","Eu fiquei quieta por um momento. O que tu sentiu por mim naquela hora?"],[0,"Lia","Fiquei com raiva de ti. E com medo de dizer isso também."],[2,"Na semana seguinte","Helena faz uma pausa. Lia aperta a alça da bolsa. Dessa vez, em vez de se explicar, ela espera."],[2,"Lia","Tá acontecendo de novo. Quando tu fica quieta, eu começo a procurar o que eu fiz de errado. Podemos falar disso?"],[2,"Em que momento apareceu a transferência?","Quando Lia começou a reviver aquela relação? Na hora em que se lembrou da mãe ou antes, quando já estava pronta para recusar a vaga?"],[2,"Transferência","Antes mesmo de lembrar da cozinha, Lia já sentia que precisava desistir da dança para preservar o carinho de Helena. Uma expectativa de outra relação reapareceu no vínculo com a analista."],[1,"O que se repetiu?","Na cozinha, abrir mão da dança trouxe de volta a proximidade da mãe. Anos depois, diante da analista, Lia tenta garantir essa proximidade do mesmo jeito. A lembrança ajuda a perceber a repetição."],[2,"O silêncio foi real","Helena de fato fez uma pausa. O sentido que isso ganhou para Lia é que merece investigação. Um silêncio isolado não prova transferência. A hipótese ganha força com as associações da própria Lia."],[2,"Uma mudança pequena","Ainda não sabemos se Lia aceitou a vaga. O que mudou foi que ela conseguiu falar do medo de perder o afeto de Helena enquanto o sentia, ali, com ela."]];
const subjects={meta:'Metapsicologia',tcc:'TCC',grupos:'Psicologia de Grupos',social:'Psicologia Social',avaliacao:'Avaliação Psicológica',familia:'Psicologia da Família'};
const books=[{key:'meta',title:pilot[0][1],topic:'Transferência',pages:pilot,id:0}];
const scripts=`meta|A chave na gaveta|Id, ego e superego|Bia|Irene|casa|CHAVES
Bia prometeu levar a avó ao mercado no sábado. Às oito da manhã, recebe um convite para o último passeio de barco do verão.
<Se eu sair agora, ainda pego o barco das nove. Por uma vez, queria acordar e fazer o que me desse vontade.
>Tu já tá de tênis? Eu nem terminei a lista.
@Na tela do celular|A amiga manda uma foto do cais. Bia digita “Tô indo”. Antes de enviar, olha para o molho de chaves na gaveta.
<Que tipo de neta larga a avó por causa de um passeio? Só de pensar nisso eu já me sinto horrível.
>Aconteceu alguma coisa, Bia? Tu abriu e fechou essa gaveta umas cinco vezes.
<Eu queria ir com as gurias. Aí fiquei com vergonha até de te perguntar se a gente podia ir mais tarde.
>Mais tarde eu tenho o meu baile. Mas, se tu me ajudar a trazer as coisas pesadas amanhã, hoje eu só preciso buscar o pão.
!No cais|Bia chega a tempo. Mesmo com a mudança combinada, sente uma pontada de culpa quando o barco se afasta.
?Por que a culpa ficou?|Se o problema de horário estava resolvido, o que ainda pesava para Bia?
=O conflito por dentro|Na segunda tópica de Freud, a busca de satisfação ajuda a entender o id. A exigência de ser uma neta impecável e a culpa dão pistas da ação do superego.
=O trabalho do ego|Bia pesa o horário, o desejo e a cobrança e negocia uma saída. Essa mediação ilustra uma função do ego. As três instâncias atuam juntas, inclusive fora da consciência.
#
meta|A última gaveta|Deslocamento|Nina|Cris|oficina|PROJETO
Às seis da tarde, Nina guarda os desenhos que passou o mês preparando. A diretora apresentou o projeto inteiro sem mencionar o nome dela.
>Como foi a reunião? Vi que tu ficou até o fim.
<Foi normal. Tu pegou minha régua de novo?
>Peguei. Tá na última gaveta, onde a gente sempre deixa.
<Será que dá pra pedir antes? Aqui todo mundo pega o que é meu e faz de conta que eu nem existo!
@Na bancada|Cris devolve a régua. Nina percebe que está apertando o papel com tanta força que amassou a planta.
>Eu devia ter perguntado. Mas quem mais pegou alguma coisa tua?
!Depois do expediente|A pergunta acompanha Nina até o elevador. Ela se lembra de ter ensaiado uma frase durante a reunião inteira.
<“Esse desenho é meu.” Eu queria ter dito isso pra diretora. Aí tu me perguntou da reunião e eu explodi contigo.
>Eu topo conversar sobre a régua. Só queria que tu me ouvisse também.
?De onde veio tanta raiva?|A régua incomodava Nina de verdade. Que parte da intensidade daquela reação pode ter vindo de outro lugar?
=Deslocamento|Uma leitura possível é que parte da raiva ligada à diretora tenha se deslocado para Cris, com quem era menos arriscado brigar. A pista vem da ligação que a própria Nina faz entre as duas cenas.
=Na manhã seguinte|Nina pede desculpas a Cris e abre o e-mail da diretora. Desta vez, escreve a frase que tinha engolido na reunião.
#
tcc|Só mais cinco minutos|Reforço negativo e punição|Lu|Dani|aula|SEMINÁRIO
Faltam cinco minutos para o seminário. Lu sabe a primeira frase de cor. Mesmo assim, sente o estômago apertar quando a professora chama a dupla.
<Dani, faz a abertura por mim? Eu passo os slides.
>Faço. Tu entra na parte dos resultados?
@O primeiro slide|Dani começa a falar. Antes mesmo de o slide mudar, Lu sente os ombros relaxarem.
!Duas semanas depois|Na apresentação seguinte, Lu entrega a abertura a Dani antes de entrar na sala. Na terceira, pede a troca já no ensaio.
>Tu reparou que, a cada trabalho, tu me pede pra começar um pouco mais cedo?
<É que na hora em que tu diz “eu faço” já dá um alívio. Eu nem preciso esperar a aula começar.
>E se a gente dividir só a primeira frase hoje?
<Quero tentar. Fica aqui do meu lado enquanto eu apresento a gente?
?O que ficou mais frequente?|Pensa no pedido de troca. O que aconteceu logo depois dele? E o que Lu passou a fazer nas apresentações seguintes?
=Reforço negativo|Pedir a troca reduziu a tensão e o pedido se tornou mais frequente. “Negativo” indica a retirada ou redução de algo aversivo. “Reforço” indica que a resposta aumentou.
=E a punição?|Se uma consequência tornasse o pedido menos frequente no futuro, falaríamos em punição desse comportamento. O desconforto de Lu, sozinho, não decide a classificação.
#
tcc|A cadeira da frente|Desfusão cognitiva na ACT|Joana|Eva|aula|OFICINA
No primeiro dia da oficina de escrita, Joana escolhe a cadeira mais perto da porta. Na mochila, há um conto que nunca mostrou a ninguém.
>Quer ler comigo antes de começar a roda?
<Já sei o que vai acontecer. Vão achar meu conto infantil.
>Foi por isso que tu guardou a folha quando abriram as inscrições?
<Foi. E olha que eu vim até aqui justamente pra ouvir o que os outros acharam.
@Na margem do conto|Joana lembra de um exercício que fez em terapia. Acima do título, escreve a frase que a fez guardar o papel.
<“Vão achar meu conto infantil.” Quando eu leio assim, parece que a turma já votou.
<Agora olha só. “Estou tendo o pensamento de que vão achar meu conto infantil.”
>Mudou alguma coisa?
<Ainda dá vergonha. Mas acho que posso ler o primeiro parágrafo e ver o que acontece.
!Na roda|A voz treme na primeira linha. Na terceira, Joana ergue os olhos da folha. Uma colega pergunta por que a menina do conto escondeu o sapato.
=Desfusão cognitiva|Joana passou a perceber a previsão como um pensamento. A frase continuou ali, mas deixou de decidir sozinha se ela leria o conto.
=O que orientou a escolha?|Joana queria partilhar a escrita e aprender com outros leitores. Ler mesmo com vergonha foi um passo nessa direção. A aprovação da turma continuava incerta.
#
tcc|Três versões do mesmo áudio|Esquemas e estilos de enfrentamento|Malu|Rita|estudio|ENSAIO
Malu ouve a gravação do ensaio. Na segunda estrofe, a voz falha. Rita pede que repitam só aquele trecho.
<Eu sabia que vocês iam descobrir que eu sou uma fraude.
>Eu pedi pra repetir duas linhas. O que tu ouviu quando eu falei isso?
<Que eu estraguei a música. Igual no coral da escola, quando eu errava e me mandavam só mexer a boca.
@Primeira reação|Malu abre a conversa da banda e escreve “Vocês têm razão. É melhor eu ficar só no apoio”. Não envia.
!No ensaio seguinte|Malu não aparece. Só de imaginar o momento de ouvir a própria voz, sente o rosto esquentar.
>Fiquei preocupada. A gente pode ouvir a gravação juntas amanhã?
<Posso ir. Mas antes eu quero que a gente reveja cada erro de vocês também. Tenho uma lista.
!No estúdio|Rita abre o arquivo. Malu olha para a lista e dobra o papel.
<Eu passei a noite procurando defeito nos outros pra vocês não terem tempo de reparar em mim.
?O que essas reações têm em comum?|Aceitar um lugar menor, faltar e atacar parecem respostas opostas. O que Malu tenta administrar nas três situações?
=Defectividade e vergonha|O erro na música ganha o sentido de que há algo errado com Malu como pessoa. Essa leitura recorrente sugere um esquema de defectividade e vergonha.
=Três maneiras de lidar|Ao se diminuir, Malu se resigna à crença. Ao faltar, evita o contato com a vergonha. Ao atacar primeiro, tenta inverter a posição de inferioridade. É a hipercompensação.
#
familia|O domingo da lasanha|Luto e reorganização familiar|Célia|Ana|casa|DOMINGO
Há quatro meses, desde a morte da mãe, Célia chega à casa da família às sete de domingo. Antes do meio-dia, prepara a lasanha, põe a mesa e liga para cada irmão.
>Por que tu não me esperou? Eu disse que vinha cedo.
<Porque se eu não fizer, ninguém faz. Domingo passado nem o pai veio.
>O pai me disse que não aguenta ver a cadeira dela vazia. Achou que tu ia ficar magoada se ele contasse.
@O caderno de receitas|Entre duas páginas há uma lista de aniversários, o telefone do encanador e três lembretes de consultas do pai.
<Eu achei que sentia falta de cozinhar com ela. Agora percebi que também sinto falta de alguém me ligar pra saber se eu cheguei bem.
>Quando foi a última vez que alguém te chamou pra almoçar em vez de perguntar o que tu ia fazer?
!No domingo seguinte|O encontro é na casa de Ana. O pai traz pão. Um irmão assume as ligações da semana. Célia chega de mãos vazias e estranha a sensação.
<Eu trouxe o caderno na bolsa. A gente pode fazer a lasanha mês que vem?
=Quem cuidava de quê?|A perda atingiu também as funções que a mãe exercia. Sem combinar, Célia tentou assumir sozinha o trabalho de manter todos em contato.
=Reorganização familiar|A família preservou o encontro e renegociou os cuidados. Cada um encontrou um jeito de participar, mesmo vivendo a saudade em ritmos diferentes.
#
familia|Manda um recado pra tua mãe|Triangulação após o divórcio|Lara|Paula|casa|SÁBADO
Na sexta-feira, Lara recebe duas mensagens. O pai quer trocar o sábado da visita. A mãe quer saber por que ele mudou os planos outra vez.
<Mãe, o pai disse que tem plantão. Posso dormir lá no domingo?
>Diz pra ele que domingo tu tem trabalho da escola. E pergunta se ele esqueceu do último sábado.
@Duas conversas abertas|Lara apaga “a mãe ficou brava” e escreve “acho que vou estudar”. Para a mãe, diz que o pai ainda não respondeu.
>Ele não viu a mensagem?
<Viu. Eu só tô tentando achar um jeito de ninguém ficar bravo comigo.
>Contigo? Mas é com ele que eu preciso resolver isso.
<Eu sei. Só que sou eu que fico olhando o celular pra ver quem vai ficar triste primeiro.
!Uma semana depois|O plantão muda de novo. Desta vez, Paula combina diretamente com o pai e chama Lara para olhar o calendário.
>A gente consegue te levar no sábado à tarde ou no domingo de manhã. Tu ainda quer ir ao aniversário da Júlia?
<Quero. E queria parar de ter que escolher qual de vocês vai ficar chateado.
=Triangulação|A tensão entre os adultos passou a ser administrada por uma terceira pessoa. Lara filtrava as mensagens e tentava proteger a relação com os dois.
=O que mudou?|Lara continua participando das escolhas que afetam sua vida. A responsabilidade pela negociação voltou para os adultos.
#
familia|A mochila no corredor|Papéis na família recasada|Luísa|Marta|casa|COMBINADOS
Marta mora com a filha e a nova companheira há três semanas. Toda tarde, a mochila de Luísa fica no meio do corredor.
>A Carol tropeçou na tua mochila de novo. Ela pediu pra tu guardar no quarto.
<Ela já me falou. Disse que, se eu esquecer, fico sem sair no sábado. Desde quando ela decide isso?
>Eu disse que ela podia se sentir em casa. Acho que nunca conversamos sobre o que isso queria dizer.
@Atrás da porta|Ainda está ali o gancho onde Luísa pendurava a mochila. Agora há dois casacos de Carol nele.
<Quando eu falei do gancho, ela disse que na casa dela todo mundo guardava as coisas no quarto. E essa casa aqui virou o quê?
>Tu ficou com a impressão de que a gente mudou as regras sem te incluir?
<Até o meu lugar de largar as coisas sumiu.
!Depois de uma conversa a três|Elas instalam mais dois ganchos. Combinam que qualquer uma pode pedir passagem e que, por enquanto, Marta vai conduzir as conversas sobre limites com a filha.
<A Carol me ajudou a escolher a cor do meu. Eu nem sabia que ela também gostava de amarelo.
=Além da mochila|O conflito envolvia pertencimento e autoridade. A nova configuração familiar exigiu tornar explícitas regras que antes pareciam óbvias.
=Construir um lugar|O vínculo entre Carol e Luísa ainda estava se formando. O acordo delas é uma solução possível para aquela etapa e pode ser revisto conforme a convivência muda.
#
grupos|A outra cadeira|Inversão de papéis no psicodrama|Dora|Iara|roda|REUNIÃO
Dora quer ensaiar uma conversa com a irmã, que costuma interrompê-la nas reuniões da família. Na oficina de psicodrama, Iara aceita representar a irmã.
<Quando eu tento explicar as despesas da casa, tu fala por cima de mim.
>É que tu demora tanto pra chegar ao ponto…
!A troca|A diretora da atividade propõe uma inversão de papéis. Dora ocupa o lugar da irmã. Iara repete a fala de Dora e imita seu gesto de fechar a pasta.
>Quando eu tento explicar as despesas da casa, tu fala por cima de mim.
<Espera! Se tu fechar essa pasta agora, eu vou ter que concordar com uma conta que eu nem vi.
@A pasta fechada|Dora interrompe a cena. Olha para as próprias mãos, estendidas na direção da pasta.
<Eu sempre achei que fechava a pasta depois que ela me cortava. Agora me pergunto se às vezes eu fecho antes.
!De volta ao próprio papel|Na segunda tentativa, Dora deixa a pasta aberta entre as duas.
<Antes de eu somar tudo, quer conferir comigo o que entrou nessa coluna?
=Inversão de papéis|Dora experimentou a posição da irmã em ação, com corpo, fala e espaço. O gesto da pasta ganhou um sentido que ela ainda não tinha considerado.
=O limite da cena|Dora descobriu uma hipótese sobre a relação. Para entender como a irmã realmente vive essas conversas, ainda precisa ouvi-la.
#
grupos|Todo mundo quis ajudar|Compreensão empática em Rogers|Alice|Vera|roda|ENCONTRO
Alice conta ao grupo que deixou o estágio. Em dois minutos, recebe três contatos de emprego, uma oferta de carona e uma lista de cursos.
>Minha vizinha tá contratando. Quer que eu passe teu número?
<Obrigada. Acho que eu vou pegar uma água.
!Quando Alice volta|A roda já está discutindo currículos. Alice guarda o caderno. Vera percebe e se aproxima.
>Eu me apressei pra te arrumar outro estágio. Fiquei pensando se entendi o que tu queria contar.
<Eu gostava daquele lugar. Foi a primeira vez que me deixaram fazer alguma coisa sozinha.
>Tu perdeu um lugar onde sentia que confiavam em ti. É isso?
<Em parte. O que mais dói é que eu mesma pedi pra sair. Era importante pra mim e eu não tava dando conta.
@Uma pausa na roda|Vera põe o celular de lado. Pela primeira vez naquela noite, Alice termina de contar como foi o último dia.
>Então tu sente saudade e, ao mesmo tempo, sabe o quanto te custava ficar.
<Isso. Eu achei que ia ter que escolher uma dessas duas versões pra vocês entenderem.
=Compreensão empática|Vera tentou acompanhar o sentido da experiência para Alice e conferiu se tinha entendido. A correção de Alice permitiu que a compreensão ficasse mais precisa.
=O efeito no grupo|Quando houve espaço para a ambivalência, Alice retomou a fala. O mesmo contato de emprego poderia ser útil mais tarde, se ela quisesse.
#
grupos|Quem pode errar aqui?|Congruência e aceitação no grupo|Rosa|Nara|roda|OFICINA
Na terceira reunião, Nara percebe que os relatos terminam sempre do mesmo jeito. Alguém conta um erro e o grupo responde em coro que não foi nada.
<Ontem eu esqueci de avisar uma colega sobre a mudança de sala. Ela perdeu a apresentação.
>Eu tava quase dizendo “acontece”. Só que fiquei preocupada com a tua colega e com receio de falar isso aqui.
<Ainda bem que tu falou. Da última vez, todo mundo tentou me consolar e eu saí me sentindo mais sozinha.
@O bilhete|Rosa tira da bolsa um pedido de desculpas que escreveu no ônibus. Não teve coragem de entregar.
<Eu queria ler pra vocês. Tenho medo de parecer que tô inventando desculpa.
>Eu quero ouvir. Se alguma parte me soar assim, tu quer que eu te diga?
<Quero. Só me deixa chegar até o fim primeiro.
!Na reunião seguinte|Outra participante começa a contar um erro. Em vez de tranquilizá-la de imediato, o grupo pergunta que tipo de ajuda ela gostaria de receber.
=Congruência|Nara reconheceu o receio que sentia e o comunicou com cuidado. A fala ficou mais próxima da experiência real dela naquele encontro.
=Aceitação da pessoa|Rosa pôde continuar pertencendo ao grupo e examinar o dano que causou. Esse espaço tornou possível conversar sobre responsabilidade e reparação.
#
social|O ônibus das seis|Fatalismo em Martín-Baró|Jana|Elisa|bairro|LINHA 62
O ônibus das seis deixou de passar na vila. Jana agora gasta parte do salário com transporte por aplicativo. Quando Elisa sugere uma reunião, ela balança a cabeça.
<Pra quê? Aqui sempre foi assim. A gente nasceu pra se virar.
>Mas tu não organizou um abaixo-assinado no ano passado?
<Dois. No primeiro, perderam as folhas. No segundo, marcaram uma audiência às duas da tarde. Quem ia faltar ao serviço?
@Uma pasta antiga|Elisa encontra as cópias dos pedidos. Os dois têm número de protocolo. Nenhum recebeu resposta.
>Eu ia dizer que o pessoal daqui não participa. Tem mais de duzentas assinaturas nessa pasta.
<Eu participei tanto que levei advertência por chegar tarde. Hoje eu prefiro guardar meu emprego.
!No ponto de ônibus|Uma semana depois, as vizinhas descobrem que o bairro ao lado conseguiu uma reunião à noite. Combinam pedir uma audiência conjunta e dividir as tarefas.
<Se tu puder entregar os papéis, eu junto os horários de quem trabalha de manhã. Os meus eu já sei de cor.
=Fatalismo|“A gente nasceu pra se virar” transforma uma situação histórica em destino. As tentativas frustradas e o risco de perder o emprego ajudam a entender por que essa leitura parece tão convincente.
=O que abriu uma brecha?|Recuperar a história das tentativas e dividir os riscos tornou outra ação concebível. O ônibus ainda não voltou e a barreira material continua existindo.
#
social|A praça já foi decidida?|Democracia formal e efetiva|Lena|Bete|bairro|PRAÇA
A associação do bairro anuncia uma votação sobre a praça. Bete, que usa o espaço todos os dias com a filha, pede a Lena que mostre as opções.
>Estranho. Aqui só aparece a cor dos bancos. Onde é que eu voto pra manter a quadra?
<A retirada da quadra foi decidida na primeira reunião. Essa votação é sobre o acabamento.
>Mas o convite dizia que a gente ia decidir o futuro da praça.
@A ata|A primeira reunião aconteceu às dez de uma terça-feira. A proposta de retirar a quadra entrou na pauta no próprio dia.
<Eu assinei a ata. Na hora, achei que quem não veio tinha concordado.
>Naquele horário eu tava no caixa do mercado. A turma que joga ali tava na escola.
!Na assembleia seguinte|Os moradores pedem que a decisão sobre a quadra seja reaberta. A associação divulga as propostas antes da reunião e aceita contribuições em horários diferentes.
<Agora tem três projetos na mesa. Um deles mantém a quadra. Vamos ver quanto custa cada um?
=Democracia formal|Havia uma votação e regras de participação. Mesmo assim, a decisão que mais afetava os usuários da praça já tinha sido tomada.
=Democracia efetiva|A pergunta é quem consegue influir na pauta e nas decisões relevantes. Bete ganhou a possibilidade de disputar o destino da quadra, mesmo sem garantia de vencer.
#
social|Todo mundo quer fechar?|Viés de confirmação e câmara de eco|Clara|Sol|estudio|BIBLIOTECA
A biblioteca da faculdade estuda fechar mais cedo. Clara chega à rádio universitária com uma manchete pronta. Sol pede para ver a apuração.
<“Alunos apoiam novo horário.” Olha os comentários. Quase todos dizem que a biblioteca fica vazia à noite.
>Esse aqui diz que tem fila perto das nove. Tu falou com ela?
<Não. Deve ser semana de prova. Separei os relatos de quem vai lá todo dia de tarde.
@O arquivo de áudio|Sol toca três depoimentos. Os três repetem a mesma frase sobre o custo da luz. Todos vieram do mesmo grupo de mensagens.
>Fui atrás da frase. Era de uma postagem só. No grupo, quem questionou o cálculo acabou saindo depois de uma discussão.
<Eu achei que eram três confirmações independentes. E descartei a única pessoa que falou de um horário diferente.
!Às nove da noite|As duas voltam à biblioteca. Há uma turma inteira estudando depois do estágio. Uma visita também não basta para saber como são as outras noites.
<Vamos pedir os registros de entrada por horário antes de gravar. E ouvir quem vem depois do trabalho.
=Viés de confirmação|Clara aceitou com facilidade os relatos compatíveis com sua hipótese e exigiu mais do relato contrário. A seleção aconteceu na maneira como ela avaliou as evidências.
=Câmara de eco|No grupo, uma afirmação circulou repetidamente e a discordância perdeu espaço. Essa dinâmica coletiva ajudou a produzir a impressão de consenso.
#
avaliacao|Pode repetir essa parte?|Entrevista de devolução|Lívia|Denise|clinica|DEVOLUÇÃO
Lívia procurou uma avaliação porque costuma se perder nas instruções do estágio. Ao ouvir a explicação dos resultados, começa a dobrar a ponta do papel.
<Então eu não tenho condição de trabalhar lá?
>O que eu disse que te fez pensar nisso?
<Tu falou em dificuldade com várias informações ao mesmo tempo. Lá é assim o dia inteiro.
@Duas tarefas|Denise recupera dois exemplos da avaliação. Em um, Lívia recebeu uma sequência de instruções orais. No outro, pôde consultar uma lista.
>Na primeira atividade, algumas etapas ficaram de fora. Com a lista, tu conseguiu retomar o trabalho depois de uma interrupção. Isso acontece no estágio?
<Sim. Na recepção eu me perco quando o telefone toca. No estoque, tem uma ficha e eu sei onde parei.
>Que diferença faria ter um registro das ligações que ainda precisam de retorno?
<Eu poderia testar. Mas queria entender se isso explica também por que eu esqueço os horários.
!Ainda na consulta|Denise volta aos dados sobre a rotina. Elas separam o que a avaliação esclareceu das perguntas que continuam em aberto.
=Devolução|A primeira explicação foi entendida como uma sentença sobre a capacidade de trabalhar. Perguntar o que Lívia ouviu permitiu esclarecer o alcance dos resultados.
=Por que o exemplo ajudou?|A comparação entre situações tornou a informação compreensível e abriu espaço para dúvidas, limites e próximos passos ligados à demanda inicial.
#
avaliacao|A vaga de supervisão|Escolha de fontes de informação|Tainá|Mira|oficina|SELEÇÃO
Tainá acompanha sua primeira seleção como estagiária. A equipe precisa de alguém para supervisionar turnos. Na mesa há uma pilha de resultados de um teste de atenção.
<A gente chama pra próxima etapa quem teve as cinco maiores pontuações?
>Antes, me conta o que uma supervisora precisa fazer quando duas pessoas faltam no mesmo turno.
<Reorganizar as tarefas, conversar com a equipe e garantir que ninguém fique sozinho no fechamento.
@A descrição da vaga|Tainá sublinha “negociar prioridades”. Procura nos resultados uma informação que ajude a responder a essa parte da demanda.
<O teste pode trazer dados sobre atenção. Mas eu não sei, por ele, como a pessoa negocia uma mudança de turno.
>Como a gente poderia investigar isso de um jeito comparável entre as candidatas?
<Podemos perguntar sobre uma situação que elas já enfrentaram e observar como lidam com a mesma simulação. Precisamos combinar o que observar.
!Na reunião da equipe|Elas definem critérios para registrar como cada candidata ouve as restrições, explica decisões e revê propostas. Também reavaliam a pertinência do teste para aquela finalidade.
=Da demanda ao método|A escolha das fontes começa pela pergunta que a avaliação precisa responder. Um resultado de atenção, por si só, não sustenta uma conclusão ampla sobre liderança.
=Integração dos dados|Entrevistas, observações estruturadas e testes pertinentes podem oferecer evidências diferentes. A psicóloga precisa justificar a escolha e examinar também as divergências.
#
avaliacao|O que a escola precisa saber?|Sigilo e comunicação de resultados|Sara|Olga|clinica|ESCOLA
Ao fim da avaliação da filha, Sara entrega à psicóloga um pedido da escola. A coordenação quer entender como apoiar a aluna nas atividades de leitura.
<Eu trouxe uma pasta com tudo. Achei que a escola ia precisar até das anotações das entrevistas.
>O que a professora está tentando resolver em sala?
<Quando a turma lê em voz alta, minha filha pede pra sair. Se pode ler antes em silêncio, costuma participar.
@Na pasta|Sara vê a folha em que anotou detalhes de uma briga familiar. Para e fecha a pasta.
<Ela me perguntou ontem se a professora ia ficar sabendo daquela discussão.
>Vamos separar o que ajuda a escola a planejar a atividade do que pertence à intimidade dela. Que informação faria diferença na próxima aula?
<A professora poderia saber que ajuda ter um tempo pra preparar a leitura. Isso dá pra explicar sem contar a briga.
!Antes do envio|Olga esclarece a finalidade do documento e os limites do compartilhamento. Combina com Sara como conversar com a filha sobre o que será comunicado.
=Sigilo|O pedido da escola tem uma finalidade delimitada. A psicóloga precisa avaliar o que é pertinente e necessário para atendê-la, preservando a intimidade da criança.
=Destinatário e finalidade|Uma informação pode ter sido importante para compreender o caso sem precisar constar na comunicação à escola. O conteúdo depende da pergunta e de quem vai recebê-lo.`;
for(const raw of scripts.split('\n#\n')){
 const [head,intro,...lines]=raw.split('\n'),[key,title,topic,a,b,room,label]=head.split('|');
 const pages=[[0,title,intro,'!']];let place=0;
 for(const line of lines){
 const type=line[0],str=line.slice(1),[heading,body]=str.split('|');
 if(type==='!')place=2;
 pages.push([place,type==='<'?a:type==='>'?b:heading,body||str,type]);
 }
 books.push({key,title,topic,room,label,pages,id:books.length});
}
let book=books[0],pages=pilot;

const ink='#19243f',plum='#49253f',wine='#923f53',red='#d45440',och='#e59b48',gold='#ffd28c',iv='#fff0cf',mint='#83bbb0',pine='#225463',blue='#40577d',wood='#9a4e40',rose='#c47b72'
const R=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`,C=(x,y,r,c,ry=r)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${ry}" fill="${c}"/>`,P=(d,c)=>`<path d="${d}" fill="${c}"/>`,L=(d,c,w=4)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,T=(x,y,t,c=iv,s=19)=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="middle" font-family="system-ui" font-size="${s}" font-weight="700" letter-spacing="1">${t}</text>`,G=(x,y,art,k=1,a=0,flip=1)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k*flip} ${k})">${art}</g>`,rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),fx=(name,art)=>`<g class="${name}">${art}</g>`,dim=(o,a)=>`<g opacity="${o}">${a}</g>`
const paper=(t='')=>R(-74,-94,148,188,iv,4)+T(0,-60,t,plum,14)+rep(6,i=>R(-54,-38+i*18,i%3===2?61:106,4,'#ca9780',2))
const cell=(t='',c=pine)=>R(-51,-96,102,192,ink,14)+R(-44,-84,88,161,iv,7)+R(-44,-84,88,32,c,6)+T(0,-64,t,iv,10)+rep(3,i=>R(-38+i%2*14,-41+i*34,62,25,i%2?mint:gold,6)+R(-30+i%2*14,-30+i*34,40,3,c,2))+C(0,86,4,iv)
const bag=(c=pine)=>L('M-19 -37Q0 -80 19 -37',ink,8)+R(-44,-42,88,103,c,22)+R(-34,4,68,45,'#ffffff35',10)+L('M-29 13H29m-12 0v10',gold,4)+C(0,-17,9,och)
const mic=L('M0 0V122M-30 122H30',ink,6)+R(-14,-42,28,52,ink,14)+L('M-22 -14v14q22 41 44 0v-14',ink,6)+rep(4,i=>R(-8,-31+i*8,16,2,mint))
const chair=(x,y,c,k=1)=>G(x,y,L('M-43-4l-6 117M43-4l6 117',ink,9)+R(-63,-115,126,129,c,27)+R(-54,-103,108,86,'#ffffff15',20)+R(-69,-10,138,25,c,10)+L('M-55 8H55','#ffffff35',2),k)
const bookpile=rep(4,i=>G(0,-i*17,R(-52,0,104,17,[ink,red,och,pine][i],3)+R(-43,4,94,9,iv),1,i%2?3:-2))
const outfits=[[red,'#f27a57'],[pine,'#388387'],[wine,'#c45c69'],[blue,'#647db2'],['#b26730',och],['#574477','#8b6ca2'],['#297062','#50a18b'],['#b54d35','#d76c3b']]
function actor(id,x,y,pose='rest',k=1,dir=1,prop='',opts=''){
const seed=book.id*5+id,[coat,sleeve]=outfits[(seed+Math.floor(seed/8))%8],skin=['#dc895f','#a85842','#efb68f','#854135','#c06c48'][(seed+Math.floor(seed/7))%5],hair=opts==='elder'?'#eedac3':[ink,'#291a32','#69343d','#251e32','#502239'][(seed+Math.floor(seed/6))%5]
const back=pose==='back',dance=pose==='dance',bend=pose==='bend',sit=pose==='sit',walk=pose==='walk',base=seed%3?ink:'#382840'
function leg(d,ex,ey,angle,far){
const color=far?'#171b32':base
return L(d,color,29)+G(ex,ey,R(-10,-18,20,13,skin,4)+P('M-11-13 Q-1-8 10-14L21-8Q36-7 32 1H-14Z',dance?rose:plum)+L('M-13 1H31',dance?iv:och,2.7)+L('M10-9l-2 4m7-3l-2 4',gold,1.6),1,angle)
}
let legs=sit?leg('M0-122Q25-114 68-114L86-23',86,-2,0,true)+leg('M-20-121L31-109L35-23',35,-2,0):
walk?leg('M-11-116L-18-69L-64-35',-75,-20,31,true)+leg('M12-120L49-76L66-23',66,-2,0):
dance?leg('M-13-119L-80-92L-146-106',-165,-112,110,true)+leg('M13-123L20-64L23-23',23,-1,0):
leg('M12-120L25-23',25,-2,0,true)+leg('M-13-120L-24-23',-24,-2,0)
const gestures={raise:[-73,-237,-68,-309],point:[27,-169,103,-208],talk:[-4,-144,66,-174],read:[-18,-147,43,-183],phone:[-8,-146,47,-193],think:[-10,-145,18,-212],hug:[-32,-156,22,-186],carry:[-16,-138,36,-139],walk:[-52,-157,-78,-116],dance:[-75,-235,-100,-305],bend:[-8,-142,27,-95],sit:[-12,-146,51,-120],rest:[-40,-153,-34,-101]}
let grip=''
function arm(far){
const playing=book.id===5&&id===1&&pose==='carry'
const [ex,ey,hx,hy]=far?(playing?[64,-146,86,-171]:dance?[81,-234,151,-232]:['read','carry','hug'].includes(pose)?[58,-159,78,-143]:walk?[54,-162,80,-138]:sit?[54,-158,74,-127]:[43,-157,47,-110]):playing?[-20,-139,15,-141]:gestures[pose]||gestures.rest
const a=Math.atan2(hy-ey,hx-ex),c=far?coat:sleeve
const hand=G(hx,hy,P(pose==='point'&&!far?'M-9-7L20-6Q25-3 20-1L10 0Q12 9 4 9L-10 7Z':'M-9-7Q-1-9 5-8L16-6Q23-3 15 2L7 7Q4 9-10 7Z',skin)+P('M-7-5Q4-17 8-11L2-5Z',skin),1,a*180/Math.PI)
if(!far&&prop&&['phone','read','carry'].includes(pose))grip=playing?G(17,-138,C(0,0,13,skin,7)+C(3,-6,6,skin,4),1,20)+G(85,-171,C(0,0,10,skin,6)+L('M-5 -2V-8M0-2V-9M5-2V-7',skin,3),1,-28):pose==='carry'?G(36,-139,C(0,0,13,skin,7)+C(3,-6,6,skin,4)):G(hx-1,hy,C(0,0,8,skin,6)+C(1,-5,4,skin,5))
return L(`M${far?25:-25} -201L${ex} ${ey}L${hx-10*Math.cos(a)} ${hy-10*Math.sin(a)}`,c,24)+G(hx,hy,R(-20,-12,9,24,far?sleeve:coat,2)+R(-12,-10,5,20,iv,1),1,a*180/Math.PI)+hand
}
const style=seed%4
const head=G(0,-254,C(-7,-6,39,hair,44)+(style===1?C(-42,-27,23,hair)+L('M-39-47Q-23-41-29-14',och,3):style===0?P('M-38-19C-53 21-42 53-62 71Q-28 86-6 61L4 6Z',hair)+dim(.13,L('M-38 15Q-37 43-47 62',iv,2)):style===2?rep(6,i=>C(-29+i*11,-34-Math.sin(i*.65)*10,14,hair)):'')+(back?'':P('M-25-25Q-10-45 20-30Q32-23 31-7L38 5Q40 9 32 10Q30 38 14 38Q-19 32-24 7Z',skin)+P('M-37 7Q-49-44-7-49Q23-51 34-21Q24-15 6-30Q-4-9-28 5L-24 20Z',hair)+C(-23,5,7,skin,9)+C(-23,14,3.5,gold)+(seed%6===3?L('M-19 -4L34 -4M11 -4L14 5Q24 16 32 4L34-4',ink,3)+L('M20-1l-3 5',iv,1.5):''))+dim(.13,L('M-36-23Q-29-43-8-42',iv,3)+L('M-33-31Q-26-43-18-46',iv,1.6)),1,pose==='think'||pose==='read'?9:dance?-10:0)
const torso=arm(true)+P('M-44-108L-41-192Q-42-220-12-225L13-225Q36-220 40-193L47-108Q4-101-44-108Z',coat)+dim(.2,P('M-41-200L-9-148L-21-110H-43Z',ink))+L('M-38-113Q1-108 41-113',sleeve,3)+(back?'':P('M-19-224L16-223L19-178Z',iv)+P('M-13-248H12L15-211L-13-221Z',skin)+dim(.19,P('M-13-235L13-221V-213Z',plum))+P('M-13-225L-24-215L-9-211L-16-203L21-174Z',sleeve)+C(23,-158,2.6,gold))+head+arm(false)+prop+grip
return `<g data-person="${id}">${G(x,y,dim(.24,C(0,1,walk?101:68,ink,9))+legs+G(0,-116,G(0,116,torso),1,bend?27:dance?12:0),k,0,dir)}</g>`
}
const tree=(x,y,k=1,c=pine)=>G(x,y,dim(.18,C(0,0,68,ink,9))+C(0,-145,65,c,105)+C(-43,-112,43,c,57)+dim(.34,C(18,-164,42,'#55a388',74))+L('M0 0V-190M0 -105L-34 -141M0-155L25-182M0 -87L31 -124',ink,6)+rep(8,i=>G(i%2?36:-28,-107-i*14,C(0,0,4,mint,10),.72,i%2?39:-32)),k)
const lamp=(x,y)=>G(x,y,C(0,0,47,plum,7)+L('M0 0V-225',och,6)+dim(.13,P('M-35 -180L-127 0H127L35 -180Z',gold))+C(0,-195,23,iv)+P('M-35 -248H35L58-193H-58Z',och)+rep(7,i=>L(`M${-31+i*10} -246L${-49+i*16} -195`,gold,2))+L('M-56-193H56',iv,4))

const floor=(c,y=418)=>R(-4000,y,9000,3500,c)+dim(.19,rep(9,i=>L(`M-2000 ${y+12+i*i*8}h4500`,ink,2))+rep(26,i=>L(`M${i*93-700} ${y}l${(i*93-1150)*3} 1030`,ink,1.6)))+dim(.21,L(`M-2400 ${y+3}h4800`,gold,3))
const skyline=(y,c)=>rep(26,i=>G(i*78-470,y-(i*49%150),R(0,0,79,280,c)+R(14,-11,32,14,c)+R(0,0,13,215,'#25183129')+rep(8,j=>R(14+j%2*32,14+Math.floor(j/2)*30,15,17,(j+i)%3?'#ffffff25':gold))))
const shelf=(x,y,k=1)=>G(x,y,R(-91,-7,182,345,wood,4)+R(-87,0,174,326,plum)+rep(4,j=>G(0,j*78,rep(9,i=>G(-75+i*17,16+(i*11+j*7)%22,R(0,0,14,57-(i*11+j*7)%22,[rose,och,iv,blue,mint][(j+i)%5],1)+R(2,5,10,2,'#ffffff85')+R(2,10,10,2,'#351a3240')+R(4,19,6,9,'#50243750')))+R(-90,73,180,9,wood)+R(-89,73,178,2,och))),k)
const windowArt=(x,y,k=1)=>G(x,y,R(-133,-155,266,303,'#46203b66',127)+R(-124,-147,248,289,gold,121)+R(-114,-137,228,269,rose,112)+C(36,-57,44,gold)+dim(.35,L('M-59-67H14M-76-57H-28M22-29H87',iv,6))+P('M-112 18L-49-21L28 36L112 3L101 66H-103Z',wine)+P('M-104 57L-36 27L9 52L80 35L99 74L69 107H-66Z',pine)+R(-112,69,224,68,pine)+dim(.21,P('M-67-108L-105 5V57L-27-131Z',iv))+L('M0-139V140M-112 0H112',iv,7)+R(-142,126,284,14,gold,4)+R(-130,140,260,6,wood,2),k)
const crowd=(y,qty=8,step=94)=>rep(qty,i=>G(450+(i-(qty-1)/2)*step,y+i%3*10,C(0,-50,31,i%2?ink:plum,39)+(i%3===0?C(-14,-85,15,plum):'')+R(-54,-25,108,127,i%2?ink:plum,33)))
const sign=(x,y,t,c=ink)=>G(x,y,R(-100,-23,200,46,c,7)+T(0,7,t,iv,17))
const envelope=R(-96,-60,192,120,gold,6)+P('M-96-56L0 19L96-56Z',iv)+C(0,11,17,wine)
const frameArt=(x,y,k=1)=>G(x,y,R(-69,-86,138,172,ink,5)+R(-61,-78,122,156,iv)+C(-13,-28,32,och)+P('M-52 24L-4-12L52 30V65H-52Z',wine)+P('M-52 48L22 10L52 41V66H-52Z',pine),k)
let sceneNumber=0;
const speech=n=>book.id?['<','>'].includes(pages[n][3]):/^(Lia|Mãe|Helena)/.test(pages[n][1])
const right=n=>book.id?pages[n][3]==='>':['Helena','Mãe'].includes(pages[n][1])
function stage(n){
const id=book.id,end=pages.length-1,late=n>=end-2
let sky=rose,base='',cast='',front='',cx=450,cy=296,span=798,high=400,mode='top',key=''
const A=(x,y,p,k=1,d=1,obj='',i=0,opt='')=>actor(i,x,y,p,k,d,obj,opt)
const B=(x,y,p,k=1,d=-1,obj='',opt='')=>A(x,y,p,k,d,obj,1,opt)
const note=G(61,-189,paper(),.31,15),phone=G(57,-201,cell(),.23,13),folder=G(59,-145,R(-46,-33,92,66,och,4)+R(-37,-25,74,8,iv),1,-9)
const plant=(x,y,k=1)=>G(x,y,rep(5,i=>G(0,0,P('M0 0Q-28-60 0-98Q26-58 0 0',i%2?pine:'#41817a')+L('M0-3V-74','#ffe4aa44',2),1,i*36-72))+P('M-35 0H35L26 53H-24Z',red)+R(-38,-3,76,10,och,2)+L('M-28 17h56',rose,4),k)
const board=(t,c=pine)=>R(190,42,520,248,wood,6)+R(200,52,500,228,c,4)+T(450,113,t,iv,26)
const desk=(x,y,k=1,c=wood)=>G(x,y,R(-149,0,17,116/k,plum)+R(132,0,17,116/k,plum)+R(-148,0,296,28,'#663743')+R(-168,-8,336,22,c,5)+L('M-164-5H164','#ffaa7755',4),k)
const beam=(x,c)=>dim(.17,P(`M${x-24} -110L${x-188} 433H${x+188}L${x+24} -110Z`,c))+dim(.25,C(x,436,176,c,26))
const close=(l,r,y=257,w=380)=>{if(speech(n)){cx=right(n)?r:l;cy=y;span=w;high=335;mode=right(n)?'r':'l'}}
const focus=(x,y,width=440,height=320)=>{cx=x;cy=y;span=width;high=height}
const object=(art,c=wood,angle=-9)=>{sky=c;base=dim(.2,rep(15,i=>L(`M-2000 ${i*78-260}h5000`,ink,3)))+dim(.18,C(450,343,226,ink,91));cast=G(450,300,fx('pop',art),1.44,angle);front='';focus(450,300,590,338);key='object'}
const street=(night=false)=>{sky=night?'#3d4770':'#ed926d';return C(610,128,74,night?iv:gold)+skyline(304,night?'#292c4c':wine)+floor(night?ink:plum,368)+R(-3000,392,6000,105,night?blue:'#736077')+rep(22,i=>R(i*132-780,474,78,6,gold))}
const home=()=>floor('#753d47')+windowArt(462,177,.98)+plant(132,373,1.12)+lamp(778,425)
const hall=()=>floor('#61304a')+beam(440,gold)+rep(2,i=>G(i?900:0,0,P('M-900-500H227Q196 190 80 280L152 511H-900Z',wine)+P('M-100-500H139Q176 150 33 294L78 530H-100Z',plum)+L('M19 286L98 269',och,14),1,0,i?-1:1))
const piano=R(-155,-25,310,52,ink,6)+rep(21,i=>R(-147+i*14,-18,12,40,iv))+rep(20,i=>i%7===2||i%7===6?'':R(-139+i*14,-19,10,23,ink))
const pen=R(-78,-6,149,12,ink,6)+P('M-78-6L-96 0L-78 6Z',gold)+R(36,-6,5,12,och)
const keys=L('M-50 -13a34 34 0 1 1 3 0',gold,8)+G(-41,-8,L('M0 0v86h23m-23-22h15',gold,14)+C(0,0,17,och)+C(0,0,8,wood),1,-32)+G(-51,-9,L('M0 0v75h23m-23-22h15',iv,12)+C(0,0,14,iv)+C(0,0,7,wood),1,19)
const ruler=R(-132,-14,264,28,och,3)+rep(31,i=>R(-120+i*8,-14,2,i%5?8:17,wood))
const lectern=(x,y)=>G(x,y,P('M-60 0H60L46 140H-46Z',wood)+R(-73,-9,146,17,och,3)+L('M-37 0q0-49 30-49',ink,5)+C(-7,-49,7,ink))
const clock=(x,y,h=1)=>G(x,y,C(0,0,49,plum)+C(0,0,43,iv)+rep(12,i=>G(0,0,R(-1,-40,3,6,wood),1,i*30))+L('M0-30V0L19 10',ink,5),h)
const guitar=G(23,-140,C(-28,0,35,och)+C(10,0,27,och)+R(21,-8,104,16,wood,5)+C(0,0,17,iv)+C(0,0,14,plum)+R(-39,-14,6,28,wood)+R(116,-12,21,24,och,4)+rep(3,i=>C(119+i*7,-14,2,iv)+C(119+i*7,14,2,iv))+rep(8,i=>R(36+i*10,-8,1,16,gold))+L('M-36 -3H121M-36 3H121',iv,1.3),1,-28)
const wave=(x,y,k=1)=>G(x,y,rep(38,i=>{let h=6+Math.abs(Math.sin(i*2.4)*55*Math.sin(i*.24));return R(-150+i*8,-h/2,5,h,i%4?mint:gold,3)}),k)
const group=(count=4)=>rep(count,i=>A(163+i*(567/(count-1)),387,i%3===0?'raise':i%3===1?'read':'think',.61,i<count/2?1:-1,'',i+3))
const kitchen=()=>floor(wood)+R(160,40,580,157,wine)+rep(4,i=>R(168+i*144,48,130,141,'#bd614e',5))+R(50,261,800,145,plum)+R(30,245,840,23,och)+G(446,236,bookpile,.56)
switch(id){

case 0:{
sky='#865065'
if(n===0||n===23){sky=ink;base=hall();cast=fx('float',A(473,429,'dance',1.09));front=crowd(530);break}
if(n===2){object(paper('LIA')+G(30,13,pen,1,32),pine);break}
if(n===10){object(C(0,0,105,iv)+C(0,0,82,gold)+C(0,0,74,iv)+G(37,10,C(-46,0,32,blue,19)+R(-23,-6,125,12,blue,6),1,-22));break}
if(n===13){object(cell('RASCUNHO')+R(-39,-45,81,118,iv)+T(0,-12,'Agradeço a',ink,10)+T(0,7,'vaga, mas…',ink,10),wine,6);break}
if(n>=8&&n<=12||n===21){
sky='#e3a26b';base=kitchen()
cast=A(315,440,n===11?'think':'read',.68,1,n===11?'':note)+B(589,431,'carry',.98,-1,'','elder')
front=desk(590,342,.94)+C(560,325,45,iv,12)
close(322,590,right(n)?258:324,366)
}else{
base=home()+chair(630,340,plum,.98)
cast=B(631,447,'sit',.95,-1)+A(n===17?211:292,442,n===17?'walk':n===3?'phone':n===1||n===18?'talk':'think',1,1,n===3?phone:'')
front=G(154,410,bag(wood),.71)
close(303,609,right(n)?270:240,n%3?354:424)
}break}
case 1:{
if(n===3){object(cell('NO CAIS')+G(-100,15,keys,.92,10),pine);break}
if(n>=8){sky='#ee9975';base=C(584,152,85,gold)+P('M-2000 302L103 211L280 282L420 223L620 280L810 178L2200 304V490H-2000Z',blue)+floor('#37858c',307)+rep(28,i=>R(i*119%1100-120,329+i*47%218,28+i%3*26,4,mint,2))
cast=fx('float',G(485,366,P('M-191 0H181L118 64H-127Z',plum)+L('M0-240V0',ink,7)+P('M-8-238V-18H-149Z',iv)+P('M8-209L128-25H8Z',och)+A(58,-1,'raise',.44,1)))
front=R(-2000,419,2340,35,wood)+R(280,366,27,146,plum)+A(209,418,'walk',.69);break}
sky='#a85c54';base=home()+clock(700,104,.78)
cast=A(331,437,n===1?'phone':n===4?'think':'bend',.98,1,n===1?phone:'')+B(666,431,'read',.87,-1,note,'elder')
front=R(390,324,185,146,wood)+R(347,326,213,61,och,6)+C(451,354,9,plum)+G(431,314,keys,.32,55)
close(361,638,284,n===4?330:455);break}
case 2:{
if(n===5){object(paper('PLANTA')+G(0,4,ruler,1,32),blue);break}
if(n===7){sky=plum;base=R(216,-200,468,688,ink)+R(228,74,220,410,blue)+R(453,74,220,410,blue)+sign(450,45,'↓  06')+floor(ink,464);cast=A(453,451,'back',1.18);break}
sky='#527b84';base=floor(plum)+R(137,38,590,239,pine)+rep(4,i=>G(221+i*139,141,paper(),.75)+R(181+i*139,93,73,73,mint)+L(`M${181+i*139} 165l45-57 28 45`,pine,4))
cast=A(293,440,n===4?'point':n===0?'bend':'carry',1,1,n===4?'':folder)+B(642,438,'talk',.93)
front=desk(446,344,1.45)+G(433,322,ruler,.73,0)+G(592,322,bookpile,.61)
if(n===end)object(R(-164,-100,328,203,ink,12)+R(-155,-89,310,178,iv)+T(0,-49,'NOVO E-MAIL',wood,15)+T(0,12,'Esse desenho é meu.',ink,21)+R(-190,100,380,13,blue,5),pine,0)
else close(302,621,237,n%2?392:329);break}
case 3:{
sky='#4a4067';base=floor(plum)+R(169,23,562,257,ink)+R(180,35,540,230,iv)+(speech(n)?'':T(450,88,'SEMINÁRIO',pine,27))+rep(5,i=>R(313+i*58,220-[55,103,67,43,87][i],42,[55,103,67,43,87][i],[rose,red,och,mint,pine][i],3))+beam(466,iv)
if(n===4){object(rep(3,i=>G((i-1)*108,0,R(-50,-59,100,115,iv,7)+R(-50,-59,100,28,red,4)+T(0,26,['04','18','25'][i],ink,37),1,i*8-8)),blue);break}
cast=A(n>=8?392:241,441,n===1?'think':n>=8?'talk':'read',.85,1,note)+B(n>=8?575:486,433,n===3?'point':'talk',.91)
front=lectern(460,304)+crowd(528,11)
close(n>=8?400:260,n>=8?565:487,271,388)
break}
case 4:{
sky='#b57456';base=floor('#764448')+shelf(174,62)+shelf(737,62)+windowArt(457,152,.94)
if(n>=5&&n<=7){object(paper('O SAPATO')+G(0,0,R(-105,-20,210,40,gold,5)+T(0,5,n===7?'Estou pensando que…':'Vão achar infantil.',ink,14),1,4)+G(95,0,pen,.86,-70),pine,5);break}
cast=chair(300,350,red,.86)+chair(600,348,blue,.88)+B(606,448,'sit',.88)+A(n>=10?445:301,444,n>=10?'read':n===0?'walk':'hug',n>=10?1:.88,1,n>=10?note:'')
front=G(194,405,bag(),.7)+crowd(542,5,147)
close(316,591,264,381);break}
case 5:{
sky='#412f50';base=floor(ink)+rep(9,i=>R(126+72*i,32,60,259,i%2?plum:'#643657',7))+wave(450,122,1.7)+beam(341,rose)
if(n===4){object(cell('BANDA')+G(103,0,L('M-55 16v-58L5-59V0',gold,10)+C(-68,17,19,gold,14)+C(-7,1,19,gold,14)),wine);break}
cast=(n===5?'':A(355,446,n===8?'read':n===1?'think':'talk',1,1,n===8?note:''))+B(622,431,'carry',.84,-1,guitar)
front=G(454,237,mic,1.63)+G(190,360,piano,.7)+L('M104 377L268 453M268 377L104 453',ink,8)
close(339,601,248,398)
break}
case 6:{
sky='#e4a06c'
if(n===4){object(G(-67,0,paper('DOMINGO'),.94)+G(68,0,paper('CONSULTAS'),.94)+L('M0-84V83',wood,5)+G(-70,5,R(-46,-29,92,63,wood,5)+rep(5,i=>R(-39,-24+i*10,78,7,i%2?red:gold))),pine,8);break}
if(n<7){
base=kitchen()+R(331,284,204,126,ink,8)+R(345,312,176,74,wood,6)+rep(4,i=>C(373+i*41,300,6,iv))
cast=A(284,434,n===0?'bend':n===5?'hug':'carry',.94,1,n===5?'':G(73,-148,R(-61,-14,122,36,red,7)+R(-54,-20,108,18,gold,6)+rep(6,i=>C(-41+i*16,-14,5,och))+R(-67,-6,134,6,wood,3)+L('M-32-27q-8-6 0-18M0-25q7-7 0-20M32-27q-8-7 0-18','#ffefc5aa',3)))+B(646,433,'walk',.96)
front=chair(540,374,plum,.81)
close(302,631,268,413)
}else{
base=home()+frameArt(237,143,.7);cast=A(195,422,'walk',.82)+B(686,430,'talk',.88)+A(409,398,'carry',.75,1,G(61,-145,C(0,0,75,och,21)+rep(4,i=>L(`M${i*26-49} -9l-8 17`,iv,4))),4,'elder')
front=desk(465,349,1.39)+rep(3,i=>C(312+i*150,341,42,iv,8))+G(526,338,plant(0,0),.41)
close(213,663)
}break}
case 7:{
sky='#4b426a';base=floor('#322946')+R(20,50,860,350,'#665782',28)+windowArt(217,185,.75)+R(373,-450,53,892,plum)+R(426,-450,570,878,'#aa665e')+lamp(743,401)
if(n<8){
cast=A(262,443,'phone',.92,1,phone)+B(622,438,n===2?'point':'phone',.95,-1,n===2?'':phone)
front=G(445,187,fx('pop',cell('PAI')),.89,8)+rep(3,i=>R(346+i*23,240-i*10,12,12,iv,6))
if(n===3)object(G(-80,0,cell('PAI',wine),1,-8)+G(80,0,cell('MÃE'),1,12),plum,0)
else close(264,613,263,354)
}else{
sky='#af746a';base=floor(plum)+R(315,65,270,253,iv,9)+R(315,65,270,52,red,9)+(speech(n)?'':T(450,100,'SÁBADO',iv,24))+rep(28,i=>R(332+i%7*35,135+Math.floor(i/7)*42,27,31,[12,13].includes(i)?och:'#d7ad91',4))
cast=A(274,442,'raise',.86)+B(631,437,'point',1)
close(280,612,270,410)
}break}
case 8:{
sky='#b88063';base=floor('#74404b',393)+P('M-2500-2300H221V394L-2500 1400Z',wine)+P('M679-2300H3500V1400L679 394Z',wine)+R(346,26,208,375,plum)+R(356,38,187,360,pine)+R(373,55,151,171,'#ffffff13')+C(521,258,9,gold)+P('M390 402H513L811 990H35Z',och)
const hooks=R(-125,-66,250,24,wood,7)+rep(3,i=>G(i*90-90,-43,L('M0-8v28q18 17 20-5',gold,7)))
base+=G(269,169,hooks,.62)
if(n===4){object(hooks+P('M-82-26l-48 32-7 56 20 3 6-25v70h72V28l25 33 9-11-21-68Z',blue)+P('M9-26l-48 32 2 67 18-9 2-22v74h74V26l17 24 17-8-23-61Z',wine),rose,0);break}
cast=A(290,441,n===0?'walk':n===5?'point':'talk',.81)+B(651,434,n===0?'bend':'talk',.99)
if(n<8)front=G(443,389,bag(),.93,17)
else {cast+=A(473,401,'raise',.72,-1,'',2);front=G(214,179,bag(och),.52)}
close(307,622,277,403);break}
case 9:{
sky='#282542';base=hall()+beam(605,iv)+C(450,431,272,'#efab7055',38)
const swapped=n>=3&&n<8
base+=chair(278,352,red)+chair(627,352,pine)
cast=A(swapped?632:281,439,n===3||n===8?'walk':n===5?'talk':'carry',.96,swapped?-1:1,n===5?'':folder)+B(swapped?281:632,439,n===3||n===8?'walk':'talk',.94,swapped?1:-1)+A(449,386,'point',.58,1,'',3)
front=crowd(552,7)
if(n===3||n===8)front+=L('M306 120Q451 23 588 120l-24 -39M588 120l-52 -1',gold,7)
if(n===6)object(R(-128,-80,256,165,och,8)+R(-111,-61,223,135,iv)+P('M-140-38H141L128 87H-130Z',wine)+T(0,17,'DESPESAS',iv,16),blue)
else if(n===9)object(G(-72,0,paper('CASA'),.93)+G(68,0,paper('TOTAL'),.93)+G(52,18,pen,.8,-47),wood)
else close(swapped?622:296,swapped?290:608,256,365)
break}
case 10:{
sky='#608582'
if(n<=2||n===11){
base=floor(pine)+windowArt(433,152)+group(5)
cast=A(440,447,'hug',.95)
front=rep(3,i=>G(224+i*224,106+i%2*70,R(-98,-23,196,45,iv,21)+T(0,6,['Quer carona?','Tem uma vaga!','E um curso?'][i],plum,17)))
close(442,696)
}else{
base=floor(blue)+R(153,18,211,393,plum)+R(168,34,183,379,och)+R(731,232,97,188,iv,10)+R(748,140,63,96,mint,16)+R(750,263,58,76,blue)+plant(488,303,.8)
cast=A(345,443,n===3?'walk':'carry',.98,1,G(45,-151,P('M-15-17H15L10 13H-10Z',iv)+R(-15,-18,30,5,mint,2)))+B(592,434,n===8?'bend':n===6?'talk':'think',.93)
front=R(463,350,115,13,wood,4)+R(477,361,9,90,plum)+R(554,361,9,90,plum)+G(533,341,cell(),.19,90)
close(361,578,246,n===7?335:391)
}break}
case 11:{
sky='#a46d71';base=floor(plum)+R(186,34,536,238,wood)+R(200,48,508,210,'#ce9168')+rep(10,i=>G(253+i%5*98,103+Math.floor(i/5)*94,paper(),.42,8-i*2))
if(n===4){object(envelope+G(76,-18,paper('DESCULPA'),.77,18),pine);break}
if(n===8||n===end){cast=group(5);front=crowd(543,5,170)}
else{cast=A(381,442,n===0?'hug':n>=5?'read':'think',1.04,1,n>=5?note:'')+B(682,432,n===2?'think':'talk',.86)+A(190,405,'back',.75,1,'',3);front=crowd(540);close(404,671,251,n===5?326:400)}
break}
case 12:{
base=street(n<7)+R(212,92,13,323,ink)+R(535,93,14,323,ink)+R(161,82,441,23,ink,7)+dim(.4,R(227,105,309,272,mint))+R(613,116,10,287,ink)+sign(617,139,'62  •  VILA')+R(559,165,118,49,iv)+T(618,197,'06:00',wine,22)+L('M572 175l89 30',red,5)
if(n===4){object(G(-55,0,paper('PEDIDO 01'),.87,-4)+G(56,0,paper('PEDIDO 02'),.94,14)+sign(0,20,'PROTOCOLO',wine),pine);break}
cast=A(311,438,n===0?'phone':n===6?'hug':'talk',.98,1,n===0?phone:'')+B(499,433,'carry',.93,-1,folder)
if(n>=7)cast+=A(734,425,'walk',.8,-1,'',5)
else front=dim(.3,fx('rain',rep(80,i=>L(`M${i*71%1200-140} ${i*87%750-174}l-8 28`,iv,2))))
close(331,509,278,388)
break}
case 13:{
if(n===4){object(paper('ATA')+G(61,13,clock(0,0),.89)+T(-19,65,'TER • 10h',wood,12),wine);break}
if(n<7){
sky='#86b8af';base=C(307,100,71,gold)+skyline(330,blue)+floor('#478070',340)+tree(150,383,1.29)+tree(726,387,1.16)+R(266,385,416,71,'#d07c54',11)+C(469,415,80,iv,15)+C(469,415,71,'#d07c54',12)+L('M463 385v68M481 379V124h91',ink,10)+R(472,94,130,79,iv,3)+R(511,122,52,43,red)+R(516,127,42,33,iv)+L('M504 167h66l-12 38h-41Z',wine,6)
cast=A(286,446,'phone',.94,1,phone)+B(663,428,'point',.91)
front=fx('bounce',C(424,400,24,och)+L('M403 400h42M424 379v41',wood,3))
close(304,645)
}else{
sky=wine;base=floor(plum)+board('ASSEMBLEIA',blue)+rep(3,i=>R(290+i*117,152,85,88,iv)+T(332+i*117,212,'ABC'[i],pine,36))
cast=B(453,432,'raise',.94)+A(226,420,'carry',.81,1,folder);front=lectern(433,308)+crowd(520,10)
close(242,464)
}break}
case 14:{
if(n===4){object(R(-170,-86,340,170,ink,15)+wave(0,0,.94)+T(0,-53,'03   DEPOIMENTOS',iv,15)+R(-135,47,270,4,mint)+C(-12,49,8,red),blue,0);break}
if(n<7){
sky='#633858';base=floor(plum)+R(193,50,527,235,ink,18)+wave(452,214,1.43)+(speech(n)?'':sign(450,112,'NO AR',red))
cast=A(306,426,n===1?'read':'talk',.99,1,n===1?note:'')+B(614,436,'point',1)
front=G(389,252,mic,1.03)+G(535,252,mic,1.03)+R(92,377,729,155,ink,8)+rep(14,i=>R(239+i*31,390,7,46,blue)+R(234+i*31,391+i%3*13,17,10,i%3?iv:red))
close(322,589,260,366)
}else{
sky=ink;base=floor(plum)+rep(6,i=>shelf(42+i*166,38,.98))+beam(456,iv)+clock(468,135,.78)
cast=rep(4,i=>A(227+i*137,420,'read',.72,1,note,i+2))
front=desk(450,345,1.89)+G(520,311,bookpile,.7)+A(685,476,'back',1.16)
if(n===8){front=A(326,447,'phone',1,1,phone);close(324,612)}
}break}
case 15:{
sky='#598680'
if(n===4||n===7||n===end){
object(G(-83,0,R(-77,-96,154,192,blue,7)+rep(4,i=>R(-55,-69+i*40,103,25,iv,4)+T(-6,-51+i*40,['Ouvir','Anotar','Retomar','Conferir'][i],ink,12)))+G(94,6,cell('RETORNOS'),.96),plum,0);break}
if(n>=5&&n<=8){base=floor(pine)+R(132,57,631,263,mint)+sign(445,99,'RECEPÇÃO');cast=A(455,435,'think',.96);front=desk(443,355,1.73)+G(568,307,cell(),.4,0)+G(302,329,bookpile,.76);if(n===6)close(447,615)}
else{base=floor('#483552')+frameArt(175,137)+lamp(735,409)+R(406,63,247,266,iv,9)+rep(4,i=>R(435,93+i*54,175-i%2*69,25,[pine,och,rose,blue][i],7))
cast=chair(276,337,plum,.95)+A(283,440,'read',.95,1,note)+B(655,436,n===2?'think':'point',1)
close(298,623,244)}
break}
case 16:{
sky='#516882';base=floor('#263851')+rep(3,j=>G(137+j*238,42,R(0,0,216,309,ink)+rep(3,i=>G(12,21+94*i,rep(3,t=>R(t*64,0,58,73,[wood,och,rose][(i+t+j)%3])+R(t*64+22,0,13,31,gold)+R(t*64+8,46,24,14,iv))+R(-14,72,221,11,blue)))))+L('M-900 464H2200',och,9)
if(n===4){object(paper('SUPERVISÃO')+R(-108,-16,216,33,gold)+T(0,6,'Negociar prioridades',ink,16)+G(111,10,pen,.92,-66),pine);break}
if(n>=8){cast=A(242,439,'read',.98,1,note)+B(452,414,'point',.84)+A(684,423,'carry',.85,-1,G(55,-158,R(-55,-39,110,79,och)+R(-7,-39,15,29,iv)),4)}
else cast=A(323,443,n===0?'walk':'read',1,1,note)+B(613,441,n===2?'point':'carry',.96,-1,folder)
front=R(697,380,107,75,och)+R(733,380,20,31,iv)+R(119,365,91,91,wood)+R(146,365,17,33,gold)
close(330,599)
break}
case 17:{
sky='#be7866';base=floor(wine)+R(218,39,514,332,iv,8)+R(229,50,492,309,'#92c3b6')+C(560,147,72,gold)+tree(305,346,.88)+tree(691,352,.92)+R(446,49,13,319,iv)
if(n===4){object(G(-19,0,paper('ENTREVISTA'),.97)+G(0,35,P('M-121-37H-17L0-19H125L111 77H-110Z',wine)+T(0,31,'PARTICULAR',iv,16)),wood);break}
if(n===3||n>=8){
sky='#5b726e';base=floor(wood)+board('LEITURA')+rep(4,i=>R(341,144+i*25,i%2?166:207,5,iv))+shelf(803,82,.88)
cast=chair(595,365,blue,.74)+A(425,448,n===3?'walk':'read',.73,1,n===3?'':note,3)
front=G(273,404,bag(wine),.72)+crowd(547,6,149)
if(n===3)focus(447,320,567,333)
}else{cast=A(309,439,'carry',1,1,folder)+B(642,433,n===6?'talk':'think',.98);front=plant(780,358,1.4);close(325,626)}
break}
}
const solo=()=>{mode='top';span=735;high=400;cx=450;cy=285}
const diagram=(words,colors=[pine,wine,blue])=>{
solo();sky=plum;base=dim(.21,rep(20,i=>C(450,305,840-i*42,i%2?plum:ink)));cast=rep(words.length,i=>G(450+(i-(words.length-1)/2)*234,300,fx('reveal step'+i,R(-104,-81,208,162,colors[i],30)+C(0,-70,25,gold)+T(0,-62,i+1,plum,22)+words[i].map((t,j)=>T(0,2+j*31,t,iv,t.length>15?15:19)).join(''))));cast='<g class="cardsH">'+cast+'</g><g class="cardsV" style="display:none">'+rep(words.length,i=>G(450,185+i*115,fx('reveal step'+i,R(-173,-49,346,98,colors[i],18)+C(-127,0,23,gold)+T(-127,7,i+1,plum,22)+words[i].map((t,j)=>T(26,7+(j-(words[i].length-1)/2)*25,t,iv,t.length>15?18:21)).join(''))))+'</g>';front='';span=760;high=267
}
if(id===0&&n===20){solo();sky=plum;base=R(-2000,-2000,2450,4500,wood)+R(450,-2000,2400,4500,blue);cast=A(339,439,'think',.77)+A(563,439,'think',1,-1)+sign(256,136,'NA COZINHA')+sign(648,136,'NA SESSÃO');front=G(207,297,C(-32,0,26,iv,16)+R(-14,-5,87,10,iv),1,-20)+G(693,283,pen,.84,-22)}
if(id===1&&n===0){object(R(-166,-99,332,216,wood,9)+R(-153,-86,306,190,plum,9)+G(-56,3,keys)+G(76,-15,fx('buzz',cell('PASSEIO')), .74,17)+R(-169,74,338,47,och,7)+C(0,98,11,plum),wine,0)}
if(id===1&&n===10)diagram([['O desejo','de ir'],['A culpa','por querer ir'],['O acordo','com a avó']])
if(id===2&&n===0){sky=blue;base=floor(plum)+board('PROJETO',iv)+R(310,85,276,148,mint)+P('M324 207V150L418 95L552 144V207Z',pine)+rep(4,i=>R(346+i*52,155,26,52,gold));cast=A(619,402,'point',.92,-1,'',4)+A(314,493,'back',1.24);front=crowd(556,8)}
if(id===2&&n===11)diagram([['Na reunião','Nina se cala'],['Na oficina','Cris pega a régua'],['Com Cris','a raiva sai']])
if(id===3&&n===0){sky=plum;base=hall()+sign(516,119,'05:00',ink)+C(461,408,167,plum,21);cast=A(365,434,'read',1.02,1,note);front=G(573,261,mic,1.49)+crowd(542,11)}
if(id===3&&n===10)diagram([['Lu pede','a troca'],['A tensão','diminui'],['Lu pede','mais vezes']])
if(id===4&&n===0){sky=blue;base=floor(plum)+R(209,19,216,396,ink)+R(217,32,200,376,gold)+P('M218 407H417L740 730H-106Z','#fca96566');cast=chair(587,347,red,1.19)+chair(780,347,plum,1.19)+A(317,432,'walk',.87,1,G(-60,-113,bag(),.75));front=G(594,332,paper('CONTO'),.43,12)}
if(id===4&&n===7)object(R(-180,-72,360,144,iv,13)+T(0,-18,'Estou tendo o pensamento',pine,18)+T(0,12,'de que vão achar meu',pine,18)+T(0,42,'conto infantil.',pine,18),wine,0)
if(id===4&&n===11){object(G(-93,0,paper('O SAPATO'),.8)+G(67,16,P('M-69 -8Q-31 1-16-45L12-42Q24-4 68 9Q99 17 75 41H-69Z',red)+R(-75,37,157,14,iv,6)+L('M8-18l18-14M18-6l18-13',gold,4)),pine)}
if(id===5&&n===0){sky=ink;base=wave(450,238,2.45)+beam(486,rose);cast=A(434,464,'think',1.19);front=G(430,156,L('M-62 1V-16Q0-112 61-16V0',och,14)+R(-67,-13,32,64,red,10)+R(44,-11,28,48,red,10))+G(470,410,piano,1.78)+R(211,454,16,114,ink)+R(692,454,16,114,ink)}
if(id===5&&n===end)diagram([['Resignação','“Sou ruim”'],['Evitação','“Vou faltar”'],['Hipercompensação','“E os erros','de vocês?”']])
if(id===6&&n===0){cast=A(311,440,'carry',1,1,G(74,-146,R(-60,-18,120,37,red,8)+R(-54,-19,108,16,gold,6)+rep(6,i=>C(-41+i*16,-14,5,och))+R(-67,-6,134,6,wood,3)+L('M-32-27q-8-6 0-18M0-25q7-7 0-20M32-27q-8-7 0-18','#ffefc5aa',3)));front=chair(603,348,plum)+G(601,297,frameArt(0,0),.5)}
if(id===6&&n===9){solo();sky=wine;base=floor(plum)+beam(442,iv);cast=chair(448,352,red,1.2)+G(445,292,frameArt(0,0),.64);front=G(590,445,bookpile,.8)}
if(id===7&&n===11){solo();sky=plum;base=L('M198 357L442 194L693 357',gold,5);cast=G(197,340,cell('PAI'),.94,-10)+G(698,340,cell('MÃE'),.94,10)+A(442,429,'think',.93)}
if(id===8&&n===0){cast=G(459,338,bag(),1.67,14);front='';focus(458,330,531,296)}
if(id===8&&n===end)object(R(-172,-92,344,42,wood,5)+rep(3,i=>G(-113+i*114,-64,L('M0-12V28q14 19 19-4',gold,8)+G(0,83,bag([och,wine,pine][i]),.92))),blue,0)
if(id===9&&(n===3||n===8)){cast=fx('swapL',A(287,438,'walk',.93))+fx('swapR',B(624,438,'walk',.93));front=L('M306 146Q451 49 588 146l-24 -39M588 146l-52 -1',gold,7)}
if(id===10&&n===0){cast=A(441,456,'hug',.87);front=rep(3,i=>G(217+i*228,139+i%2*9,fx('reveal step'+i,R(-99,-23,198,45,iv,22)+T(0,6,['Quer carona?','Tem uma vaga!','E um curso?'][i],plum,18))))}
if(id===11&&n===0){sky='#a95754';base=floor(plum)+beam(447,iv);cast=A(452,448,'hug',.89);front=rep(4,i=>G(201+i*166,118+i%2*17,fx('reveal step'+i,R(-78,-28,156,56,iv,22)+T(0,5,['Tudo bem!','Relaxa…','Já passou.','Acontece!'][i],wine,19))))}
if(id===11&&(n===8||n===end)){cast=group(5);front=G(454,427,envelope,.46,-12)+crowd(549,6,148)}
if(id===12&&n===0){cast=A(358,435,'phone',1,1,phone);front+=fx('pass',G(0,238,R(-139,0,402,181,och,23)+R(-122,15,367,75,ink,13)+rep(4,i=>R(i*90-114,22,80,61,blue,5))+C(-53,178,37,ink)+C(187,178,37,ink)+R(-138,112,399,24,red)))}
if(id===12&&n===end){cast=group(5)+A(473,468,'read',.99,1,note);front=G(660,293,sign(0,0,'REUNIÃO • 19h'),.84)}
if(id===13&&n===0){cast=A(347,444,'walk',.81,1,'',3)+B(655,421,'phone',.93,-1,phone)}
if(id===13&&n===3){object(R(-151,-100,302,202,iv,9)+T(0,-62,'COR DOS BANCOS',ink,18)+rep(3,i=>G(i*90-90,15,R(-35,-30,70,46,[pine,och,red][i],4)+R(-39,20,78,13,wood)+L('M-29 34v18M29 34v18',plum,6))),pine,0)}
if(id===14&&n===0){cast=A(375,425,'read',1.08,1,note);front=G(508,247,mic,1)+R(144,368,620,158,ink,12)+rep(13,i=>R(178+i*45,397,6,69,blue)+R(170+i*45,403+i%4*13,22,11,i%3?iv:red,2))}
if(id===14&&n===10)diagram([['Uma','publicação'],['Três pessoas','repetem'],['Parece haver','consenso']])
if(id===15&&n===0){cast=chair(321,334,wine,1.02)+A(320,446,'read',1.05,1,note);front=G(626,322,paper('RESULTADOS'),1.13,9)}
if(id===16&&n===0){cast=A(420,441,'carry',1.05,1,G(61,-164,bookpile,.82));front=R(132,368,641,124,ink)+rep(8,i=>C(177+i*79,408,25,blue))+G(279,335,bookpile,.86)+G(626,344,bookpile,.89)}
if(id===17&&n===0){sky='#8ab2ac';base=floor('#875052')+R(173,119,549,265,iv)+P('M106 128L450 18L791 128Z',red)+sign(451,144,'ESCOLA')+rep(4,i=>R(201+i*132,194,92,142,blue))+tree(135,418)+tree(781,414);cast=A(363,441,'walk',.97,1,folder)+A(552,438,'walk',.68,1,G(-38,-160,bag(och),.77),3);front=''}
if(id===17&&n===end)diagram([['Pergunta','da escola'],['Informação','necessária'],['Privacidade','preservada']])
if(id===10&&n===1){cast=B(560,442,'phone',1,-1,phone);base=floor(pine)+windowArt(433,152);front='';close(422,549)}
if(id===10&&n===2)front=''
if(id===9&&n>=4&&n<=7&&speech(n))mode=right(n)?'l':'r'
if(id===14&&n===8)cast=''

if(id===0&&n===23) {sky='#694658';base=home()+chair(630,340,plum,.98);cast=B(631,447,'sit',.95,-1)+A(320,443,'talk',1.01);front=''}
if(id===1&&n>=9&&n!==10){front='';cast=cast.replace('translate(485 366)','translate(460 366)')}
if(id===8&&n===8)front=G(213,179,bag(och),.52)
if(id===15&&(n===5||n===8)){base=floor('#483552')+frameArt(180,130,.81)+lamp(743,410)+plant(530,378,.94);cast=B(590,443,n===5?'talk':'think',1.02);front='';close(300,584,246)}
if(id===10&&n===2)base=floor(pine)+windowArt(433,152)
if(id===10&&n===11)front=''

if(id===14&&n===8)base+=desk(646,357,1.15)+G(578,334,bookpile,.78)
if(id===1&&n>=9&&n!==10)key='lake'
if(id===6&&n===9)key='empty'
if(id===0&&n===20)key='memory'
if(id===7&&n===11)span=875
if(id===0&&(n===0||n===23)){high=442;cy=264}
if(id===4&&n===10)focus(440,291,704,386)
if(id===14&&n===7)focus(456,277,791,422)
if(id===16&&n===0)focus(448,290,706,398)


if(mode!=='top'&&speech(n)){
const who=right(n)?1:0
cast='<g class="speaker'+who+'">'+cast+'</g>'
if(id===7&&n<8)front=''
}

if(mode!=='top'&&speech(n)){span*=n%3===1?.84:1;high*=n%3===1?.84:1;cy-=n%3===1?26:0}
if(mode==='top'&&span===760)span=894;
if(id===13&&n<7&&mode!=='top')span*=.92;
if(n!==0&&mode==='top'&&!key){span*=n%2?.89:.97;high*=n%2?.9:.97}
const bgId='sc'+(++sceneNumber)
const gradient=(name,a,b,o)=>`<linearGradient id="${bgId+name}" x1="0%" x2="25%" y1="0%" y2="100%"><stop stop-color="${a}" stop-opacity="${o}"/><stop offset=".58" stop-color="${a}" stop-opacity="0"/><stop offset="1" stop-color="${b}" stop-opacity="${o}"/></linearGradient>`
const defs=`<defs>${gradient('light',iv,ink,.26)}${gradient('paper',gold,plum,.1)}<pattern id="${bgId}dots" patternUnits="userSpaceOnUse" width="53" height="59">${rep(51,i=>C(i*31%53,(i*i*17+41*i)%59,.35+i%4*.14,i%2?iv:ink))}</pattern></defs>`
const wall=dim(.14,rep(10,i=>G(i*154-275,-4,R(-64,-120,133,535,'#fff2cc26')+L('M-63 400V-130M69 400V-130',iv,2))))+R(-2200,386,5000,30,'#34243c38')+L('M-2200 386h5000','#ffe7c34a',3)
const pendant=(x,y,k=1)=>G(x,y,L('M0-700V-36',ink,4)+C(0,4,19,gold)+P('M-53 0Q-46-45 0-43Q45-45 53 0Z',pine)+L('M-52 1H52',och,4)+dim(.09,P('M-40 4L-131 346H131L40 4Z',iv)),k)
const kitchenSet=rep(4,i=>G(234+i*145,75,L('M-56 2H56V104H-56Z','#eb976d',2)+R(38,70,7,27,gold,3)))+rep(3,i=>G(553+i*47,245,R(-17,-36-i*9,36,36+i*9,iv,5)+R(-18,-40-i*9,38,7,wood,3)+R(-14,-23,30,17,[pine,och,red][i],2)))+G(126,245,plant(0,-51),.71)
const skylineLight=dim(.3,rep(22,i=>G(79*i%1100-78,330+i*89%133,R(-30,0,56,2,gold,1)+R(-12,7,41,2,iv,1))))
const studio=rep(2,i=>G(i?775:121,375,R(-69,-160,138,197,ink,10)+C(0,-112,28,plum)+C(0,-112,17,blue)+C(0,-31,53,blue)+C(0,-31,46,plum)+C(0,-31,21,ink)+C(-6,-39,6,rose)+R(-58,37,116,12,plum,4)+R(-46,48,92,6,ink),.92))
const wings=rep(2,i=>G(i?900:0,0,rep(5,j=>P(`M${j*32+27} -160Q${j*30+25} 135 48 272Q${j*20} 135 ${j*32+12} -160Z`,j%2?'#ffbc7f26':'#210e243b'))+L('M40 294Q71 367 82 580M16 297L-13 530','#ffbc7f26',6),1,0,i?-1:1))
const streetlamp=(x,y)=>G(x,y,L('M0 0V-235Q0-265 28-265H65',ink,7)+R(38,-269,62,11,ink,5)+R(44,-258,49,5,iv)+dim(.12,P('M50-252L-35 0H181L88-252Z',gold)))
const curtain=()=>rep(2,i=>G(i?792:104,0,rep(6,j=>R(j*24-76,-230,28,634,j%2?'#512840':'#71314a',12))+R(-78,254,154,9,och,4)))
const stageSet=(id===0&&n===0)||id===9||id===3&&!n
let detail=''
if((!key||key==='lake')&&span!==894&&span!==760){
if(stageSet)detail=wings+rep(7,i=>G(225+i*75,404,C(0,0,9,och,4)+dim(.09,P('M-5-3L-25-95H25L6-3Z',iv))))
else if(id===0&&(n>=8&&n<=12||n===21)||id===6&&n<7)detail=kitchenSet+(id===6?clock(449,109,.77):'')
else if(id===1&&n>=8)detail=skylineLight+dim(.69,rep(3,i=>G(298+i*48,113+i%2*22,L('M-16 0Q-7 -5 0 6Q7 -5 16 0',ink,3))))+rep(key==='lake'?0:2,i=>G(89+i*173,399,R(-12,-36,24,112,wood,4)+R(-13,-28,26,9,gold)))
else if(id===12)detail=streetlamp(44,397)+streetlamp(756,396)+skylineLight+R(213,185,95,111,iv,4)+rep(6,i=>R(223,198+i*15,i%2?52:75,4,pine))
else if(id===13&&n<7)detail=rep(2,i=>G(i?806:70,407,R(-71,-54,142,13,wood,3)+R(-71,-36,142,13,wood,3)+R(-78,-16,156,12,och,3)+L('M-61-51V14M61-51V14',ink,6)))+dim(.6,rep(24,i=>G(i*89%1000,360+i*73%110,L('M-3-6L0 0L4-7',mint,2))))
else if(id===5||id===14&&n<7)detail=studio+L('M186 392Q290 434 322 414T454 423T677 411',ink,5)
else if(id===2&&n!==7||id===16)detail=pendant(149,69,.76)+pendant(753,69,.76)
else if(id===3||id===13)detail=curtain()+L('M167 23H738',ink,8)
else if(id===4||id===14)detail=pendant(459,48,.79)
else if(id===7&&n<8)detail=frameArt(582,86,.45)+G(177,388,plant(0,0),.83)
else if(id===8)detail=pendant(453,78,.77)+dim(.33,rep(9,i=>L(`M${385-i*7} ${416+i*16}h${130+i*14}`,iv,3)))
else if(id===10||id===11)detail=plant(75,357,1.1)+frameArt(803,125,.61)
else if(id===15||id===17&&n>0)detail=plant(107,361,1.05)+pendant(800,65,.85)
else if(id===6||id===1||id===0)detail=frameArt(172,122,.69)+G(817,389,plant(0,0),.77)
}
const isStreet=stageSet||id===12||id===13&&n<7||id===1&&n>=8||id===17&&n===0
const under=(!key&&!isStreet?wall:'')+base+detail+R(-3500,-340,8000,1020,`url(#${bgId}light)`)
const gloss=R(-3200,-310,7100,957,`url(#${bgId}paper)`)+dim(.085,R(-4500,-3000,10000,7500,`url(#${bgId}dots)`))
return `<svg aria-hidden="true" data-box="${[cx,cy,span,high].join(' ')}" data-mode="${mode}" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">${defs}${R(-5000,-5000,11000,11000,sky)}${under}<g class="cast">${cast}</g>${front}${gloss}</svg>`
}
document.addEventListener('click',event=>{
const trigger=event.target.closest('[data-ps-scene]');
if(!trigger||document.querySelector('ps-scene'))return;
const key=trigger.dataset.psScene,items=books.filter(b=>b.key===key);if(!items.length)return;const host=document.createElement('ps-scene'),root=host.attachShadow({mode:'open'});
root.innerHTML=`<style>*{box-sizing:border-box}dialog{max-width:none;max-height:none;width:100vw;height:100dvh;padding:0;border:none;background:#43243b;color:#fff0da;font:16px system-ui;overflow:hidden;overscroll-behavior:contain}
dialog::backdrop{background:transparent}main{touch-action:pan-y pinch-zoom}main,figure,svg{position:absolute;inset:0;margin:0;width:100%;height:100%}figure{overflow:hidden}figure:after{content:'';position:absolute;inset:0;background:linear-gradient(#24102899,transparent 20%,transparent 78%,#241028bd);pointer-events:none}
header,footer{position:absolute;z-index:3;left:3%;right:3%;display:flex;align-items:center;justify-content:space-between;gap:12px}header{top:max(12px,env(safe-area-inset-top));font:700 clamp(10px,1.1vw,14px) system-ui;letter-spacing:1.6px;text-transform:uppercase;text-shadow:0 2px 7px #291325}footer{bottom:max(14px,env(safe-area-inset-bottom))}
button{border:1px solid #ffecd878;border-radius:32px;background:#301c31c9;color:inherit;cursor:pointer;min-width:46px;height:46px;font:600 16px system-ui;padding:0 16px}button:hover{filter:brightness(1.14)}button:disabled{opacity:.35;cursor:default}button.next{background:#ffe6c4;color:#492a3c}button:focus-visible{outline:3px solid #ff926b}
article{position:absolute;width:min(43%,720px);right:6%;top:43%;transform:translateY(-50%);background:#fff1db;color:#352336;border-radius:32px;padding:clamp(20px,2.8vw,48px);filter:drop-shadow(0 12px 22px #29102740);max-height:calc(100% - 140px)}
article div{max-height:calc(100dvh - 155px - 6vw);overflow:auto}
article.r{left:6%;right:auto}
article[data-side]:before{content:'';position:absolute;top:54%;left:-36px;width:40px;height:32px;background:inherit;clip-path:polygon(100% 0,0 84%,100% 100%)}
article[data-side=r]:before{left:auto;right:-36px;transform:scaleX(-1)}
article:not([data-side]){background:#321e34ee;color:#fff1db;border-radius:16px;border:1px solid #ecb98c77}
article.top{top:max(74px,11%);left:50%;right:auto;transform:translateX(-50%);width:min(66%,920px);text-align:center;padding:clamp(16px,2vw,30px)}
b{color:#993c3e;font:700 clamp(17px,1.6vw,28px) system-ui}
article:not([data-side]) b{color:#ffca94}
article.intro b{font:normal clamp(28px,3.4vw,62px) Georgia}
p{margin:10px 0 0;font:clamp(19px,min(2.15vw,3.6vh),36px)/1.32 Georgia,serif;text-wrap:pretty}
small{display:block;margin-top:10px;color:#f2ccb4}aside{position:absolute;left:50%;transform:translateX(-50%);width:28%;text-align:center;font-size:13px;font-variant-numeric:tabular-nums}i{display:block;margin:7px auto 0;background:#ffffff44;max-width:280px;height:3px}em{display:block;height:100%;background:#ffba89;transition:width .28s}
@media(max-aspect-ratio:112/100){
article,article.r,article.top{inset: max(76px,11%) auto auto 5%;width:90%;transform:none;padding:clamp(18px,4.5vw,36px);border-radius:22px}
article[data-side]:before,article[data-side=r]:before{top:calc(100% - 1px);left:35%;width:34px;height:26px;clip-path:polygon(0 0,100% 0,20% 100%)}
article[data-side=r]:before{left:58%}
p{font-size:clamp(18px,4.9vw,27px)}button{padding:0 12px}aside{width:19%;left:43%}header{letter-spacing:1px}
}
@media(max-height:560px){article,article.top{padding:14px;border-radius:16px}article.top{top:55px;width:77%}p{font-size:16px;margin-top:4px}small{font-size:11px;margin-top:4px}article.intro b{font-size:22px}header{top:5px}footer{bottom:6px}button{height:42px}article div{max-height:calc(100dvh - 165px)}}
[hidden]{display:none!important}section{position:absolute;inset:0;overflow:auto;background:radial-gradient(circle at 88% 12%,#a15854,transparent 44%),linear-gradient(140deg,#60314b,#211931);display:flex;padding:24px 5%}nav{width:min(900px,100%);margin:auto}nav>button{float:right}nav strong{font-size:13px;letter-spacing:1.6px;text-transform:uppercase;color:#ffcf9c}h1{font:normal clamp(34px,6vw,70px) Georgia;margin:16px 0 28px}ol{display:grid;gap:14px;padding:0;list-style:none}li button{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:4px 20px;text-align:left;width:100%;height:auto;padding:22px;background:#fff1db;color:#392338;border-radius:18px;transition:transform .22s}li button:hover{transform:translateY(-2px)}li u{grid-row:1/3;font:italic 28px Georgia;text-decoration:none;color:#aa544d}li sup{font-size:14px;color:#853f45}li h2{grid-column:2;font:normal clamp(20px,3.2vw,32px) Georgia;margin:0}li mark{background:none;color:#863a41;grid-row:1/3;grid-column:3;font-size:25px}header label{max-width:84%}header button{flex:none}@media(max-width:540px){li button{padding:18px 12px;gap:5px 12px}li sup{font-size:12px}nav strong{display:block;max-width:75%}header label{letter-spacing:.5px}}@media(prefers-reduced-motion:no-preference){.float{animation:bob 4s ease-in-out infinite alternate}.rain{animation:drop 1s linear infinite}.bounce{animation:bounce .9s ease-in infinite alternate}.pop{animation:pop .55s ease-out}}@keyframes bob{to{transform:translateY(-7px)}}@keyframes drop{to{transform:translate(-22px,78px)}}@keyframes bounce{from{transform:translateY(-65px)}}@keyframes pop{from{transform:scale(.9)}}@media(prefers-reduced-motion:no-preference){.buzz{animation:buzz .25s 3}.reveal{animation:appear .45s both}.step1{animation-delay:.15s}.step2{animation-delay:.3s}.step3{animation-delay:.45s}.pass{animation:pass 1.85s ease-in-out both}.swapL{animation:cross 1.15s ease-in-out both}.swapR{animation:crossR 1.15s ease-in-out both}}@keyframes buzz{50%{transform:translateX(5px)}}@keyframes appear{from{opacity:0;transform:translateY(20px)}}@keyframes pass{from{transform:translateX(-1400px)}to{transform:translateX(1700px)}}@keyframes cross{50%{transform:translate(168px,-34px)}to{transform:translateX(337px)}}@keyframes crossR{50%{transform:translate(-168px,22px)}to{transform:translateX(-337px)}}li u{position:relative;width:clamp(78px,15vw,174px);aspect-ratio:1.65;overflow:hidden;border-radius:10px;background:#48243a}li u svg *{animation:none!important}li u .pass{display:none}li button{padding:12px 20px 12px 12px}li sup{align-self:end}li h2{align-self:start}@media(max-width:540px){li button{gap:6px 10px;padding:12px}li u{width:77px;aspect-ratio:1}li h2{font-size:19px}li mark{font-size:17px}li sup{font-size:11px}}@media(max-width:365px){li mark{display:none}li button{grid-template-columns:auto 1fr}}@media(prefers-reduced-motion:reduce){.pass{display:none}}figure .speaker0 [data-person]:not([data-person="0"]),figure .speaker1 [data-person]:not([data-person="1"]){display:none}</style><dialog aria-label="Conceitos em cena"><main><header><label></label><button aria-label="Fechar história">×</button></header><figure></figure><article aria-live="polite" aria-atomic="true"><div><b></b><p></p><small></small></div></article><footer><button aria-label="Cena anterior">←</button><aside><span></span><i><em></em></i></aside><button class="next"></button></footer></main><section><nav><button aria-label="Fechar">×</button><strong></strong><h1>Conceitos em cena</h1><ol></ol></nav></section></dialog>`;
document.body.append(host);
const q=s=>root.querySelector(s),d=q('dialog'),fig=q('figure'),[close,prev,next]=root.querySelectorAll('button');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches||['off','minimal'].includes(document.documentElement.dataset.psMotion);
let index=-1,closing=false;
const list=q('section'),main=q('main');
q('strong').textContent=subjects[key];
q('nav button').onclick=finish;
close.setAttribute('aria-label','Voltar às histórias');
close.textContent='←';
items.forEach((item,j)=>{
const li=document.createElement('li');
li.innerHTML='<button><u>0'+(j+1)+'</u><sup>'+item.topic+'</sup><h2>'+item.title+'</h2><mark>→</mark></button>';
book=item;pages=item.pages;
const thumb=li.querySelector('u');
thumb.innerHTML=stage(0);
const miniature=thumb.firstElementChild;
const [mx,my,mw,mh]=miniature.dataset.box.split(' ').map(Number);
miniature.setAttribute('viewBox',[mx-mw/2,my-mw*.31,mw,mw*.62].join(' '));
miniature.setAttribute('preserveAspectRatio','xMidYMid slice');
li.firstChild.onclick=()=>{
book=item;pages=item.pages;q('label').textContent=subjects[key]+' · '+item.topic;
list.hidden=true;main.hidden=false;show(0);next.focus({preventScroll:true});move(main,0,0,290);
};
q('ol').append(li);
});
function menu(){
index=-1;fig.replaceChildren();main.hidden=true;list.hidden=false;
q('nav button').focus({preventScroll:true});move(list,0,0,240);
}
function move(el,x=0,y=0,ms=340){
if(el===q('article'))el.getAnimations().forEach(a=>a.cancel());if(!reduced&&el===q('article')){el.animate([{opacity:0},{opacity:1}],ms);return}if(!reduced)el.animate([{opacity:0,transform:'translate('+x+'px,'+y+'px)'},{opacity:1,transform:'none'}],{duration:ms,easing:'cubic-bezier(.2,.7,.25,1)'});
}
function fit(){
const a=q('article'),svg=fig.lastElementChild
if(!svg||index<0)return
const w=d.clientWidth,h=d.clientHeight,top=w/h<=1.12||svg.dataset.mode==='top'
let [x,y,sw,sh]=svg.dataset.box.split(' ').map(Number)
const vertical=w<h&&h-a.getBoundingClientRect().bottom>310
if(svg.querySelector('.cardsV')){
svg.querySelector('.cardsV').style.display=vertical?'inline':'none'
svg.querySelector('.cardsH').style.display=vertical?'none':'inline'
if(vertical){x=450;y=300;sw=465;sh=356}
}
const available=top?Math.max(100,h-a.getBoundingClientRect().bottom-56):h*.91
const scale=Math.min(w*(top?(w<h?(sw>=600?1.04:1.1):1.02):.495)/sw,available/sh)
const midX=w*(top?.5:svg.dataset.mode==='r'?.74:.26)
const midY=top?h-available*.5-48:h*.53
svg.setAttribute('viewBox',[x-midX/scale,y-midY/scale,w/scale,h/scale].join(' '))
}
const observer=new ResizeObserver(fit);observer.observe(d);
function show(n){
if(closing||n<0||n>=pages.length)return;
const [place,s,t]=pages[n],change=place!==pages[index]?.[0],old=fig.lastElementChild;
if(old){old.getAnimations({subtree:true}).forEach(a=>{if(a.effect.getComputedTiming().endTime!==Infinity)a.finish()});fig.replaceChildren(old)}
fig.insertAdjacentHTML('beforeend',stage(n));
const svg=fig.lastElementChild;
move(svg,0,0,change?420:270);if(!reduced){
const actors=svg.querySelector('.cast');
const opening=[[0,38],[0,26],[-42,0],[-55,0],[-80,0],[0,40],[-35,0],[0,-25],[38,0],[0,22],[0,30],[0,25],[-27,0],[35,0],[0,24],[-18,0],[-60,0],[65,0]];
if(change||!n)move(actors,...opening[book.id],640);
else if(speech(n))move(actors,right(n)?15:-15,0,330);
}
if(old){if(reduced)old.remove();else setTimeout(()=>old.remove(),600)}
index=n;
const a=q('article');a.removeAttribute('data-side');a.className=(svg.dataset.mode==='top'?'top ':svg.dataset.mode==='r'?'r ':'')+(n===0?'intro':'');
if(svg.dataset.mode!=='top'&&book.id){if(pages[n][3]==='<')a.dataset.side='l';if(pages[n][3]==='>')a.dataset.side='r'}else if(s.startsWith('Lia'))a.dataset.side='l';if(!book.id&&['Helena','Mãe'].includes(s))a.dataset.side='r';
if(a.hasAttribute('data-side'))a.dataset.side=svg.dataset.mode;
q('b').textContent=s;q('p').textContent=t;q('small').textContent=n===0?'História fictícia':!book.id&&n===pages.length-1?'Para ler mais · Freud, A dinâmica da transferência (1912).':'';
fit();if(!reduced&&(svg.dataset.mode==='top'||change))svg.animate([{scale:'1.055'},{scale:'1'}],{duration:950,easing:'cubic-bezier(.2,.65,.32,1)'});q('div').scrollTop=0;move(a,0,0,260);move(q('div'),0,6,245);
prev.disabled=!n;next.textContent=n===pages.length-1?'Concluir ✓':n?'Avançar →':'Começar →';
q('span').textContent=(n+1)+' / '+pages.length;q('em').style.width=(n+1)/pages.length*100+'%';
}
function finish(){
if(closing)return;closing=true;
const done=()=>{observer.disconnect();d.close();host.remove();trigger.focus({preventScroll:true})};
if(reduced)done();else d.animate([{opacity:1},{opacity:0}],200).finished.then(done,done);
}
close.onclick=menu;prev.onclick=()=>show(index-1);next.onclick=()=>index===pages.length-1?menu():show(index+1);
d.oncancel=e=>{e.preventDefault();index<0?finish():menu()};
d.onkeydown=e=>{e.stopPropagation();if(index<0)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();if(!e.repeat)show(index+(e.key==='ArrowRight'?1:-1))}};
let start;d.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});d.addEventListener('touchend',e=>{if(!start||index<0)return;const end=e.changedTouches[0],dx=end.clientX-start.clientX;if(Math.abs(dx)>55&&Math.abs(dx)>2*Math.abs(end.clientY-start.clientY))show(index+(dx<0?1:-1));start=null},{passive:true});
d.showModal();menu();move(d,0,0,350);
});
})();