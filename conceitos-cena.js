(()=>{
const pilot=[[0,"O que eu fiz de errado?","Durante uma semana, Lia ensaiou como dar a notícia. Agora, sentada diante de Helena, ela não tira os olhos da bolsa."],[0,"Lia","Passei na seleção da companhia de dança. Os ensaios começam em março. Eu… acho que vou trancar a faculdade."],[0,"No consultório","Helena apoia a caneta no caderno. Por alguns segundos, nenhuma das duas fala."],[0,"Lia","É… falta só um ano pra eu me formar. Quer saber? Vou avisar agora que não fico com a vaga."],[0,"Helena","Quando tu chegou, estava animada pra me contar que tinha passado. O que aconteceu aqui entre a gente que te fez querer desistir?"],[0,"Lia","Quando tu largou a caneta, eu pensei “pronto, decepcionei ela”. Se eu desistisse logo, talvez tu parasse de me olhar daquele jeito."],[0,"Helena","Como tu sentiu que eu tava te olhando?"],[0,"Lia","Como se eu tivesse feito uma coisa horrível e precisasse dar um jeito de consertar. Que estranho… acabei de lembrar do barulho de uma colher."],[1,"Doze anos antes","Na cozinha de casa, Lia mostra à mãe a ficha de inscrição para a primeira apresentação de dança. O ensaio é na véspera da prova de matemática."],[1,"Lia, aos 11 anos","Só precisa assinar aqui, mãe. A professora disse que eu posso abrir o espetáculo."],[1,"À mesa","A mãe pousa a colher. Olha para a ficha, depois para Lia. A menina já conhece aquele silêncio."],[1,"Lia, aos 11 anos","Deixa. Eu nem queria tanto assim. Vou estudar com a Júlia."],[1,"Mãe","Eu sabia que podia contar contigo, filha."],[0,"De volta à sessão","Lia olha para o celular. Já tinha escrito “Agradeço a oportunidade, mas…”. Apaga a última palavra."],[0,"Lia","Quando eu desistia, a mãe voltava a falar comigo. Foi isso que eu tentei fazer agora, né? Queria ter certeza de que tu ainda gostava de mim."],[0,"Helena","Eu fiquei quieta por um momento. O que tu sentiu por mim naquela hora?"],[0,"Lia","Fiquei com raiva de ti. E com medo de dizer isso também."],[2,"Na semana seguinte","Helena faz uma pausa. Lia aperta a alça da bolsa. Dessa vez, em vez de se explicar, ela espera."],[2,"Lia","Tá acontecendo de novo. Quando tu fica quieta, eu começo a procurar o que eu fiz de errado. Podemos falar disso?"],[2,"Em que momento apareceu a transferência?","Quando Lia começou a reviver aquela relação? Na hora em que se lembrou da mãe ou antes, quando já estava pronta para recusar a vaga?"],[2,"Transferência","Antes mesmo de lembrar da cozinha, Lia já sentia que precisava desistir da dança para preservar o carinho de Helena. Uma expectativa de outra relação reapareceu no vínculo com a analista."],[1,"O que se repetiu?","Na cozinha, abrir mão da dança trouxe de volta a proximidade da mãe. Anos depois, diante da analista, Lia tenta garantir essa proximidade do mesmo jeito. A lembrança ajuda a perceber a repetição."],[2,"O silêncio foi real","Helena de fato fez uma pausa. O sentido que isso ganhou para Lia é que merece investigação. Um silêncio isolado não prova transferência. A hipótese ganha força com as associações da própria Lia."],[2,"Uma mudança pequena","Ainda não sabemos se Lia aceitou a vaga. O que mudou foi que ela conseguiu falar do medo de perder o afeto de Helena enquanto o sentia, ali, com ela."]];
const navy='#18233d',hair='#101b36',cream='#ffefd6',skin='#db8968';
function person(other,kid,pose){
const variant=book.id?(book.id+(other?3:0))%6:0;const hair=['#101b36','#622e39','#291f32','#4b2831','#18213f','#392438'][variant];const face=book.id?['#df9065','#a3533b','#884638','#eab184','#bd644e','#cd7751'][variant]:other?'#af5a49':skin,coat=book.id?['#a54146','#334663','#227169','#793653','#a05031','#385577'][variant]:other?(kid?'#824054':'#253654'):'#b54a42';
return `<g transform="translate(${other?790:210} 459) scale(${other?-1:kid?.76:1} ${!other&&kid?.76:1})">
<path fill="#532e46" d="M-130 0l-25-194q-5-43 45-43h65q31 0 40 45L80 0"/>
<path fill="${navy}" d="M-79-74Q60-88 138-58Q174-54 181 0H-80Z"/>
<g>
<path fill="${hair}" d="M-69-191Q-112-247-71-299C-60-359 48-361 63-287L23-174Z"/>
${book.id&&variant%3===1?'<circle cx="-52" cy="-322" r="41" fill="'+hair+'"/><circle cx="-72" cy="-283" r="34" fill="'+hair+'"/>':other?'<circle cx="-75" cy="-304" r="42" fill="'+hair+'"/>':'<path fill="'+hair+'" d="M-73-295C-144-229-62-217-129-155Q-157-119-98-95L-21-151Z"/>'}
<path fill="${coat}" d="M-88-18L-106-156Q-107-208-36-218L12-224Q65-210 81-168L105-67Z"/>
<path fill="${cream}" d="M-41-218L44-211L42-119Z"/>
<path fill="${face}" d="M-30-265L-33-214L31-179L20-265Z"/>
<path fill="#77384a" opacity=".42" d="M-29-262L22-233V-205Z"/>
<path fill="${face}" d="M-52-286Q-45-326 20-324Q59-320 58-276L67-257L57-254Q53-214 23-221Q-27-228-42-260Q-63-256-60-277Z"/>
<path fill="${hair}" d="M-61-267Q-87-330-16-343Q51-351 62-304Q31-303 12-320Q4-286-40-272L-44-254Z"/>
<circle cx="-48" cy="-258" r="5" fill="#efb968"/>
<path fill="${book.id?coat:other?'#37496b':'#d8634e'}" d="M-35-214L-6-179L-25-167L46-112Z"/>
</g>
<g>
<path fill="${face}" d="${[
'M42-94L85-89Q108-92 131-75Q141-67 129-66L98-70Q88-65 69-71L42-72Z',
'M-16-174L-11-204Q-7-220 5-210L22-185Q28-175 8-160Z',
'M57-138L86-147L103-166Q115-173 108-157L102-149L145-164Q157-165 149-155Q114-124 96-123L68-111Z'
][pose]}"/>
<path fill="${book.id?['#cd5953','#506282','#39887b','#984565','#c46740','#547198'][variant]:other?'#344669':'#e17458'}" d="${[
'M-104-167C-98-206-51-202-46-167L-34-110L58-99L54-66L-60-57Q-90-56-95-88Z',
'M-104-167C-98-206-51-202-46-167L-42-140L-16-187L15-167L-26-85Q-40-60-69-71Q-91-77-96-109Z',
'M-104-167C-98-206-51-202-46-167L-29-110L62-143L76-110L-31-56Q-69-40-84-80Z'
][pose]}"/>
<path fill="none" stroke="${coat}" opacity=".55" stroke-width="4" d="${['M-34-110l-17 10M45-100l-5 34','M-42-140l-11 19M-25-175l33 21','M-29-110l-14 14M50-138l14 34'][pose]}"/>
</g></g>`;
}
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
const wide=n=>book.id?['!','?'].includes(pages[n][3])||n===pages.length-1:[0,8,19,23].includes(n),
right=n=>book.id?pages[n][3]==='>'||(pages[n][3]==='='&&n%2===1):['Helena','Mãe'].includes(pages[n][1])||[17,21].includes(n),
detail=n=>book.id?pages[n][3]==='@':[2,10,13].includes(n);
const palette=['#815068','#ad6451','#596d7a','#36686a','#86536c','#885e49','#52597a','#47636c'];
function backdrop(n){
const {room,label}=book;
const board='<rect x="284" y="40" width="432" height="211" rx="8" fill="#f5c693"/><rect x="296" y="52" width="408" height="187" fill="#29464b"/>';
const word='<text x="500" y="118" fill="#fff1d3" text-anchor="middle" font-family="system-ui" font-size="24" letter-spacing="4">'+label+'</text>';
if(room==='bairro'||(book.id===1&&pages[n][0]===2))return '<rect x="-2500" y="-2200" width="6000" height="2600" fill="#eca473"/><circle cx="540" cy="109" r="78" fill="#ffdc90"/><path fill="#8e5362" d="M-2000 355L100 200L300 221L402 156L550 217L765 110L1050 285L2500 390V420H-2000Z"/><path fill="#364e5a" d="M-1500 350Q500 254 1900 350V460H-1500Z"/>'+Array.from({length:9},(_,i)=>'<g transform="translate('+i*130+' '+(203+i%3*18)+')"><path fill="#ffd598" d="M0 124V38L52 0L104 38V124Z"/><path fill="#764055" d="M-7 42L52 -8L111 42ZM18 66H42V90H18ZM62 66H86V124H62Z"/></g>').join('');
if(room==='estudio')return board+word+Array.from({length:35},(_,i)=>'<rect x="'+(331+i*10)+'" y="'+(178-32*Math.abs(Math.cos(i*2)))+'" width="5" height="'+(64*Math.abs(Math.cos(i*2)))+'" fill="#ef9866"/>').join('');
if(['oficina','aula'].includes(room))return board+word+'<path stroke="#e7c797" stroke-width="6" d="M353 150h138m-138 23h96m-96 23h112M544 194l34-34 28 15 49-39" fill="none"/>';
if(room==='roda')return '<circle cx="500" cy="179" r="158" fill="#db9269"/><circle cx="500" cy="179" r="121" fill="#f6c487"/><path fill="#924959" d="M390 320v-69q0-70 70-70h80q70 0 70 70v69Z"/>';
return '';
}
function insert(){
const id=book.id;
const object={
1:'<g transform="rotate(30)"><circle cx="-45" cy="-24" r="34" fill="none" stroke="#f8cf83" stroke-width="8"/><path stroke="#25364b" stroke-width="16" d="M-23 0L76 42M60 32l-10 24M41 27l-10 18"/><circle cx="-25" cy="0" r="18" stroke="#25364b" fill="none" stroke-width="9"/></g>',
2:'<rect x="-140" y="-16" width="280" height="48" rx="5" fill="#e6aa5e"/><path stroke="#5c3946" stroke-width="2" d="'+Array.from({length:26},(_,i)=>'M'+(i*10-125)+'-16v'+(i%5?10:19)).join('')+'"/>',
8:'<path fill="#52354c" d="M-90-18h180v110H-90z"/><path d="M-55-12Q-55-84 0-64Q55-84 55-12" stroke="#25314c" stroke-width="11" fill="none"/><rect x="-84" y="-55" width="168" height="144" rx="36" fill="#2f605e"/><rect x="-65" y="5" width="130" height="66" rx="15" fill="#42877e"/><path stroke="#fbd9a4" stroke-width="5" d="M-55 22H55M39 22v16"/>',
9:'<path fill="#243449" d="M-119-68h86l16 18h136v132h-238Z"/><path fill="#ffe2b3" d="M-107-42h215V60h-215Z"/><path fill="#34576a" d="M-127-25h254l-8 107h-238Z"/><rect x="-96" y="-9" width="82" height="26" fill="#ffdebb"/>'
}[id];
const phone=[7,11].includes(id),audio=[5,14].includes(id);
return `<g transform="translate(500 315)"><rect x="-3000" y="-2500" width="7000" height="6000" fill="#553148"/><g transform="rotate(-9)"><rect x="-3000" y="-135" width="7000" height="260" fill="#b66951"/><rect x="-126" y="-76" width="248" height="160" rx="7" fill="#743945"/><rect x="-120" y="-82" width="248" height="160" rx="7" fill="#ffdfae"/>
<text x="0" y="-46" font-family="system-ui" font-size="15" font-weight="700" fill="#633143" text-anchor="middle" letter-spacing="2">${book.label}</text>
<path stroke="#ba7753" stroke-width="4" d="M-94-22H80M-94-3H27M-94 16H95M-94 35H60M-94 54H22"/>
${object|| (audio?'<g fill="#233048"><rect x="-104" y="-30" width="204" height="96" rx="8"/><path stroke="#e77457" stroke-width="5" d="M-89 16h171M-63 3v25m12-38v55m12-49v44m12-38v31m12-20v9m12-23v35M9-14v63M21 2v29M33 6v21M45-4v43M57 11v12"/></g>':phone?'<rect x="2" y="-94" width="98" height="192" rx="13" fill="#14233b"/><rect x="8" y="-81" width="86" height="163" rx="6" fill="#ffefe0"/><path stroke="#4b8177" stroke-width="21" d="M16-50h48M37-19h49M15 14h57M40 50h48"/>':'<path stroke="#223252" stroke-width="10" stroke-linecap="round" d="M68 73l69-108"/><path stroke="#ffb660" stroke-width="4" d="M108 18l13-19"/>')}
</g></g>`;
}
function frame(n,w,h,box){
const top=w/h<=1.12||wide(n),child=pages[n][0]===1&&!right(n);
const center=detail(n)||wide(n)?500:right(n)?790:210;
const size=detail(n)?302:wide(n)?(w<h?636:960):child?298:368;
const available=top?Math.max(115,h-box-88):h*.91;
const scale=Math.min(w*(top?.96:.47)/size,available/(detail(n)?210:wide(n)?358:child?272:360));
const x=top?.5:right(n)?.74:.26;
const y=top?h-available*.49-Math.max(0,available-358*scale)*.21:h*.57;
const focus=detail(n)?315:wide(n)?284:child?330:279;
return [center-w*x/scale,focus-y/scale,w/scale,h/scale].join(' ');
}
function detailArt(n){
if(!detail(n))return '';if(book.id)return insert();
return `<g transform="translate(500 315)">
<rect x="-2000" y="-2000" width="4000" height="4000" fill="${n===10?'#a65245':'#663448'}"/>
<g transform="rotate(-13)">
<path fill="#c77e5d" d="M-2000-124H2000V124H-2000Z"/>
<path stroke="#ecad79" stroke-width="2" opacity=".55" d="M-2000-113H2000M-2000 103H2000M-2000 110H2000"/>
<rect x="-112" y="-69" width="172" height="149" rx="4" fill="#733c42" opacity=".45"/>
<rect x="-106" y="-77" width="172" height="149" rx="4" fill="#ffebcb"/>
<path stroke="#d39976" stroke-width="3" d="M-87-52H25M-87-40H-22M-87-12H46M-87 0H46M-87 12H34M-87 24H11"/>
${n===2?'<g transform="rotate(37)"><rect x="-40" y="5" width="135" height="12" rx="6" opacity=".25"/><rect x="-40" y="0" width="135" height="11" rx="5" fill="#14223d"/><path fill="#f8c476" d="M-40 0l-18 6 18 5ZM52 0h4v11h-4zM67 2h23v3H67Z"/></g><circle cx="125" cy="-78" r="37" fill="#ffdfab"/><circle cx="125" cy="-78" r="29" fill="#653747"/>':n===10?'<circle cx="105" cy="15" r="77" fill="#ffeac8"/><circle cx="105" cy="15" r="64" fill="none" stroke="#dc8961" stroke-width="4"/><g transform="rotate(27)"><ellipse cx="39" cy="-5" rx="24" ry="16" fill="#35425a"/><path stroke="#35425a" stroke-width="9" stroke-linecap="round" d="M58-5h88"/></g>':'<g transform="rotate(20)"><rect x="-49" y="-95" width="98" height="190" rx="12" fill="#142238"/><rect x="-44" y="-85" width="88" height="167" rx="6" fill="#fff3dc"/><path fill="#deddd0" d="M-38 15h76v41h-76Z"/><text x="-33" y="31" font-size="8" fill="#362839">Agradeço a</text><text x="-33" y="43" font-size="8" fill="#362839">oportunidade…</text></g>'}
</g></g>`;
}
function stage(n){
const [place,speaker]=pages[n],past=place===1||book.room==='casa'&&!(book.id===1&&place===2);
return `<svg viewBox="0 0 1000 460" width="100%" height="100%" aria-hidden="true">
<rect x="-4000" y="-4000" width="9000" height="9000" fill="${book.id?palette[(book.id+place)%palette.length]:past?'#c37b60':place?'#667777':'#815068'}"/>
<path fill="#432641" opacity=".24" d="M0 0h135v460H0zM865 0h135v460H865z"/>
<g style="display:${past?'none':'inline'}"><path fill="#ffdab0" d="M334 319V160a166 144 0 0 1 332 0v159Z"/>
<clipPath id="arch${n}"><path d="M345 310V160a155 133 0 0 1 310 0v150Z"/></clipPath>
<g clip-path="url(#arch${n})"><rect width="700" height="320" fill="${past?'#f1aa74':place?'#a2c5bd':'#cf8080'}"/><circle cx="${past?430:561}" cy="124" r="56" fill="#ffe2a6"/>
<path fill="#965365" d="M330 189L412 134L489 209L585 177L690 138V325H330Z"/>
<path fill="#503750" d="M325 212L421 246L543 193L682 251V330H325Z"/>
<path stroke="#ffdab0" stroke-width="10" d="M500 0V320M330 164H670"/></g></g>
${past?'<path fill="#e4ac78" d="M298 0H702V323H298Z"/><path fill="#9a4c43" d="M300 0H700V154H300Z"/><path fill="none" stroke="#edac79" stroke-width="4" d="M315 9H491V140H315ZM509 9H685V140H509Z"/><path fill="#513046" d="M355 237H643V254H355Z"/><path fill="#ffdfb2" d="M375 184h56v53h-56zM445 200h42v37h-42zM554 170h60v67h-60z"/><path stroke="#52364a" stroke-width="8" d="M375 184h56m14 16h42m67-30h60M500 0v54"/><path fill="#343048" d="M439 103Q500-12 561 103Z"/><path fill="#fff4c9" d="M475 103q25 43 50 0Z"/>':''}
<path fill="#40243c" opacity=".55" d="M-4000 390h9000v4000H-4000z"/>
${[26,854].map(x=>`<g transform="translate(${x} 0)"><path stroke="#dda17b" stroke-width="6" d="M0 96h120M0 26h120"/>${[5,27,52,71,95].map((a,j)=>`<rect x="${a}" y="${36+j%3*7}" width="17" height="${57-j%3*7}" fill="${[navy,'#c86b51',cream][j%3]}"/>`).join('')}</g>`).join('')}
${book.id?backdrop(n):''}<g class="left" visibility="${!wide(n)&&right(n)?'hidden':'visible'}"><g class="actor">${person(false,!book.id&&past,book.id?(pages[n][3]==='<'?(n%3===0?1:2):0):[3,5,7,11,16,17].includes(n)?1:speaker.startsWith('Lia')?2:0)}</g></g>
<g class="right" visibility="${!wide(n)&&!right(n)?'hidden':'visible'}"><g class="actor">${person(true,!book.id&&past,book.id?(pages[n][3]==='>'?(n%3===0?1:2):0):['Mãe','Helena'].includes(speaker)?2:0)}</g></g>
${past?'<path fill="#743446" d="M221 398H779V460H221Z"/><path fill="#eba875" d="M213 384H787V406H213Z"/><path fill="#fff1d6" d="M325 349L477 360L514 388L352 381Z"/><path stroke="#482d46" stroke-width="4" d="M368 362l77 6m-70 1l77 6"/><ellipse cx="610" cy="365" rx="53" ry="16" fill="#ffdeb7"/><path stroke="#412f43" stroke-width="6" d="M604 366l74 -12"/>':
'<path fill="#47283d" d="M406 383H594V398H516V460H484V398H406Z"/><rect fill="#e3986e" x="398" y="375" width="204" height="13" rx="6"/><path fill="#f7d298" d="M429 331h44v44H429Z"/><path stroke="#f7d298" fill="none" stroke-width="7" d="M472 340q30 0 0 22"/><path fill="#f4dab5" d="M500 359h87v15h-87Z"/><path stroke="#202740" stroke-width="6" visibility="'+(n<2?'hidden':'visible')+'" d="M513 363l64-7"/>'}
${!book.id&&!past&&(wide(n)||!right(n))?'<g class="bag"><path fill="#673947" d="M112 398h130l12 62H104Z"/><path stroke="#673947" stroke-width="10" fill="none" d="M145 405q27-96 63 0"/></g>':''}

<path fill="#382137" d="M-4000 459H5000V4000H-4000Z"/>${detailArt(n)}</svg>`;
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
[hidden]{display:none!important}section{position:absolute;inset:0;overflow:auto;background:radial-gradient(circle at 88% 12%,#a15854,transparent 44%),linear-gradient(140deg,#60314b,#211931);display:flex;padding:24px 5%}nav{width:min(900px,100%);margin:auto}nav>button{float:right}nav strong{font-size:13px;letter-spacing:1.6px;text-transform:uppercase;color:#ffcf9c}h1{font:normal clamp(34px,6vw,70px) Georgia;margin:16px 0 28px}ol{display:grid;gap:14px;padding:0;list-style:none}li button{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:4px 20px;text-align:left;width:100%;height:auto;padding:22px;background:#fff1db;color:#392338;border-radius:18px;transition:transform .22s}li button:hover{transform:translateY(-2px)}li u{grid-row:1/3;font:italic 28px Georgia;text-decoration:none;color:#aa544d}li sup{font-size:14px;color:#853f45}li h2{grid-column:2;font:normal clamp(20px,3.2vw,32px) Georgia;margin:0}li mark{background:none;color:#863a41;grid-row:1/3;grid-column:3;font-size:25px}header label{max-width:84%}header button{flex:none}@media(max-width:540px){li button{padding:18px 12px;gap:5px 12px}li sup{font-size:12px}nav strong{display:block;max-width:75%}header label{letter-spacing:.5px}}</style><dialog aria-label="Conceitos em cena"><main><header><label></label><button aria-label="Fechar história">×</button></header><figure></figure><article aria-live="polite" aria-atomic="true"><div><b></b><p></p><small></small></div></article><footer><button aria-label="Cena anterior">←</button><aside><span></span><i><em></em></i></aside><button class="next"></button></footer></main><section><nav><button aria-label="Fechar">×</button><strong></strong><h1>Conceitos em cena</h1><ol></ol></nav></section></dialog>`;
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
const a=q('article'),svg=fig.lastElementChild;
if(!svg||index<0)return;
const shift=wide(index)&&d.clientWidth<d.clientHeight?99:0;
svg.querySelectorAll('.actor,.bag').forEach(el=>el.setAttribute('transform','translate('+(el.closest('.right')?-shift:shift)+' 0)'));
svg.setAttribute('viewBox',frame(index,d.clientWidth,d.clientHeight,a.getBoundingClientRect().bottom));
}
const observer=new ResizeObserver(fit);observer.observe(d);
function show(n){
if(closing||n<0||n>=pages.length)return;
const [place,s,t]=pages[n],change=place!==pages[index]?.[0],old=fig.lastElementChild;
if(old){old.getAnimations({subtree:true}).forEach(a=>a.finish());fig.replaceChildren(old)}
fig.insertAdjacentHTML('beforeend',stage(n));
const svg=fig.lastElementChild;
if(change){move(svg,0,0,480);move(svg.querySelector('.left'),-80,0,530);move(svg.querySelector('.right'),80,0,580)}
else move(svg,0,0,230);
if(old){if(reduced)old.remove();else setTimeout(()=>old.remove(),600)}
index=n;
const a=q('article');a.removeAttribute('data-side');a.className=(wide(n)?'top ':right(n)?'r ':'')+(n===0?'intro':'');
if(book.id){if(pages[n][3]==='<')a.dataset.side='l';if(pages[n][3]==='>')a.dataset.side='r'}else if(s.startsWith('Lia'))a.dataset.side='l';if(!book.id&&['Helena','Mãe'].includes(s))a.dataset.side='r';
q('b').textContent=s;q('p').textContent=t;q('small').textContent=n===0?'História fictícia':!book.id&&n===pages.length-1?'Para ler mais · Freud, A dinâmica da transferência (1912).':'';
fit();if(!reduced&&(detail(n)||change))svg.animate([{scale:'1.055'},{scale:'1'}],{duration:950,easing:'cubic-bezier(.2,.65,.32,1)'});q('div').scrollTop=0;move(a,0,0,260);move(q('div'),0,6,245);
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