(()=>{
const pilot=[
 [
  0,
  "O que eu fiz de errado?",
  "Lia, de 23 anos, conseguiu uma vaga como bailarina. Para aceitar, teria que trancar a faculdade por um ano. Hoje ela vai contar a novidade a Helena, sua analista.",
  "!"
 ],
 [
  0,
  "Lia",
  "Passei na seleção! Quero muito dançar nessa companhia. Tô pensando em trancar a faculdade em março, quando começam os ensaios.",
  "<"
 ],
 [
  0,
  "No consultório",
  "Helena para de escrever, põe a caneta sobre o caderno e fica em silêncio. Lia pega o celular.",
  "@"
 ],
 [
  0,
  "Lia",
  "Pensando bem, falta tão pouco pra eu me formar… Vou mandar uma mensagem dizendo que desisti da vaga.",
  "<"
 ],
 [
  0,
  "Helena",
  "Há pouco tu parecia tão feliz. O que te fez mudar de ideia agora?",
  ">"
 ],
 [
  0,
  "Lia",
  "Quando tu largou a caneta, achei que tinha te decepcionado. Pensei que, se eu desistisse, ia ficar tudo bem entre a gente.",
  "<"
 ],
 [
  0,
  "Helena",
  "O que te fez pensar que eu estava decepcionada?",
  ">"
 ],
 [
  0,
  "Lia",
  "Tu ficou quieta, só me olhando. Minha mãe fazia isso quando não gostava de alguma coisa. Lembrei de uma vez em que eu tinha onze anos.",
  "<"
 ],
 [
  1,
  "Doze anos antes, na cozinha",
  "Lia precisa da assinatura da mãe para dançar na festa da escola. O ensaio vai ser na véspera da prova de matemática.",
  "!"
 ],
 [
  1,
  "Lia, aos 11 anos",
  "Mãe, a professora me escolheu pra abrir a apresentação! Tu assina aqui?",
  "<"
 ],
 [
  1,
  "A mãe fica em silêncio",
  "A mãe larga a colher e olha para Lia. Antes que ela responda, a menina puxa a ficha de volta.",
  "@"
 ],
 [
  1,
  "Lia, aos 11 anos",
  "Deixa, mãe. Eu não vou dançar. Vou estudar pra prova com a Júlia.",
  "<"
 ],
 [
  1,
  "Mãe",
  "Que bom, filha. Sabia que podia contar contigo.",
  ">"
 ],
 [
  0,
  "De volta ao consultório",
  "Lia mostra a Helena a mensagem que começou a escrever para a companhia. Ainda não enviou.",
  "!"
 ],
 [
  0,
  "Lia",
  "Quando eu desistia de alguma coisa, minha mãe voltava a falar comigo. Hoje eu ia desistir da vaga pra não te deixar chateada.",
  "<"
 ],
 [
  0,
  "Helena",
  "E o que tu sentiu quando eu fiquei em silêncio?",
  ">"
 ],
 [
  0,
  "Lia",
  "Raiva. Eu queria comemorar contigo. Aí fiquei com medo de te contar que tava com raiva também.",
  "<"
 ],
 [
  2,
  "Uma semana depois",
  "Em outra sessão, Helena faz uma pausa. Lia sente de novo que precisa se desculpar. Dessa vez, decide perguntar.",
  "!"
 ],
 [
  2,
  "Lia",
  "Agora mesmo eu pensei que tinha feito alguma coisa errada. Tu ficou chateada comigo?",
  "<"
 ],
 [
  2,
  "Quando a história se repetiu?",
  "Lia já estava pronta para recusar a vaga antes de lembrar da cozinha. O que ela esperava que acontecesse se desistisse?",
  "?"
 ],
 [
  2,
  "Transferência",
  "Na infância, Lia desistia de algo para recuperar a aprovação da mãe. Anos depois, espera que a mesma coisa funcione com Helena. Essa repetição na relação com a analista é um exemplo de transferência.",
  "="
 ],
 [
  1,
  "O que liga as duas cenas?",
  "A mãe largou a colher. Helena largou a caneta. Nos dois momentos, Lia entendeu o silêncio como sinal de desaprovação e se apressou em ceder.",
  "="
 ],
 [
  2,
  "Como chegamos a essa leitura?",
  "Uma pausa pode ter muitos sentidos. A pista veio de Lia, quando ela própria ligou o medo de decepcionar Helena ao que sentia com a mãe.",
  "="
 ],
 [
  2,
  "O que mudou para Lia?",
  "Da segunda vez, Lia conseguiu perguntar o que Helena estava sentindo. Agora elas podem conversar sobre o medo de perder o carinho de alguém.",
  "="
 ]
];
const subjects={meta:'Metapsicologia',tcc:'TCC',grupos:'Psicologia de Grupos',social:'Psicologia Social',avaliacao:'Avaliação Psicológica',familia:'Psicologia da Família'};
const books=[{key:'meta',title:pilot[0][1],topic:'Transferência',pages:pilot,id:0}];
const scripts=`meta|O passeio de sábado|Id, ego e superego|Bia|Irene|casa|CHAVES
Bia prometeu levar Irene, sua avó, ao mercado no sábado de manhã. Enquanto a avó termina a lista, as amigas convidam Bia para um passeio de barco. É a última saída do verão.
<Ah, eu queria tanto ir! Se eu pegar o carro agora, chego a tempo.
>Bia, tu tá procurando a chave? Ainda nem terminei a lista do mercado.
@Uma mensagem das amigas|“A gente te espera até as nove.” Bia pega as chaves, mas para antes de responder.
<Como é que eu posso pensar em sair com as gurias se prometi te levar? Que neta horrível eu sou.
>Que passeio é esse, Bia? Me conta o que aconteceu.
<É a última viagem de barco do verão. Eu queria te pedir pra gente ir ao mercado mais tarde. Fiquei com vergonha de perguntar.
>De tarde eu tenho baile. Mas hoje só falta pão. Posso buscar aqui na esquina. Tu me leva pra fazer a compra grande amanhã?
!Pouco depois, no barco|Bia e Irene combinaram de ir ao mercado no domingo. Mesmo com tudo resolvido, Bia ainda se sente culpada por ter ido passear.
?Por que a culpa continuou?|A avó aceitou mudar o dia. Quem ainda estava cobrando de Bia que ela cumprisse a promessa original?
=Id e superego|Na teoria de Freud, o impulso de buscar prazer no passeio ilustra o id. A cobrança de ser uma neta perfeita e a culpa por querer sair ajudam a entender o superego.
=E o ego?|Bia considera o que deseja, a promessa que fez e o que a avó precisa. Negociar uma saída é um exemplo de como o ego lida com essas pressões ao mesmo tempo.
#
meta|A briga pela régua|Deslocamento|Nina|Cris|oficina|PROJETO
Nina passou um mês desenhando a planta de uma casa. Na reunião com o cliente, a diretora mostrou o projeto sem dizer quem fez o desenho. Nina ficou calada. De volta ao escritório, encontra a colega Cris.
>Como foi a reunião, Nina? O cliente gostou da planta?
<Foi tudo bem, Cris. Cadê a minha régua? Tu pegou de novo?
>Peguei emprestada. Já ia guardar na tua gaveta.
<Custa pedir antes? Todo mundo aqui pega o que é meu e faz de conta que eu não existo!
@Na mesa de trabalho|Cris devolve a régua. Só então Nina percebe que amassou a planta de tanto apertar o papel.
>Desculpa, devia ter pedido. Mas por que tu disse “todo mundo”? Aconteceu mais alguma coisa?
!No fim do expediente|Enquanto espera o elevador, Nina lembra do que queria ter falado na reunião. Volta à mesa de Cris.
<Eu queria ter dito pra diretora que aquele desenho era meu. Fiquei com medo de falar e acabei descontando em ti. Me desculpa.
>Eu não sabia que ela tinha feito isso. E, da próxima vez, vou pedir a régua antes de pegar.
?Por que Nina gritou com Cris?|A régua incomodou Nina. O que ajuda a entender por que ela ficou tão brava com a colega justamente naquele dia?
=Deslocamento|Nina sentiu raiva da diretora, mas teve medo de enfrentá-la. Parte dessa raiva pode ter sido dirigida a Cris, com quem era mais fácil discutir. Essa mudança de alvo é o deslocamento.
=No dia seguinte|Nina escreve para a diretora e pede que seu nome apareça na apresentação do projeto. Desta vez, ela fala com a pessoa que deixou seu trabalho sem crédito.
#
tcc|Tu pode começar por mim?|Reforço negativo e punição|Lu|Dani|aula|SEMINÁRIO
Lu e Dani vão apresentar um seminário juntas. Elas combinaram que Lu faria a abertura. Faltam cinco minutos e, só de pensar em falar primeiro, Lu sente o estômago apertar.
<Dani, tu pode começar por mim? Eu passo os slides enquanto tu fala.
>Posso. Depois tu apresenta os resultados, tá?
@Na frente da turma|Dani assume a abertura. Assim que a colega começa a falar, Lu sente o estômago relaxar.
!Os próximos trabalhos|Até aquele dia, Lu sempre fazia a própria abertura. Duas semanas depois, pede outra troca na porta da sala. Na semana seguinte, faz o pedido ainda no ensaio.
>Lu, agora tu sempre me pede pra começar. O que acontece quando eu digo que sim?
<Na hora eu já fico mais calma. Hoje eu pedi aqui no ensaio pra não passar a manhã nervosa.
>Quer tentar abrir o trabalho junto comigo? Eu começo e tu apresenta o tema.
<Quero. Só fica aqui do meu lado quando eu começar.
?O que se repetiu?|Antes, Lu fazia a abertura. Agora ela pede a troca em cada trabalho. O que ela sente logo depois que Dani aceita?
=Reforço negativo|Lu pede a troca, a tensão diminui e ela passa a pedir mais vezes. A redução do desconforto explica o termo “negativo”. O aumento dos pedidos indica o reforço.
=E a punição?|Imagina que, depois de pedir a troca, Lu recebesse uma bronca e por isso passasse a pedir menos. Nesse exemplo, a bronca funcionaria como punição. Na história, os pedidos aumentaram.
#
tcc|A primeira leitura|Desfusão cognitiva na ACT|Joana|Eva|aula|OFICINA
Joana levou um conto para uma oficina de escrita. Quer ouvir a opinião dos colegas, mas, quando chega sua vez de se inscrever para ler em voz alta, guarda a folha. Sua amiga Eva percebe.
>Joana, tu não ia ler teu conto hoje? Se quiser, eu leio contigo primeiro.
<Já sei o que vão dizer. Vão achar meu conto infantil.
>Alguém aqui já leu o que tu escreveu?
<Ninguém. Eu vim pra saber o que eles acham, mas agora tô com vergonha de ler.
@Um exercício no papel|Joana lembra de um exercício que aprendeu na terapia. Escreve no alto da folha o que está passando pela cabeça e mostra a Eva.
<Olha o que eu escrevi. “Vão achar meu conto infantil.” Parece até que eu já ouvi a turma dizer isso.
<Agora vou ler de outro jeito. “Estou tendo o pensamento de que vão achar meu conto infantil.”
>E o que muda pra ti quando tu fala desse jeito?
<Eu ainda tô com vergonha. Mas ninguém leu o conto ainda. Posso ler um pedaço e ver o que eles acham.
!Na roda de leitura|Joana lê o primeiro parágrafo. A voz treme um pouco. Quando ela termina, um colega pergunta por que a menina da história escondeu o sapato.
=Desfusão cognitiva|No começo, Joana tratou a previsão como se já soubesse a opinião dos colegas. Ao dizer “estou tendo o pensamento de que…”, percebeu que era uma ideia que passava pela cabeça dela.
=Por que ela decidiu ler?|Joana queria aprender com a opinião dos leitores. Mesmo com vergonha e sem saber se iam gostar, ela conseguiu fazer algo que era importante para ela.
#
tcc|Uma nota fora do tom|Esquemas e estilos de enfrentamento|Malu|Rita|estudio|ENSAIO
Malu é vocalista de uma banda. Ao ouvir a gravação do ensaio, percebe que desafinou em duas linhas da música. Rita, a guitarrista, pede que gravem só esse trecho de novo.
<Eu sabia que um dia vocês iam perceber que eu não sirvo pra cantar.
>Malu, eu só pedi pra gente repetir duas linhas. Por que tu acha que eu não quero te ouvir cantar?
<Na escola, quando eu errava no coral, a professora mandava eu só mexer a boca. Agora achei que vocês iam fazer a mesma coisa.
@Naquela noite|Malu escreve no grupo da banda que vai deixar outra pessoa cantar no lugar dela. Antes de enviar, apaga a mensagem.
!No ensaio seguinte|Com vergonha de ouvir a gravação outra vez, Malu falta ao ensaio. Quando termina de tocar, Rita liga para ela.
<Acho melhor a gente conversar amanhã, Rita. Eu não fui hoje porque tava com vergonha de ouvir minha voz de novo.
>Tá bem. Amanhã a gente ouve juntas. É só aquela parte que eu queria repetir.
!No dia seguinte, no estúdio|Malu chega com uma lista de erros dos colegas. Antes que Rita ligue o som, Malu cobra uma explicação para cada erro de guitarra. Rita pergunta por que ela fez a lista.
<Passei a noite procurando erro de vocês. Achei que, se eu apontasse os teus primeiro, tu ia esquecer que eu desafinei.
?O que Malu tentou evitar?|Ela pensou em deixar o vocal, faltou ao ensaio e depois criticou Rita. O que Malu temia que os colegas descobrissem sobre ela?
=Defectividade e vergonha|Para Malu, desafinar em duas linhas virou sinal de que ela não servia para cantar. Esse medo de que os outros descubram algo errado com ela é uma pista do esquema de defectividade e vergonha.
=Três formas de lidar com a vergonha|Ao pensar em ceder o vocal, Malu aceita a ideia de que é incapaz. É a resignação. Faltar é uma forma de evitação. Atacar os colegas para se sentir por cima ilustra a hipercompensação.
#
familia|O domingo da lasanha|Luto e reorganização familiar|Célia|Ana|casa|DOMINGO
Todo domingo, a mãe de Célia e Ana reunia a família para comer lasanha. Ela morreu há quatro meses. Desde então, Célia faz as compras, cozinha e liga para os irmãos sozinha.
>Célia, já tá tudo pronto? Eu tinha dito que vinha te ajudar.
<Se eu esperar por todo mundo, não tem almoço. Domingo passado nem o pai apareceu.
>Ele me contou que fica muito triste quando vê a cadeira da mãe vazia. Não sabia como te dizer isso.
@O caderno da mãe|Ana procura a receita da lasanha. Entre as páginas, encontra os aniversários da família e as datas das consultas do pai. Era a mãe quem lembrava todo mundo.
<Agora sou eu que ligo pra ver se o pai foi ao médico. Sabe do que eu sinto falta, Ana? De a mãe me ligar pra saber como eu tô.
<Desde que ela morreu eu tento fazer tudo que ela fazia. Tô cansada.
!No domingo seguinte|Ana convida a família para almoçar na casa dela. O pai traz pão e um dos irmãos combina de acompanhar as consultas. Pela primeira vez em meses, Célia chega só para almoçar.
<Que alívio chegar e encontrar a mesa pronta. Mês que vem a gente podia fazer a lasanha da mãe juntas. Que tal?
=O que mudou com a perda?|Além da saudade, ficou uma questão prática. Quem ia reunir os irmãos e acompanhar o pai? Sem conversar com ninguém, Célia tinha assumido tudo isso.
=Reorganização familiar|As irmãs mantiveram o almoço, mudaram o local e dividiram as tarefas. A família encontrou uma forma de continuar se reunindo enquanto cada um lidava com a saudade.
#
familia|No meio dos recados|Triangulação após o divórcio|Lara|Paula|casa|SÁBADO
Lara mora com Paula, sua mãe. Desde o divórcio, os pais evitam falar um com o outro. Hoje o pai mandou uma mensagem pedindo que Lara combine uma mudança na visita do fim de semana.
<Mãe, o pai vai trabalhar no sábado. Ele pediu pra eu dormir lá no domingo. Pode?
>Diz pra ele que tu tem trabalho de escola no domingo. E pergunta se ele esqueceu que já cancelou a visita passada.
@No celular de Lara|Para evitar outra briga, Lara escreve ao pai que prefere estudar. Para a mãe, diz que ele ainda não viu a mensagem.
>Teu pai ainda não respondeu?
<Já respondeu. Eu só não sei o que dizer pra vocês dois sem deixar alguém bravo comigo.
>Contigo? A mudança de horário é uma coisa que eu preciso resolver com ele.
<Então tu pode ligar pra ele? Toda vez que vocês discordam, sobra pra mim dar a notícia.
!Na semana seguinte|O plantão do pai muda outra vez. Paula telefona para ele. Depois de combinar dois horários possíveis, chama Lara para escolher.
<Tu falou com o pai? Eu queria ir à festa da Júlia no sábado de tarde.
>Falei, sim. Ele pode te buscar depois da festa ou no domingo de manhã. Qual tu prefere?
=Triangulação|Os pais evitavam conversar e Lara passou a resolver a tensão entre eles. Chegou a mudar os recados para evitar uma briga. É esse envolvimento da filha no conflito dos pais que chamamos de triangulação.
=O que mudou?|Agora os pais combinam os horários entre si. Lara pode dizer quando quer ir à festa sem ter que negociar o conflito dos dois.
#
familia|A mochila no corredor|Papéis na família recasada|Luísa|Marta|casa|COMBINADOS
Há três semanas, Carol foi morar com Marta e a filha dela, Luísa. Desde a mudança, a mochila de Luísa fica no corredor. Hoje Carol tropeçou nela e resolveu dar um castigo à menina.
>Luísa, a Carol quase caiu. Por que tu não guardou a mochila?
<Mãe, ela disse que eu vou ficar sem sair no sábado se esquecer de novo. Agora é ela que decide meus castigos?
>Eu e a Carol nem conversamos sobre quem decide isso. Onde tu costumava guardar a mochila?
@Atrás da porta|Luísa mostra à mãe o gancho que usava todos os dias ao chegar da escola. Agora os casacos de Carol ocupam o espaço.
<Eu falei do gancho. A Carol disse que na casa dela as mochilas ficavam no quarto. Mas aqui eu sempre pendurei a minha.
>Então a gente mudou o teu lugar de guardar as coisas sem nem te perguntar?
<É. E eu só fiquei sabendo que tinha uma regra nova quando levei o castigo.
!Uma conversa a três|Marta, Luísa e Carol instalam mais ganchos. Combinam que todas podem pedir para tirar algo do caminho. Por enquanto, Marta vai decidir os limites com a filha.
<A Carol me ajudou a escolher esse gancho amarelo. Agora cabe a mochila e ainda sobra lugar pros casacos dela.
=Por que a mochila virou uma briga?|Para Luísa, duas coisas mudaram de uma vez. Ela perdeu um espaço que era seu e ficou sem saber quem podia estabelecer regras em casa.
=Papéis na família recasada|Ao começar a morar juntas, elas precisaram decidir o que cabia a cada uma. Esse foi o acordo que funcionou para as três naquele momento. A família pode revê-lo com o tempo.
#
grupos|No lugar da minha irmã|Inversão de papéis no psicodrama|Dora|Iara|roda|REUNIÃO
Dora e a irmã dividem as contas da casa. Quando Dora tenta explicar os gastos, a irmã a interrompe. Numa oficina de psicodrama, Dora convida Iara, outra participante, para representar a irmã.
<Toda vez que eu vou mostrar as contas tu me interrompe. Me deixa terminar, por favor.
>Mas tu já tá fechando a pasta e eu nem vi o que tu somou!
!A coordenadora pede uma troca|Agora Dora vai fazer o papel da irmã. Iara faz o papel de Dora, repete a frase que acabou de ouvir e começa a fechar a pasta.
>Toda vez que eu vou mostrar as contas tu me interrompe. Me deixa terminar, por favor.
<Espera! Se tu fechar a pasta agora, como é que eu vou conferir o que tô pagando?
@Dora pede uma pausa|Ainda no lugar da irmã, Dora olha para a pasta fechada. Percebe por que, nesse papel, sentiu vontade de interromper.
<Eu achava que só fechava a pasta depois que a minha irmã me cortava. Será que às vezes eu fecho antes?
!Dora volta ao próprio papel|As duas voltam aos lugares iniciais. Iara representa a irmã outra vez. Dora decide tentar uma abertura diferente.
<Aqui estão as despesas da casa. Quer conferir comigo antes de eu somar tudo?
=Inversão de papéis|Ao interpretar a irmã, Dora viu a pasta se fechar do outro lado da mesa. Sentiu vontade de interromper e descobriu uma possível razão para algo que a incomodava.
=O que ainda falta descobrir?|Iara estava representando a irmã. Para saber se é isso que acontece em casa, Dora ainda precisa ouvir a própria irmã.
#
grupos|Todo mundo quis ajudar|Compreensão empática em Rogers|Alice|Vera|roda|ENCONTRO
Num grupo de estudantes, Alice conta que pediu para sair do estágio. Ela ainda está tentando explicar a decisão quando os colegas começam a sugerir vagas e cursos. Vera, uma das colegas, pega o celular.
>Minha vizinha tá contratando, Alice. Quer que eu passe teu número?
<Obrigada, Vera. Acho que vou ali tomar uma água.
!Ao lado do bebedouro|Vera vê Alice se afastar da roda. Vai até ela e guarda o celular para ouvir o que a colega estava tentando contar.
>Eu já fui te oferecendo outra vaga e nem perguntei como foi sair de lá. Quer me contar?
<Eu gostava muito do estágio. Foi o primeiro lugar onde confiaram em mim pra fazer as coisas sozinha.
>Tu sente falta de ter um lugar onde confiavam em ti. É isso?
<Também. Mas o que mais dói é que fui eu que pedi pra sair. Eu gostava de lá e já não dava conta de estudar e trabalhar.
@Dessa vez, Vera espera|Alice termina de contar como foi difícil entregar o crachá no último dia. Vera tenta de novo dizer o que entendeu.
>Tu sente saudade do estágio e, ao mesmo tempo, lembra de como tava cansada quando decidiu sair.
<Isso. Eu queria que alguém entendesse que eu podia gostar de lá e ainda precisar sair.
=Compreensão empática|Vera tentou entender a saída do estágio do ponto de vista de Alice. Quando perguntou “é isso?”, deu a Alice a chance de corrigir o que tinha ficado de fora.
=O que ajudou Alice a falar?|Vera ouviu a correção e incluiu os dois sentimentos na conversa. A oferta de emprego podia esperar. Naquele momento, Alice queria explicar por que uma escolha necessária também doía.
#
grupos|Quem pode errar aqui?|Congruência e aceitação no grupo|Rosa|Nara|roda|OFICINA
Rosa e Nara participam de um grupo de apoio na faculdade. Sempre que alguém conta um erro, os colegas dizem “relaxa, não foi nada”. Hoje Rosa quer ajuda para pedir desculpas.
<Ontem mudaram a sala da apresentação. Fiquei de avisar uma colega e esqueci. Ela foi pra sala errada e perdeu a apresentação.
>Eu quase disse “acontece”. Mas fiquei preocupada com a tua colega, Rosa. E fiquei com medo de te magoar se dissesse isso.
<Ainda bem que tu falou, Nara. Quando me dizem que não foi nada, parece que só eu tô preocupada com o que aconteceu.
@Um pedido de desculpas|Rosa tira da bolsa um bilhete que escreveu para a colega. Ainda não entregou porque está em dúvida sobre como explicar o erro.
<Posso ler pra vocês? Tô com medo de parecer que eu tô tentando me justificar.
>Claro. Se alguma parte me der essa impressão, tu quer que eu te diga?
<Quero. Só me deixa ler até o fim primeiro.
!Depois da leitura|Nara mostra onde o bilhete parece culpar a mudança de sala. Rosa decide começar a nova versão dizendo que tinha combinado de avisar e esqueceu.
=Congruência|Nara sentiu preocupação e teve medo de magoar Rosa. Em vez de responder no automático, falou com cuidado sobre o que realmente sentia. Essa coerência ilustra a congruência.
=Aceitação da pessoa|Rosa continuou sendo ouvida pelo grupo enquanto reconhecia o prejuízo que causou. Os colegas puderam acolher Rosa e ajudá-la a assumir a responsabilidade pelo erro.
#
social|O ônibus das seis|Fatalismo em Martín-Baró|Jana|Elisa|bairro|LINHA 62
Jana e Elisa são vizinhas. A empresa de ônibus cortou a viagem das seis da manhã da linha 62. Agora Jana paga uma corrida de carro para chegar ao trabalho. Elisa sugere reunir os moradores para pedir o horário de volta.
<Outra reunião, Elisa? Não adianta. Aqui na vila a gente nasceu pra se virar sozinho.
>Mas eu lembro que tu organizou um abaixo-assinado. O que aconteceu com ele?
<Foram dois. Disseram que perderam o primeiro. Depois marcaram uma reunião às duas da tarde, bem no meio do nosso turno.
@Os pedidos dos moradores|Jana mostra a Elisa as cópias dos dois pedidos. Cada um tem um número de protocolo. Até hoje, ninguém disse se o ônibus vai voltar.
>Eu achava que ninguém aqui queria participar. Olha só, tem mais de duzentas assinaturas!
<Eu fui à reunião e levei uma advertência por voltar tarde pro serviço. Não posso arriscar meu emprego de novo.
!Uma semana depois|No ponto de ônibus, elas encontram um morador do bairro vizinho. Ele conta que conseguiu uma reunião às sete da noite e convida as duas para levar os pedidos da vila.
<Nesse horário eu consigo ir. Elisa, tu leva os pedidos? Eu junto os horários de quem precisa pegar o ônibus cedo.
=Fatalismo em Martín-Baró|Quando Jana diz “a gente nasceu pra se virar”, uma decisão da empresa parece um destino impossível de mudar. As tentativas frustradas e o risco no trabalho ajudam a entender como ela chegou a essa conclusão.
=O que mudou para Jana?|Uma reunião depois do trabalho e a divisão das tarefas tornaram possível tentar de novo. A linha continua sem o horário das seis. O problema do transporte ainda precisa ser resolvido.
#
social|Quem decidiu tirar a quadra?|Democracia formal e efetiva|Lena|Bete|bairro|PRAÇA
Lena faz parte da associação de moradores. Na praça, ela mostra a votação sobre a reforma a Bete, que joga bola com a filha ali todos os dias. Bete quer manter a quadra.
>Lena, aqui só dá pra escolher a cor dos bancos. Onde é que eu voto pra manter a quadra?
<A associação já decidiu tirar a quadra na primeira reunião. Agora só falta escolher a cor.
>Mas o convite que eu recebi dizia que os moradores iam decidir o futuro da praça.
@O registro da reunião|Lena abre a ata. A reunião foi numa terça, às dez da manhã. A proposta de retirar a quadra só foi anunciada quando a reunião começou.
<Eu tava lá. Achei que quem não foi não tinha nada contra tirar a quadra.
>Às dez eu tava trabalhando no mercado. Minha filha tava na escola. Como é que a gente ia saber que isso ia ser decidido?
!Uma nova assembleia|A pedido dos moradores, a associação reabre a discussão. Publica três propostas com antecedência e recebe sugestões em vários horários.
<Agora um dos projetos mantém a quadra. Bete, vamos comparar os três antes de votar?
=Democracia formal|Os moradores tinham direito a voto. Mas, quando Bete foi votar, só podia escolher a cor dos bancos. A questão que mais importava para ela já estava decidida.
=Democracia efetiva|Agora Bete pode defender a permanência da quadra antes da decisão. O que mudou foi a possibilidade de influir no resultado, mesmo que a proposta dela perca.
#
social|A biblioteca deve fechar mais cedo?|Viés de confirmação e câmara de eco|Clara|Sol|estudio|BIBLIOTECA
Clara e Sol trabalham na rádio da faculdade. A direção quer fechar a biblioteca às oito da noite. Clara acha que quase ninguém estuda lá depois desse horário e já preparou uma notícia.
<Vou abrir o programa com “Alunos apoiam o novo horário”. Vários comentários dizem que a biblioteca fica vazia de noite.
>E essa aluna que escreveu que tem fila às nove? Tu chegou a conversar com ela?
<Não. Deve ter sido em semana de prova. Preferi ouvir quem vai lá toda tarde.
@De onde vieram os áudios?|Sol toca três gravações de alunos que defendem o fechamento. Os três repetem o mesmo cálculo sobre a conta de luz. Todos participam do mesmo grupo de mensagens.
<Eu achei que cada um tinha pesquisado o custo. Eles pegaram esse número no mesmo lugar?
>Sim, veio de uma única postagem. Quem questionou a conta acabou saindo do grupo depois de uma discussão.
!Às nove da noite, na biblioteca|Clara e Sol encontram vários estudantes que chegaram depois do estágio. Agora precisam descobrir se a biblioteca costuma ficar movimentada naquele horário.
<Uma noite só é pouco pra saber. Vamos pedir os registros de entrada por horário e entrevistar quem vem depois do trabalho.
=Viés de confirmação|Clara aceitou os comentários que combinavam com o que ela já pensava. Quando uma aluna falou da fila, Clara descartou o relato sem conferir. Ela usou critérios diferentes para avaliar as duas versões.
=Câmara de eco|No grupo, as mesmas pessoas repetiram uma informação e quem discordava saiu. Uma única publicação acabou parecendo três confirmações independentes.
#
avaliacao|Posso continuar no estágio?|Entrevista de devolução|Lívia|Denise|clinica|DEVOLUÇÃO
Lívia se perde quando recebe várias instruções no estágio. Hoje Denise, a psicóloga que fez a avaliação, explica que Lívia pulou etapas numa tarefa com instruções faladas. Lívia fica preocupada.
<Então eu não tenho condição de continuar no estágio?
>O que tu entendeu quando eu falei daquela tarefa, Lívia?
<Que eu não consigo lidar com várias instruções de uma vez. E na recepção é assim o dia inteiro.
@Duas tarefas da avaliação|Denise mostra a Lívia o que aconteceu em duas situações parecidas. Na primeira, ela só ouviu as instruções. Na segunda, pôde consultar uma lista.
>Com a lista, tu conseguiu voltar ao ponto certo depois de uma interrupção. Tem alguma situação parecida no estágio?
<Tem. Na recepção, se o telefone toca, eu esqueço o que ia fazer. No estoque eu olho a ficha e sei onde parei.
>E se tu anotasse quais ligações ainda precisa devolver? Isso ajudaria na recepção?
<Acho que sim. Mas e quando eu esqueço o horário de entrar? É pela mesma razão?
!Ainda na consulta|Denise explica que as tarefas mostram como Lívia seguiu instruções. Para entender os atrasos, elas ainda precisam conversar sobre os horários e a rotina dela.
=Entrevista de devolução|Lívia ouviu o resultado de uma tarefa e concluiu que não podia trabalhar. Quando Denise perguntou o que ela entendeu, as duas puderam esclarecer o que aquele resultado dizia.
=Por que comparar as tarefas?|Lívia percebeu em que situação a lista ajudou e pensou em como usá-la no estágio. Também pôde fazer uma pergunta que continuava sem resposta.
#
avaliacao|A vaga de supervisão|Escolha de fontes de informação|Tainá|Mira|oficina|SELEÇÃO
Um depósito precisa contratar alguém para supervisionar os turnos. Tainá, estagiária de Psicologia, ajuda Mira, a psicóloga responsável pela seleção. Elas acabam de receber os resultados de um teste de atenção.
<Mira, a gente chama pra próxima etapa as cinco pessoas que tiveram as maiores notas?
<Eu pensei nisso porque a pessoa que supervisiona o turno tem que prestar atenção em muita coisa ao mesmo tempo.
>Tem, sim. Agora imagina que duas pessoas faltem no mesmo turno. Como a supervisora vai decidir quem faz cada tarefa?
@A descrição da vaga|Tainá relê a lista de responsabilidades. Uma das tarefas é negociar prioridades com a equipe quando faltam funcionários.
<O teste dá uma informação sobre atenção. Mas como eu vou saber se a pessoa consegue negociar com a equipe?
>Que situação a gente poderia apresentar a todas as candidatas pra observar como elas fazem isso?
<Podemos simular as duas faltas e pedir que reorganizem o turno. E perguntar como resolveram um problema parecido em outro emprego.
!Na reunião da equipe|Elas combinam o que observar na simulação. A candidata pergunta quem pode mudar de horário? Explica as escolhas? Revê a escala se alguém tiver uma restrição?
=O que a vaga exige?|O resultado de um teste de atenção, sozinho, não responde como alguém negocia mudanças. A equipe começou pela tarefa do cargo para decidir o que precisava investigar.
=Combinar fontes de informação|A entrevista mostra como a candidata descreve uma experiência. A simulação permite observar como ela age naquela situação. Se as informações divergirem, a psicóloga precisa investigar por quê.
#
avaliacao|O que a escola precisa saber?|Sigilo e comunicação de resultados|Sara|Olga|clinica|ESCOLA
A filha de Sara evita ler em voz alta na escola. Depois da avaliação psicológica, a professora pede orientações para a próxima aula. Sara leva o pedido a Olga, a psicóloga que avaliou a menina.
<Olga, trouxe a pasta inteira. A escola precisa receber até as anotações das entrevistas?
>Vamos olhar o pedido da professora. Em que momento da aula ela quer ajudar tua filha?
<Quando tem que ler em voz alta, minha filha pede pra sair. Se pode ler o texto antes em silêncio, costuma participar.
@Uma página da pasta|Sara encontra as anotações sobre uma briga em casa. Lembra de uma pergunta que a filha fez na noite anterior.
<Ela me perguntou se a professora vai ficar sabendo da briga. Eu nem soube o que responder.
>A professora quer planejar a leitura. O que ela poderia fazer na próxima aula que já ajudou tua filha antes?
<Dar um tempo pra ela ler sozinha primeiro. Dá pra explicar isso sem contar o que aconteceu em casa.
!Na aula seguinte|Depois de conversar com Sara e a filha, Olga orienta a escola sobre a preparação para a leitura. A professora entrega o texto com antecedência. Os detalhes da briga ficam em sigilo.
=Sigilo|A professora precisava de uma orientação para a aula. Neste caso, saber da briga em casa não ajudaria a preparar a leitura e exporia a intimidade da menina.
=O que comunicar e a quem?|Olga considerou quem receberia a informação, qual era a dúvida e o que ajudaria a respondê-la. Assim conseguiu orientar a escola e preservar a privacidade da criança.`;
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
// Identidade e figurino pertencem ao papel, independentemente do plano ou da posição na tela.
const outfits=[[red,'#f27a57'],[pine,'#388387'],[wine,'#c45c69'],[blue,'#647db2'],['#b26730',och],['#574477','#8b6ca2'],['#297062','#50a18b'],['#b54d35','#d76c3b']]
const complexions=['#e29a70','#b4654a','#f0b78c','#955039','#c87954']
const hairColors=[ink,'#291a32','#69343d','#251e32','#502239','#e7d7c8','#b6abb0']
const person=(name,tone,color,style,wardrobe,palette,glasses=false)=>({name,skin:complexions[tone],hair:hairColors[color],style,wardrobe,palette,glasses})
const castByStory=[
 [person('lia',0,0,'bun','dance',0),person('helena',1,1,'bob','jacket',1,true)],
 [person('bia',0,4,'pony','tee',5),person('irene',2,5,'bun','knit',6,true)],
 [person('nina',3,1,'coils','shirt',3),person('cris',2,2,'crop','knit',0,true)],
 [person('lu',1,0,'pony','hood',1),person('dani',0,4,'waves','tee',4)],
 [person('joana',2,2,'bob','knit',2,true),person('eva',3,1,'puff','shirt',6)],
 [person('malu',0,1,'waves','band',2),person('rita',4,0,'crop','band',3)],
 [person('celia',1,4,'bun','apron',6),person('ana',4,4,'waves','knit',2)],
 [null,person('paula',1,1,'coils','knit',7)],
 [null,person('marta',0,0,'bun','shirt',1),person('carol',3,1,'crop','tee',7,true)],
 [person('dora',4,0,'bob','knit',0),person('iara',2,2,'pony','tee',1)],
 [person('alice',3,1,'puff','hood',5),person('vera',2,4,'crop','tee',6,true)],
 [person('rosa',1,4,'waves','tee',1),person('nara',0,1,'bun','knit',2)],
 [person('jana',0,0,'pony','jacket',2),person('elisa',3,1,'coils','knit',1,true)],
 [person('lena',2,2,'crop','shirt',3,true),person('bete',4,1,'puff','sport',2)],
 [person('clara',4,1,'bob','shirt',0),person('sol',2,2,'waves','tee',5,true)],
 [person('livia',0,4,'pony','knit',3),person('denise',3,1,'coils','jacket',4,true)],
 [person('taina',1,0,'waves','shirt',6),person('mira',2,6,'crop','jacket',2)],
 [person('sara',2,2,'bun','knit',4),person('olga',1,1,'bob','jacket',1,true)]
]
const mother=person('mae-lia',0,4,'waves','apron',1)
const father=person('pai-celia',1,6,'crop','shirt',3,true)
const director=person('diretora',1,4,'bun','jacket',6,true)
const facilitator=person('coordenadora',2,6,'bob','shirt',3)
const worker=person('funcionario',3,1,'crop','tee',4)
const guests=[
 person('colega',0,2,'crop','shirt',3),person('participante',1,1,'puff','tee',4),
 person('colega-grupo',3,0,'bob','knit',6),person('vizinha',2,6,'waves','knit',5),
 person('ouvinte',4,4,'bun','tee',0,true),person('leitora',2,1,'pony','knit',2)
]
const children={
 lia:person('lia',0,0,'ribbon','stripes',0),
 lara:person('lara',1,1,'curls','hood',4),
 luisa:person('luisa',0,0,'clip','overall',5),
 quadra:person('filha-bete',4,1,'braid','sport',6),
 aluna:person('filha-sara',2,2,'pigtails','school',3)
}
function face(skin,hair,kid,mood,glasses=false,elder=false){
 const worried=mood==='worried',smile=mood==='happy',down=mood==='read'
 const eyeY=kid?3:0
 const profile=kid?'M-25-19Q-15-40 15-30Q31-24 31-4L36 5Q37 8 32 9Q31 30 14 30Q-13 29-24 6Z':
 'M-25-24Q-10-43 18-31Q31-24 30-8L38 5Q40 9 32 9Q30 34 18 34Q-12 30-23 7Z'
 const eye=G(0,eyeY,L(worried?'M10-8Q17-5 23-6':smile?'M12-7Q18-12 24-8':'M11-7Q17-10 23-7',hair===hairColors[5]?wood:hair,2.3)+
 (down?L('M15 1Q19 5 24 2',ink,2.4):C(20,0,kid?3.6:2.8,ink,kid?4.6:3.6)+C(21,-1.3,1,iv))+
 (glasses?L('M-18-3H32M9-3Q10 12 22 10Q31 10 32-3',ink,2.6)+L('M13 0l2 4',iv,1.5):''))
 const mouth=G(0,kid?0:2,L(smile?'M17 14Q22 20 29 14':worried?'M20 18Q24 14 28 16':'M21 15Q25 17 29 14',plum,2))
 return P(profile,skin)+C(-20,5,7,skin,9)+dim(.42,L('M-23 4q4-5 6 1',wine,2))+
 dim(.25,C(10,11,kid?8:6,red,kid?4:3))+eye+mouth+
 (elder?dim(.48,L('M6 5l-5 2m6 1l-4 3M17 15q-3 3-3 7',wood,1.6)):'')
}

// Desenho infantil com articulações próprias. O pé ancora a figura no mesmo piso dos adultos.
function childActor(child,id,x,y,pose,k,dir,mood){
 const {name,style,skin,hair,wardrobe,palette}=child,[shirt,light]=outfits[palette]
 const school=wardrobe==='school',sports=wardrobe==='sport',hood=wardrobe==='hood',overalls=wardrobe==='overall'
 const walk=pose==='walk'||pose==='arrival',running=pose==='dribble',read=pose==='read',phone=pose==='phone'
 const tilt=read&&mood==='happy'?-10:read||phone?10:pose==='think'?7:pose==='hooks'?-15:pose==='raise'||pose==='talk'||pose==='point'?-8:0
 const locks=(x,y,r)=>C(x,y,r,hair)+rep(7,i=>C(x+r*.81*Math.cos(i*.9),y+r*.81*Math.sin(i*.9),r*.46,hair))
 const tie=(x,y)=>G(x,y,P('M0 0Q-17-18-16-2T0 0Q15 16 15 1T0 0',red)+C(0,0,4,gold),.92,18)
 let backHair='',fringe=P('M-34 6Q-44-36-7-40Q21-41 33-21Q18-19 1-29Q-5-8-25 2L-26 12Z',hair)
 switch(style){
 case 'ribbon':
  backHair=P('M-29-24C-78-50-45 20-72 31Q-34 37-35 3Q-33-13-23-9Z',hair)+tie(-36,-23)
  break
 case 'clip':
  backHair=P('M-36-12Q-37 26-43 34Q-18 39 5 23L16-11Z',hair)
  fringe=P('M-36 17Q-47-37-5-40Q30-39 34-11L19-10L15-19L14-10H-4L-3-18Q-8-8-18-6L-25 19Z',hair)+L('M-25-11l11-8',gold,5)+L('M-29-16l11-8',red,3)
  break
 case 'curls':
  backHair=locks(-39,-29,18)+L('M-37-40Q-28-33-30-19',gold,5)
  fringe=rep(6,i=>C(-32+i*11,-10-Math.sin(i*.53)*20,12,hair))
  break
 case 'braid':
  backHair=rep(6,i=>C(-35-i*6,-22+i*10,12-i*.9,hair))+C(-65,32,5,och)
  fringe+=L('M-30-19Q-21-38 1-36',iv,5)
  break
 case 'pigtails':
  backHair=locks(-37,14,16)+locks(25,19,12)
  fringe=P('M-35 0Q-43-36-5-40Q22-39 33-18Q15-8-3-24Q-8-11-24 2Z',hair)+tie(-32,2)
 }
 const head=G(0,-181,backHair+C(-8,-8,33,hair,34)+face(skin,hair,true,mood)+fringe+
 dim(.21,L('M-30-22Q-25-33-9-35',iv,3)),1,tilt)
 function leg(hip,knee,ankle,angle,far){
  const [kx,ky]=knee,[ax,ay]=ankle,color=far?ink:overalls?'#395579':'#322744'
  const shoe=G(ax,ay,R(-8,-11,16,21,iv,3)+R(-8,-9,16,3,light)+P('M-10 2Q-2 6 8 0L16 6Q26 6 27 15H-11Z',far?shirt:light)+L('M-10 15H26',iv,4)+L('M8 5l-2 3m7-1l-2 3',iv,2),1,angle)
  const thigh='M'+hip+' -85L'+kx+' '+ky
  return L(thigh+'L'+ax+' '+(ay-5),sports?skin:color,sports?16:21)+(sports?L(thigh,color,24):'')+shoe
 }
 const legs=walk||running?
  leg(-12,[-24,-50],[-53,-27],32,true)+leg(11,[37,-54],[48,-17],0,false):
  leg(11,[17,-53],[24,-17],0,true)+leg(-12,[-15,-54],[-22,-17],0,false)
 const star=P('M0-12L4-4L13-3L6 3L8 12L0 7L-9 12L-7 3L-13-3L-4-4Z',gold)
 const shirtBody=P('M-34-78L-30-133Q-28-154-4-154H9Q27-153 29-131L34-78Q3-72-34-78Z',school?iv:light)
 const neck=P('M-11-164H9L13-148Q3-135-11-149Z',skin)
 const details=hood?P('M-22-151Q-55-165-42-130L-21-116L18-146Q-1-136-22-151Z',shirt)+L('M-3-141L0-123M13-143L16-127',iv,2.6)+P('M-6-105H21L30-87H-15Z',shirt)+G(21,-123,star,.55):
 overalls?P('M-33-77L-30-105H-12V-128H24V-105L30-104L34-77Z','#416898')+L('M-12-147L-8-126M18-147L20-125','#416898',8)+C(-8,-125,3,gold)+C(20,-125,3,gold)+R(-5,-116,23,20,blue,4)+G(7,-107,star,.63):
 school?L('M-13-150Q2-135 14-149',blue,5)+R(-30,-87,62,9,blue)+P('M9-126H24V-115L16-110L9-115Z',blue)+G(16,-119,star,.42):
 sports?L('M-11-149Q4-125 15-150M-26-85H28',iv,5)+G(3,-111,star,1.25):
 rep(4,i=>R(-28,-132+i*14,56+i,5,iv,2))+G(16,-122,star,.85)
 const hands={phone:[-11,-96,38,-121],read:[-13,-95,36,-125],think:[-14,-93,12,-148],hooks:[47,-152,65,-205],point:[12,-122,63,-147],talk:[-4,-99,41,-121],raise:[-53,-162,-56,-211],walk:[-36,-106,-51,-78],dribble:[13,-103,57,-81],rest:[-27,-103,-28,-69]}
 function arm(far){
  const [ex,ey,hx,hy]=far?(read||phone?[41,-104,64,-114]:walk?[39,-105,54,-85]:running?[41,-122,53,-148]:[31,-102,34,-71]):walk?hands.walk:hands[pose]||hands.rest
  const shoulder=far?20:-20,forearm='M'+ex+' '+ey+'L'+hx+' '+hy
  const angle=Math.atan2(hy-ey,hx-ex)*180/Math.PI
  const sleeve=far?shirt:hood?'#ffc56a':light
  return L(forearm,hood?sleeve:skin,hood?17:13)+L('M'+shoulder+' -134L'+(hood?ex:shoulder*.31+ex*.69)+' '+(hood?ey:-42+ey*.69),sleeve,19)+
   G(hx,hy,C(2,0,9,skin,7)+C(1,-5,4,skin,4)+(!far&&(pose==='point'||pose==='hooks')?L('M4-3H19',skin,5):''),1,angle)
 }
 const bagArt=school&&pose==='arrival'?G(-38,-113,bag(och),.67,-9):''
 const straps=bagArt?L('M-36-141Q-4-157-12-110Q-18-95-30-93',wood,9)+L('M-35-141Q-4-157-12-110Q-18-95-30-93',och,5):''
 const prop=phone?G(49,-130,cell(),.19,14):read?G(54,-125,paper(),.253,11):''
 const grip=phone||read?C(phone?41:39,-123,6,skin,5):''
 return `<g data-person="${id}" data-character="${name}" data-age="child" data-outfit="${wardrobe}">`+
  G(x,y,dim(.23,C(0,0,walk||running?73:47,ink,7))+legs+G(0,-85,G(0,85,
   bagArt+arm(true)+shirtBody+neck+details+straps+'<g data-head="">'+head+'</g>'+prop+arm(false)+grip),1,running?9:0),k,0,dir)+'</g>'
}

function portrait(profile,pose,mood){
 const {name,style,hair,skin,glasses}=profile
 const elder=profile===father||name==='irene',back=pose==='back'
 const side=style==='coils'||style==='puff'
 const curls=(x,y,r)=>C(x,y,r,hair)+rep(9,i=>C(x+r*.88*Math.cos(i*.7),y+r*.88*Math.sin(i*.7),r*.39,hair))
 const accent=name==='lia'?red:och
 const styles={
  bun:()=>C(-38,-33,21,hair)+L('M-42-13Q-21-22-23-41',accent,5)+dim(.21,L('M-52-32Q-50-46-38-47',iv,2)),
  bob:()=>P('M-41-14Q-50 19-45 43Q-17 51 5 25L19-23Z',hair),
  pony:()=>P('M-28-32C-78-42-47 37-71 53Q-32 49-36 7L-24-20Z',hair)+L('M-41-33L-45-16',accent,5),
  waves:()=>P('M-37-21C-60 6-36 22-57 47Q-34 70-10 47L14 6Z',hair)+dim(.18,L('M-40-4Q-34 28-45 42',iv,2.3)),
  coils:()=>curls(-14,-6,47),puff:()=>curls(-40,-34,26)
 }
 const locks=styles[style]?.()||''
 const fringe=side?rep(6,i=>C(-32+i*11,-11-Math.sin(i*.55)*21,12,hair)):
  style==='crop'?P('M-37 6Q-54-39-12-44Q12-51 38-28Q27-12 2-24Q-5-12-14-13L-19 4Z',hair):
  P('M-39 4Q-48-41-8-46Q21-49 34-21Q20-16 5-31Q-5-12-21-7L-26 9Z',hair)
 const features=face(skin,hair,false,mood,glasses,elder)+fringe+
  (profile===father?P('M16 16Q21 9 28 12L34 18Q23 15 14 20Z',hair):'')+
  (name==='irene'?C(-20,14,4,iv):'')
 const turn=pose==='read'||pose==='phone'?11:pose==='think'?6:pose==='dance'?-10:0
 return '<g data-head="">'+G(0,-254,locks+C(-8,-9,35,hair,37)+(back?'':features)+dim(.18,L('M-34-21Q-27-39-9-40',iv,3)+L('M-32-28Q-25-38-21-39',iv,1.5)),.94,turn)+'</g>'
}

function actor(id,x,y,pose,k,dir,prop,opts,profile,mood){
 const {name,skin,wardrobe,palette}=profile,[coat,sleeve]=outfits[palette]
 const back=pose==='back',dance=pose==='dance',bend=pose==='bend',sit=pose==='sit'||opts==='seated',walk=pose==='walk',base=palette%3?ink:'#382840'
 const casual=['tee','sport','band','apron'].includes(wardrobe)
 const jacket=wardrobe==='jacket'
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
 const shoulder=far?25:-25
 const limb=L(`M${shoulder} -201L${ex} ${ey}L${hx-8*Math.cos(a)} ${hy-8*Math.sin(a)}`,casual?skin:c,casual?18:23)
 const finish=casual?L(`M${shoulder} -201L${(shoulder+ex)*.5} ${(-201+ey)*.5}`,c,26):
  G(hx,hy,R(-20,-12,10,24,far?sleeve:coat,2)+(jacket?R(-12,-10,5,20,iv,1):''),1,a*180/Math.PI)
 return limb+finish+hand
}
const collar=P('M-12-241H12L14-215Q4-203-14-216Z',skin)
const trims={
 jacket:()=>P('M-19-219L16-217L19-178Z',iv)+P('M-13-225L-24-215L-9-211L-16-203L21-174Z',sleeve)+C(23,-158,2.6,gold),
 shirt:()=>L('M9-208V-112',sleeve,3)+rep(4,i=>C(10,-192+i*21,2.5,iv))+P('M-14-223L7-211L-4-198L-22-214ZM7-211L14-223L26-215L21-200Z',sleeve),
 apron:()=>L('M-17-217L-12-193H24L19-217',iv,7)+P('M-18-196H28L39-151L44-101H-42L-34-148Z',iv)+R(-32,-154,71,6,och)+R(-6,-141,37,30,rose,6),
 hood:()=>P('M-20-222Q-64-238-44-192L-17-170L19-218Q-3-205-20-222Z',sleeve)+L('M-5-205L-1-171M15-205L18-180',iv,3)+P('M-7-149H22L37-119H-24Z',sleeve),
 dance:()=>P('M-24-219Q-11-191 28-185L9-168Z',plum)+L('M-19-218L13-175L39-194M-39-125H43',rose,5),
 knit:()=>L('M-16-219Q4-199 18-218',sleeve,6)+rep(2,i=>R(-39,-129+i*8,81,3,sleeve,1)),
 tee:()=>L('M-16-218Q0-197 17-218',iv,4)+P('M7-190H31V-170L19-166L7-170Z',sleeve),
 sport:()=>L('M-17-219L6-200L15-218M-32-182H37',iv,5)+L('M-32-171H37',och,4),
 band:()=>G(9,-178,C(0,0,21,ink)+C(0,0,15,plum)+P('M4-16L-11 3H-2L-5 15L11-4H3Z',gold))
}
const top=P('M-41-108L-38-192Q-40-218-12-224L13-224Q36-218 38-193L44-108Q4-101-41-108Z',coat)+
 dim(.16,P('M-37-200L-8-148L-21-110H-40Z',ink))+L('M-36-113Q1-108 40-113',sleeve,3)
const torso=arm(true)+top+(back?'':collar+trims[wardrobe]())+portrait(profile,pose,mood)+arm(false)+prop+grip
return `<g data-person="${id}" data-character="${name}" data-age="${profile===father||name==='irene'?'senior':'adult'}" data-outfit="${wardrobe}">${G(x,y,dim(.24,C(0,1,walk?101:68,ink,9))+legs+G(0,-116,G(0,116,torso),1,bend?27:dance?12:0),k,0,dir)}</g>`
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
const speech=n=>['<','>'].includes(pages[n][3])
const right=n=>pages[n][3]==='>'
const roles=[["Lia","Helena · analista"],["Bia · neta","Irene · avó"],["Nina · autora do projeto","Cris · colega de Nina"],["Lu · faz a abertura","Dani · colega de Lu"],["Joana · autora do conto","Eva · amiga de Joana"],["Malu · vocalista","Rita · guitarrista"],["Célia · irmã de Ana","Ana · irmã de Célia"],["Lara · filha","Paula · mãe"],["Luísa · filha","Marta · mãe"],["Dora · como ela mesma","Iara · no papel da irmã"],["Alice · saiu do estágio","Vera · colega do grupo"],["Rosa · quer se desculpar","Nara · colega do grupo"],["Jana · moradora","Elisa · vizinha de Jana"],["Lena · da associação","Bete · moradora"],["Clara · repórter","Sol · colega da rádio"],["Lívia · estagiária","Denise · psicóloga"],["Tainá · estagiária","Mira · psicóloga"],["Sara · mãe da aluna","Olga · psicóloga"]]
function caption(n,title){
 if(!speech(n)||!book.id)return title;
 if(book.id===9&&n>=4&&n<=7)return right(n)?'Iara · no papel de Dora':'Dora · no papel da irmã';
 return roles[book.id][right(n)?1:0];
}
function stage(n){
const id=book.id,end=pages.length-1,late=n>=end-2
let sky=rose,base='',cast='',front='',cx=450,cy=296,span=798,high=400,mode='top',key=''
// A mesma personagem mantém a idade ao trocar de plano. Na página dividida há duas Lias.
const kitchenMemory=id===0&&(n>=8&&n<=12||n===21)
function A(x,y,p,k=1,d=1,obj='',i=0,opt=''){
 const child=id===0&&i===0&&(kitchenMemory||opt==='child')?children.lia:
  id===7&&i===0?children.lara:id===8&&i===0?children.luisa:
  id===13&&i===3?children.quadra:id===17&&i===3?children.aluna:null
 const worried=id===0&&[3,5,7,11,14,16,20].includes(n)||id===7&&n<8||id===8&&n<6||
  id===17&&n===3||id===5&&n<7||id===4&&n<8||id===3&&n<6||id===10&&n<4
 const mood=id===0&&i===0&&n===9?'happy':p==='read'||p==='phone'?'read':worried?'worried':
  (id===0&&[1,18,23].includes(n)||id===1&&n>=8||id===7&&n>=8||id===8&&n>=8||id===13&&i===3||id===17&&n>=8)?'happy':'rest'
 if(child)return childActor(child,i,x,y,p,k,d,mood)
 let profile=kitchenMemory&&i===1?mother:id===6&&i===4?father:
  id===2&&i===4?director:id===9&&i===3?facilitator:id===16&&i===4?worker:
  castByStory[id][i]||guests[(i+id)%guests.length]
 if(id===6&&i===0&&n>=7)profile={...profile,wardrobe:'tee'}
 return actor(i,x,y,p,k,d,obj,opt,profile,mood)
}
const B=(x,y,p,k=1,d=-1,obj='',opt='')=>A(x,y,p,k,d,obj,1,opt)
const note=G(61,-189,paper(),.31,15),phone=G(57,-201,cell(),.23,13),folder=G(59,-145,R(-46,-33,92,66,och,4)+R(-37,-25,74,8,iv),1,-9)
const plant=(x,y,k=1)=>G(x,y,rep(5,i=>G(0,0,P('M0 0Q-28-60 0-98Q26-58 0 0',i%2?pine:'#41817a')+L('M0-3V-74','#ffe4aa44',2),1,i*36-72))+P('M-35 0H35L26 53H-24Z',red)+R(-38,-3,76,10,och,2)+L('M-28 17h56',rose,4),k)
const board=(t,c=pine)=>R(190,42,520,248,wood,6)+R(200,52,500,228,c,4)+T(450,113,t,iv,26)
const desk=(x,y,k=1,c=wood)=>G(x,y,R(-149,0,17,116/k,plum)+R(132,0,17,116/k,plum)+R(-148,0,296,28,'#663743')+R(-168,-8,336,22,c,5)+L('M-164-5H164','#ffaa7755',4),k)
const beam=(x,c)=>dim(.17,P(`M${x-24} -110L${x-188} 433H${x+188}L${x+24} -110Z`,c))+dim(.25,C(x,436,176,c,26))
const close=(l,r,y=257,w=380)=>{if(speech(n)){cx=right(n)?r:l;cy=y;span=w;high=335;mode=right(n)?'r':'l'}}
const focus=(x,y,width=440,height=320)=>{cx=x;cy=y;span=width;high=height}
const object=(art,c=wood,angle=-9)=>{mode='top';sky=c;base=dim(.2,rep(15,i=>L(`M-2000 ${i*78-260}h5000`,ink,3)))+dim(.18,C(450,343,226,ink,91));cast=G(450,300,fx('pop',art),1.44,angle);front='';focus(450,300,590,338);key='object'}
const street=(night=false)=>{sky=night?'#3d4770':'#ed926d';return C(610,128,74,night?iv:gold)+skyline(304,night?'#292c4c':wine)+floor(night?ink:plum,368)+R(-3000,392,6000,105,night?blue:'#736077')+rep(22,i=>R(i*132-780,474,78,6,gold))}
const home=()=>floor('#753d47')+windowArt(462,177,.98)+plant(132,373,1.12)+lamp(778,425)
const hall=()=>floor('#61304a')+beam(440,gold)+rep(2,i=>G(i?900:0,0,P('M-900-500H227Q196 190 80 280L152 511H-900Z',wine)+P('M-100-500H139Q176 150 33 294L78 530H-100Z',plum)+L('M19 286L98 269',och,14),1,0,i?-1:1))
const piano=R(-155,-25,310,52,ink,6)+rep(21,i=>R(-147+i*14,-18,12,40,iv))+rep(20,i=>i%7===2||i%7===6?'':R(-139+i*14,-19,10,23,ink))
const pen=R(-78,-6,149,12,ink,6)+P('M-78-6L-96 0L-78 6Z',gold)+R(36,-6,5,12,och)
const keys=L('M-50 -13a34 34 0 1 1 3 0',gold,8)+G(-41,-8,L('M0 0v86h23m-23-22h15',gold,14)+C(0,0,17,och)+C(0,0,8,wood),1,-32)+G(-51,-9,L('M0 0v75h23m-23-22h15',iv,12)+C(0,0,14,iv)+C(0,0,7,wood),1,19)
const ruler=R(-132,-14,264,28,och,3)+rep(31,i=>R(-120+i*8,-14,2,i%5?8:17,wood))
const lectern=(x,y)=>G(x,y,P('M-60 0H60L46 140H-46Z',wood)+R(-73,-9,146,17,och,3)+L('M-37 0q0-49 30-49',ink,5)+C(-7,-49,7,ink))
const clock=(x,y,h=1,hour=4)=>G(x,y,C(0,0,49,plum)+C(0,0,43,iv)+rep(12,i=>G(0,0,R(-1,-40,3,6,wood),1,i*30))+L('M0-30V0',ink,4)+G(0,0,L('M0 0V-22',ink,5),1,hour*30)+C(0,0,4,ink),h)
const guitar=G(23,-140,C(-28,0,35,och)+C(10,0,27,och)+R(21,-8,104,16,wood,5)+C(0,0,17,iv)+C(0,0,14,plum)+R(-39,-14,6,28,wood)+R(116,-12,21,24,och,4)+rep(3,i=>C(119+i*7,-14,2,iv)+C(119+i*7,14,2,iv))+rep(8,i=>R(36+i*10,-8,1,16,gold))+L('M-36 -3H121M-36 3H121',iv,1.3),1,-28)
const wave=(x,y,k=1)=>G(x,y,rep(38,i=>{let h=6+Math.abs(Math.sin(i*2.4)*55*Math.sin(i*.24));return R(-150+i*8,-h/2,5,h,i%4?mint:gold,3)}),k)
const group=(count=4)=>rep(count,i=>A(163+i*(567/(count-1)),387,i%3===0?'raise':i%3===1?'talk':'think',.61,i<count/2?1:-1,'',i+3))
const kitchen=()=>floor(wood)+R(160,40,580,157,wine)+rep(4,i=>R(168+i*144,48,130,141,'#bd614e',5))+R(50,261,800,145,plum)+R(30,245,840,23,och)+G(446,236,bookpile,.56)
switch(id){

case 0:{
sky='#865065'
if(n===0){base=home()+chair(311,340,plum,.96)+chair(630,340,plum,.98);cast=A(311,440,'talk',.97,1,'',0,'seated')+B(631,447,'sit',.95,-1);front=G(181,419,bag(wood),.74)+G(578,322,paper(''),.33,75)+G(582,316,pen,.4,-24);break}
if(n===2){object(paper('LIA')+G(30,13,pen,1,32),pine);break}
if(n===10){object(C(0,0,105,iv)+C(0,0,82,gold)+C(0,0,74,iv)+G(37,10,C(-46,0,32,blue,19)+R(-23,-6,125,12,blue,6),1,-22));break}
if(n===13){object(cell('RASCUNHO')+R(-39,-45,81,118,iv)+T(0,-12,'Vou recusar',ink,9)+T(0,7,'a vaga…',ink,10),wine,6);break}
if(kitchenMemory){
sky='#e3a26b';base=kitchen()
const spoon=C(0,0,15,wood,8)+R(8,-3,70,6,wood,3)
cast=A(315,440,n===11?'think':'read')+B(589,431,n>10?'rest':'carry',.98,-1,n>10?'':G(93,-116,spoon,1,-155))
front=desk(590,342,.94)+C(560,325,45,iv,12)+(n>10?G(625,332,spoon,.89,-6):'')
close(322,590,right(n)?258:324,366)
}else{
base=home()+(speech(n)&&right(n)?'':chair(292,340,plum,.96))+(speech(n)&&!right(n)?'':chair(630,340,plum,.98))
cast=B(631,447,right(n)?'talk':'sit',.95,-1,'','seated')+A(292,442,n===3?'phone':n===1||n===18?'talk':'think',1,1,n===3?phone:'',0,'seated')
front=G(154,410,bag(wood),.71)
close(303,609,right(n)?270:240,n%3?354:424)
}break}
case 1:{
if(n===3){object(cell('ATÉ AS 9H')+G(-100,15,keys,.92,10),pine);break}
if(n>=8){sky='#ee9975';base=C(584,152,85,gold)+P('M-2000 302L103 211L280 282L420 223L620 280L810 178L2200 304V490H-2000Z',blue)+floor('#37858c',307)+rep(28,i=>R(i*119%1100-120,329+i*47%218,28+i%3*26,4,mint,2))
cast=fx('float',G(485,366,P('M-191 0H181L118 64H-127Z',plum)+L('M0-240V0',ink,7)+P('M-8-238V-18H-149Z',iv)+P('M8-209L128-25H8Z',och)+A(58,-1,'raise',.44,1)))
front=R(-2000,419,2340,35,wood)+R(280,366,27,146,plum)+A(209,418,'walk',.69);break}
sky='#a85c54';base=home()+clock(700,104,.78,8)
cast=A(331,437,n===1?'phone':n===4?'think':'bend',.98,1,n===1?phone:'')+B(666,431,'read',.93,-1,note)
front=R(390,324,185,146,wood)+R(347,326,213,61,och,6)+C(451,354,9,plum)+G(431,314,keys,.32,55)
close(361,638,284,n===4?330:455);break}
case 2:{
if(n===5){object(paper('PLANTA')+G(0,4,ruler,1,32),blue);break}
if(n===7){sky=plum;base=R(216,-200,468,688,ink)+R(228,74,220,410,blue)+R(453,74,220,410,blue)+sign(450,45,'↓  06')+floor(ink,464);cast=A(453,451,'back',1.04);focus(450,258,795,459);break}
sky='#527b84';base=floor(plum)+R(137,38,590,239,pine)+rep(4,i=>G(221+i*139,141,paper(),.75)+R(181+i*139,93,73,73,mint)+L(`M${181+i*139} 165l45-57 28 45`,pine,4))
cast=A(293,440,n===4?'point':n===0?'bend':'carry',1,1,n===4?'':folder)+B(642,438,'talk',.93)
front=desk(446,344,1.45)+G(433,322,ruler,.73,0)+G(592,322,bookpile,.61)
if(n===end)object(R(-164,-100,328,203,ink,12)+R(-155,-89,310,178,iv)+T(0,-49,'NOVO E-MAIL',wood,15)+T(0,-4,'Pode incluir meu nome',ink,15)+T(0,22,'na apresentação?',ink,15)+R(-190,100,380,13,blue,5),pine,0)
else close(302,621,237,n%2?392:329);break}
case 3:{
sky='#4a4067';base=floor(plum)+R(169,23,562,257,ink)+R(180,35,540,230,iv)+(speech(n)?'':T(450,88,'SEMINÁRIO',pine,27))+rep(5,i=>R(313+i*58,220-[55,103,67,43,87][i],42,[55,103,67,43,87][i],[rose,red,och,mint,pine][i],3))+beam(466,iv)
if(n===4){object(rep(3,i=>G((i-1)*108,0,R(-50,-59,100,115,iv,7)+R(-50,-59,100,28,red,4)+T(0,26,['04','18','25'][i],ink,37),1,i*8-8)),blue);break}
cast=A(n>=8?392:241,441,n===1?'think':n>=8?'talk':'read',.85,1,n===1||n>=8?'':note)+B(n>=8?575:486,433,n===3?'point':'talk',.91)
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
base=home()+frameArt(237,143,.7);cast=A(195,422,'walk',.82)+B(686,430,'talk',.88)+A(409,398,'carry',.75,1,G(61,-145,C(0,0,75,och,21)+rep(4,i=>L(`M${i*26-49} -9l-8 17`,iv,4))),4)
front=desk(465,349,1.39)+rep(3,i=>C(312+i*150,341,42,iv,8))+G(526,338,plant(0,0),.41)
close(213,663)
}break}
case 7:{
sky='#4b426a';base=floor('#322946')+R(20,50,860,350,'#665782',28)+windowArt(217,185,.75)+R(373,-450,53,892,plum)+R(426,-450,570,878,'#aa665e')+lamp(743,401)
if(n<8){
cast=A(262,443,n===5?'think':n===7?'talk':'phone',1.07)+B(622,438,n===2?'point':'phone',.95,-1,n===2?'':phone)
front=G(445,187,fx('pop',cell('PAI')),.89,8)+rep(3,i=>R(346+i*23,240-i*10,12,12,iv,6))
if(n===3)object(G(-80,0,cell('PAI',wine),1,-8)+G(80,0,cell('MÃE'),1,12),plum,0)
else close(264,613,right(n)?263:307,right(n)?354:317)
}else{
sky='#af746a';base=floor(plum)+R(315,65,270,253,iv,9)+R(315,65,270,52,red,9)+(speech(n)?'':T(450,100,'FIM DE SEMANA',iv,24))+rep(28,i=>R(332+i%7*35,135+Math.floor(i/7)*42,27,31,[12,13].includes(i)?och:'#d7ad91',4))
cast=A(274,442,n===9?'talk':'raise',1.07)+B(631,437,'point',1)
close(280,612,right(n)?270:307,389)
}break}
case 8:{
sky='#b88063';base=floor('#74404b',393)+P('M-2500-2300H221V394L-2500 1400Z',wine)+P('M679-2300H3500V1400L679 394Z',wine)+R(346,26,208,375,plum)+R(356,38,187,360,pine)+R(373,55,151,171,'#ffffff13')+C(521,258,9,gold)+P('M390 402H513L811 990H35Z',och)
const hooks=R(-125,-66,250,24,wood,7)+rep(3,i=>G(i*90-90,-43,L('M0-8v28q18 17 20-5',gold,7)))
base+=G(269,169,hooks,.62)
if(n===4){object(hooks+P('M-82-26l-48 32-7 56 20 3 6-25v70h72V28l25 33 9-11-21-68Z',blue)+P('M9-26l-48 32 2 67 18-9 2-22v74h74V26l17 24 17-8-23-61Z',wine),rose,0);break}
cast=A(n===5?323:282,441,n===5?'hooks':n===7?'think':'talk',.97,n===5?-1:1)+B(651,434,n===0?'bend':'talk',.99)
if(n<8)front=G(443,389,bag(),.93,17)
else {cast+=A(473,415,'talk',.89,-1,'',2);front=G(214,179,bag(och),.52)}
close(299,622,right(n)?277:315,right(n)?403:327);break}
case 9:{
sky='#282542';base=hall()+beam(605,iv)+C(450,431,272,'#efab7055',38)
const swapped=n>=3&&n<8
base+=chair(278,352,red)+chair(627,352,pine)
cast=A(swapped?632:281,439,n===3||n===8?'walk':n===5?'talk':'carry',.96,swapped?-1:1,n===5?'':folder)+B(swapped?281:632,439,n===3||n===8?'walk':'talk',.94,swapped?1:-1)+A(449,386,'point',.67,1,'',3)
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
cast=A(345,443,n===3?'walk':'carry',.98,1,n===3?'':G(45,-151,P('M-15-17H15L10 13H-10Z',iv)+R(-15,-18,30,5,mint,2)))+B(592,434,n===8?'bend':n===6?'talk':'think',.93)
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
if(n===4){object(paper('ATA')+G(61,13,clock(0,0,1,10),.89)+T(-19,65,'TER • 10h',wood,12),wine);break}
if(n<7){
sky='#86b8af';base=C(307,100,71,gold)+skyline(330,blue)+floor('#478070',340)+tree(150,383,1.29)+tree(726,387,1.16)+R(266,385,416,71,'#d07c54',11)+C(469,415,80,iv,15)+C(469,415,71,'#d07c54',12)+L('M463 385v68M481 379V124h91',ink,10)+R(472,94,130,79,iv,3)+R(511,122,52,43,red)+R(516,127,42,33,iv)+L('M504 167h66l-12 38h-41Z',wine,6)
cast=A(286,446,'phone',.94,1,phone)+B(663,428,'point',.91)
const ball=C(0,0,24,och)+L('M-21 0h42M0-21v42M-14-17q13 17 0 34M14-17q-13 17 0 34',wood,2.2)
front=n===0?G(405,422,fx('bounce',ball)):G(424,413,ball)
close(304,645)
}else{
sky=wine;base=floor(plum)+board('ASSEMBLEIA',blue)+rep(3,i=>R(290+i*117,152,85,88,iv)+T(332+i*117,212,'ABC'[i],pine,36))
cast=B(453,432,'raise',.94)+A(226,420,'carry',.81,1,folder);front=lectern(433,308)+crowd(520,10)
close(242,464)
}break}
case 14:{
if(n===4){object(R(-170,-86,340,170,ink,15)+wave(0,0,.94)+T(0,-53,'03   DEPOIMENTOS',iv,15)+R(-135,47,270,4,mint)+C(-12,49,8,red),blue,0);break}
if(n<7){
sky='#633858';base=floor(plum)+R(193,50,527,235,ink,18)+wave(452,214,1.43)+(speech(n)?'':sign(450,112,'PAUTA',red))
cast=A(306,426,n===1?'read':'talk',.99,1,n===1?note:'')+B(614,436,'point',1)
front=G(389,252,mic,1.03)+G(535,252,mic,1.03)+R(92,377,729,155,ink,8)+rep(14,i=>R(239+i*31,390,7,46,blue)+R(234+i*31,391+i%3*13,17,10,i%3?iv:red))
close(322,589,260,366)
}else{
sky=ink;base=floor(plum)+rep(6,i=>shelf(42+i*166,38,.98))+beam(456,iv)+clock(468,135,.78,9)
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
cast=chair(276,337,plum,.95)+A(283,440,'read',.95,1,note,0,'seated')+B(655,436,n===2?'think':'point',1)
close(298,623,244)}
break}
case 16:{
sky='#516882';base=floor('#263851')+rep(3,j=>G(137+j*238,42,R(0,0,216,309,ink)+rep(3,i=>G(12,21+94*i,rep(3,t=>R(t*64,0,58,73,[wood,och,rose][(i+t+j)%3])+R(t*64+22,0,13,31,gold)+R(t*64+8,46,24,14,iv))+R(-14,72,221,11,blue)))))+L('M-900 464H2200',och,9)
if(n===4){object(paper('SUPERVISÃO')+R(-108,-16,216,33,gold)+T(0,6,'Negociar prioridades',ink,16)+G(111,10,pen,.92,-66),pine);break}
if(n>=8){cast=A(242,439,'read',.98,1,note)+B(452,414,'point',.84)+A(684,423,'carry',.85,-1,G(55,-158,R(-55,-39,110,79,och)+R(-7,-39,15,29,iv)),4)}
else cast=A(323,443,'read',1,1,note)+B(613,441,n===2?'point':'carry',.96,-1,folder)
front=R(697,380,107,75,och)+R(733,380,20,31,iv)+R(119,365,91,91,wood)+R(146,365,17,33,gold)
close(330,599)
break}
case 17:{
sky='#be7866';base=floor(wine)+R(218,39,514,332,iv,8)+R(229,50,492,309,'#92c3b6')+C(560,147,72,gold)+tree(305,346,.88)+tree(691,352,.92)+R(446,49,13,319,iv)
if(n===4){object(G(-19,0,paper('ENTREVISTA'),.97)+G(0,35,P('M-121-37H-17L0-19H125L111 77H-110Z',wine)+T(0,31,'PARTICULAR',iv,16)),wood);break}
if(n===3||n>=8){
sky='#5b726e';base=floor(wood)+board('LEITURA')+rep(4,i=>R(341,144+i*25,i%2?166:207,5,iv))+shelf(803,82,.88)
cast=chair(595,365,blue,.74)+A(425,448,n===3?'walk':'read',.94,1,'',3)
front=G(273,405,bag(och),.66)+crowd(547,6,149)
if(n===3)focus(447,320,567,333)
}else{cast=A(309,439,'carry',1,1,folder)+B(642,433,n===6?'talk':'think',.98);front=plant(780,358,1.4);close(325,626)}
break}
}
const solo=()=>{mode='top';span=735;high=400;cx=450;cy=285}
const diagram=(words,colors=[pine,wine,blue])=>{
solo();sky=plum;base=dim(.21,rep(20,i=>C(450,305,840-i*42,i%2?plum:ink)));cast=rep(words.length,i=>G(450+(i-(words.length-1)/2)*234,300,fx('reveal step'+i,R(-104,-81,208,162,colors[i],30)+C(0,-70,25,gold)+T(0,-62,i+1,plum,22)+words[i].map((t,j)=>T(0,2+j*31,t,iv,t.length>15?15:19)).join(''))));cast='<g class="cardsH">'+cast+'</g><g class="cardsV" style="display:none">'+rep(words.length,i=>G(450,185+i*115,fx('reveal step'+i,R(-173,-49,346,98,colors[i],18)+C(-127,0,23,gold)+T(-127,7,i+1,plum,22)+words[i].map((t,j)=>T(26,7+(j-(words[i].length-1)/2)*25,t,iv,t.length>15?18:21)).join(''))))+'</g>';front='';span=760;high=267
}
if(id===0&&n===20){solo();sky=plum;base=R(-2000,-2000,2450,4500,wood)+R(450,-2000,2400,4500,blue);cast=A(325,439,'think',1,1,'',0,'child')+A(563,439,'think',1,-1)+sign(256,127,'NA COZINHA')+sign(671,100,'NA SESSÃO');front=G(188,317,C(-32,0,26,iv,16)+R(-14,-5,87,10,iv),.86,-20)+G(716,295,pen,.77,-22)}
if(id===1&&n===0){object(R(-166,-99,332,216,wood,9)+R(-153,-86,306,190,plum,9)+G(-56,3,keys)+G(76,-15,fx('buzz',cell('PASSEIO')), .74,17)+R(-169,74,338,47,och,7)+C(0,98,11,plum),wine,0)}
if(id===1&&n===10)diagram([['O desejo','de ir'],['A culpa','por querer ir'],['O acordo','com a avó']])
if(id===2&&n===0){sky=blue;base=floor(plum)+board('PROJETO',iv)+R(310,85,276,148,mint)+P('M324 207V150L418 95L552 144V207Z',pine)+rep(4,i=>R(346+i*52,155,26,52,gold));cast=A(619,402,'point',.92,-1,'',4)+A(314,493,'back',1.24);front=crowd(556,8)}
if(id===2&&n===11)diagram([['Na reunião','Nina se cala'],['No escritório','Cris usa a régua'],['Nina grita','com Cris']])
if(id===3&&n===0){sky=plum;base=hall()+sign(516,119,'FALTAM 5 MIN',ink)+C(461,408,167,plum,21);cast=A(365,434,'read',1.02,1,note);front=G(573,261,mic,1.49)+crowd(542,11)}
if(id===3&&n===10)diagram([['Lu pede','a troca'],['A tensão','diminui'],['Lu pede','mais vezes']])
if(id===4&&n===0){sky=blue;base=floor(plum)+R(209,19,216,396,ink)+R(217,32,200,376,gold)+P('M218 407H417L740 730H-106Z','#fca96566');cast=chair(587,347,red,1.19)+chair(780,347,plum,1.19)+A(317,432,'walk',.87,1,G(-60,-113,bag(),.75));front=G(594,332,paper('CONTO'),.43,12)}
if(id===4&&n===7)object(R(-180,-72,360,144,iv,13)+T(0,-18,'Estou tendo o pensamento',pine,18)+T(0,12,'de que vão achar meu',pine,18)+T(0,42,'conto infantil.',pine,18),wine,0)
if(id===4&&n===11){object(G(-93,0,paper('O SAPATO'),.8)+G(67,16,P('M-69 -8Q-31 1-16-45L12-42Q24-4 68 9Q99 17 75 41H-69Z',red)+R(-75,37,157,14,iv,6)+L('M8-18l18-14M18-6l18-13',gold,4)),pine)}
if(id===5&&n===0){sky=ink;base=wave(450,238,2.45)+beam(486,rose);cast=A(434,464,'think',1.19);front=G(419,160,L('M-62 1V-16Q0-112 61-16V0',och,14)+R(-67,-13,32,64,red,10)+R(44,-11,28,48,red,10))+G(470,410,piano,1.78)+R(211,454,16,114,ink)+R(692,454,16,114,ink)}
if(id===5&&n===end)diagram([['Resignação','“Sou ruim”'],['Evitação','“Vou faltar”'],['Hipercompensação','“E os erros','de vocês?”']])
if(id===6&&n===0){cast=A(311,440,'carry',1,1,G(74,-146,R(-60,-18,120,37,red,8)+R(-54,-19,108,16,gold,6)+rep(6,i=>C(-41+i*16,-14,5,och))+R(-67,-6,134,6,wood,3)+L('M-32-27q-8-6 0-18M0-25q7-7 0-20M32-27q-8-7 0-18','#ffefc5aa',3)));front=chair(603,348,plum)+G(601,297,frameArt(0,0),.5)}
if(id===6&&n===9){solo();sky=wine;base=floor(plum)+beam(442,iv);cast=chair(448,352,red,1.2)+G(445,292,frameArt(0,0),.64);front=G(590,445,bookpile,.8)}
if(id===7&&n===11){solo();sky=plum;base=L('M198 357L442 194L693 357',gold,5);cast=G(197,340,cell('PAI'),.94,-10)+G(698,340,cell('MÃE'),.94,10)+A(442,429,'think',1.07)}
if(id===8&&n===0){cast=G(459,338,bag(),1.67,14);front='';focus(458,330,531,296)}
if(id===8&&n===end)object(R(-172,-92,344,42,wood,5)+rep(3,i=>G(-113+i*114,-64,L('M0-12V28q14 19 19-4',gold,8)+G(0,83,bag([och,wine,pine][i]),.92))),blue,0)
if(id===9&&(n===3||n===8)){
 const left=n===3?A(287,438,'walk',.93):B(287,438,'walk',.93,1);
 const rightActor=n===3?B(624,438,'walk',.93):A(624,438,'walk',.93,-1);
 cast=fx('swapL',left)+fx('swapR',rightActor);
 front=L('M306 133Q451 36 588 133l-24 -39M588 133l-52 -1',gold,7)
}
if(id===10&&n===0){cast=A(441,456,'hug',.87);front=rep(3,i=>G(217+i*228,139+i%2*9,fx('reveal step'+i,R(-99,-23,198,45,iv,22)+T(0,6,['Quer carona?','Tem uma vaga!','E um curso?'][i],plum,18))))}
if(id===11&&n===0){sky='#a95754';base=floor(plum)+beam(447,iv);cast=A(452,448,'hug',.89);front=rep(4,i=>G(201+i*166,118+i%2*17,fx('reveal step'+i,R(-78,-28,156,56,iv,22)+T(0,5,['Tudo bem!','Relaxa…','Já passou.','Acontece!'][i],wine,19))))}
if(id===11&&(n===8||n===end)){cast=group(5);front=G(454,427,envelope,.46,-12)+crowd(549,6,148)}
if(id===12&&n===0){cast=A(349,435,'phone',1,1,phone)+B(765,432,'carry',.78,-1,folder);front+=G(618,231,R(-67,-15,134,30,wine,6)+T(0,6,'CANCELADO',iv,14));focus(474,272,881,428)}
if(id===12&&n===end){cast=group(5)+A(473,468,'read',.99,1,note);front=G(660,293,sign(0,0,'REUNIÃO • 19h'),.84)}
if(id===13&&n===0){cast=A(344,444,'dribble',.91,1,'',3)+B(655,421,'phone',.93,-1,phone)}
if(id===13&&n===3){object(R(-151,-100,302,202,iv,9)+T(0,-62,'COR DOS BANCOS',ink,18)+rep(3,i=>G(i*90-90,15,R(-35,-30,70,46,[pine,och,red][i],4)+R(-39,20,78,13,wood)+L('M-29 34v18M29 34v18',plum,6))),pine,0)}
if(id===14&&n===0){cast=A(375,425,'read',1.08,1,note);front=G(508,247,mic,1)+R(144,368,620,158,ink,12)+rep(13,i=>R(178+i*45,397,6,69,blue)+R(170+i*45,403+i%4*13,22,11,i%3?iv:red,2))}
if(id===14&&n===10)diagram([['Uma','publicação'],['Três pessoas','repetem'],['Parece haver','consenso']])
if(id===15&&n===0){cast=chair(321,334,wine,1.02)+A(320,446,'read',1.05,1,note,0,'seated');front=G(626,322,paper('RESULTADOS'),1.13,9)}
if(id===16&&n===0){cast=A(420,441,'carry',1.05,1,G(61,-164,bookpile,.82));front=R(132,368,641,124,ink)+rep(8,i=>C(177+i*79,408,25,blue))+G(279,335,bookpile,.86)+G(626,344,bookpile,.89)}
if(id===17&&n===0){sky='#8ab2ac';base=floor('#875052')+R(173,119,549,265,iv)+P('M106 128L450 18L791 128Z',red)+sign(451,144,'ESCOLA')+rep(4,i=>R(201+i*132,194,92,142,blue))+tree(135,418)+tree(781,414);cast=A(363,441,'carry',.97,1,folder)+A(552,438,'arrival',.94,1,'',3);front=''}
if(id===17&&n===end)diagram([['Pergunta','da escola'],['Informação','necessária'],['Privacidade','preservada']])
if(id===10&&n===1){cast=B(560,442,'phone',1,-1,phone);base=floor(pine)+windowArt(433,152);front='';close(422,549)}
if(id===10&&n===2)front=''
if(id===9&&n>=4&&n<=7&&speech(n)){mode=right(n)?'l':'r';cast=n===4?B(281,439,'carry',.94,1,folder):A(632,439,n===5?'point':'think',.96,-1)}
if(id===14&&n===8)cast=''

if(id===0&&n===23) {sky='#694658';base=home()+chair(320,340,plum,.96)+chair(630,340,plum,.98);cast=B(631,447,'sit',.95,-1)+A(320,443,'talk',1,1,'',0,'seated');front=''}
if(id===1&&n>=9&&n!==10){front='';cast=cast.replace('translate(485 366)','translate(460 366)')}
if(id===8&&n===8)front=G(213,179,bag(och),.52)
if(id===15&&n===5){base=floor('#483552')+frameArt(180,130,.81)+lamp(743,410)+plant(530,378,.94);cast=B(590,443,n===5?'talk':'think',1.02);front='';close(300,584,246)}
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



// Objetos e enquadramentos que situam a conversa.

if(id===1&&n===8){front=R(-2000,419,2340,35,wood)+R(280,366,27,146,plum)}
if(id===2&&n===5){object(paper('PLANTA')+G(0,22,ruler,1,24)+P('M74-94L47-64H74Z',och),blue)}
if(id===3&&n===3){cast=A(233,440,'rest',.87)+B(488,432,'point',.94);front=lectern(459,307)+crowd(530,10)}
if(id===4&&n===5){object(G(0,0,paper('O SAPATO'),1.18)+G(0,-25,R(-130,-20,260,40,gold,5)+T(0,5,'Vão achar infantil.',ink,16))+G(115,0,pen,.87,-70),pine,4)}
if(id===5&&(n===6||n===7)){
 sky=n===6?'#865065':'#412f50';base=n===6?home():base;
 cast=n===6?A(348,447,'phone',1,1,phone):B(593,441,'phone',1,-1,phone);
 front='';close(348,593,248,378);
}
if(id===5&&n===8){object(paper('ENSAIO')+G(0,2,R(-122,-27,244,54,iv,5)+T(0,-3,'Erros de guitarra',wine,17)+T(0,17,'1ª e 2ª estrofes',ink,13))+G(102,24,pen,.71,-61),plum,2)}
if(id===6&&n===6){cast=A(284,434,'think',.94);front=G(391,319,paper('RECEITA'),.39,9)}
if(id===7&&n===3){object(G(-79,0,cell('PAI',wine),1,-6)+G(79,0,cell('MÃE'),1,6)+G(0,22,R(-126,-18,252,36,iv,8)+T(0,5,'Lara muda os recados',plum,15)),plum,0)}
if(id===8&&n===8){base+=G(269,169,R(-54,-30,119,12,wood,3)+rep(2,i=>G(i*49-25,-25,L('M0 0v18q7 13 14 0',gold,5))),1);front=G(212,177,bag(och),.55)+G(291,170,bag(wine),.47)}
if(id===10&&n===8){cast=A(345,443,'talk',.98)+B(592,434,'think',.93);front=''}
if(id===10&&n===11){base=floor(blue)+windowArt(445,176);cast=A(320,443,'talk',.98)+B(578,434,'think',.93)}
if(id===11&&n===8){cast=A(338,440,'read',.97,1,note)+B(567,438,'point',.93);front=crowd(551,6,150)}
if(id===13&&n===7){front+=sign(660,331,'3 PROPOSTAS',pine)}
if(id===14&&n===4){object(R(-173,-91,346,182,ink,15)+T(0,-50,'1 POSTAGEM',gold,17)+rep(3,i=>G((i-1)*101,36,wave(0,0,.24)+L('M0-30V-43L'+((1-i)*101)+' -67',mint,3))),blue,0)}
if(id===15&&n===4){object(G(-85,0,paper('DE OUVIDO'),.96)+G(84,0,paper('COM LISTA'),.96)+rep(4,i=>G(34,i*24-27,L('M0 0l5 6 10-13',pine,4))),plum,0)}
if(id===15&&n===8){base=home();front='';cast=A(292,437,'think',.99);close(292,590,244)}
if(id===16&&n===0){front+=G(466,351,sign(0,0,'SELEÇÃO',pine),1)}
if(id===16&&n===8){object(paper('TURNO')+R(-131,-11,262,42,gold,4)+T(0,16,'Duas faltas na equipe',ink,16)+G(98,33,pen,.7,-61),pine,0)}
if(id===17&&n===8)focus(453,302,665,391)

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
const stageSet=id===9||id===3&&!n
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
[hidden]{display:none!important}section{position:absolute;inset:0;overflow:auto;background:radial-gradient(circle at 88% 12%,#a15854,transparent 44%),linear-gradient(140deg,#60314b,#211931);display:flex;padding:24px 5%}nav{width:min(900px,100%);margin:auto}nav>button{float:right}nav strong{font-size:13px;letter-spacing:1.6px;text-transform:uppercase;color:#ffcf9c}h1{font:normal clamp(34px,6vw,70px) Georgia;margin:16px 0 28px}ol{display:grid;gap:14px;padding:0;list-style:none}li button{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:4px 20px;text-align:left;width:100%;height:auto;padding:22px;background:#fff1db;color:#392338;border-radius:18px;transition:transform .22s}li button:hover{transform:translateY(-2px)}li u{grid-row:1/3;font:italic 28px Georgia;text-decoration:none;color:#aa544d}li sup{font-size:14px;color:#853f45}li h2{grid-column:2;font:normal clamp(20px,3.2vw,32px) Georgia;margin:0}li mark{background:none;color:#863a41;grid-row:1/3;grid-column:3;font-size:25px}header label{max-width:84%}header button{flex:none}@media(max-width:540px){li button{padding:18px 12px;gap:5px 12px}li sup{font-size:12px}nav strong{display:block;max-width:75%}header label{letter-spacing:.5px}}@media(prefers-reduced-motion:no-preference){.float{animation:bob 4s ease-in-out infinite alternate}.rain{animation:drop 1s linear infinite}.bounce{animation:bounce .9s ease-in infinite alternate}.pop{animation:pop .55s ease-out}}@keyframes bob{to{transform:translateY(-7px)}}@keyframes drop{to{transform:translate(-22px,78px)}}@keyframes bounce{from{transform:translateY(-31px)}}@keyframes pop{from{transform:scale(.9)}}@media(prefers-reduced-motion:no-preference){.buzz{animation:buzz .25s 3}.reveal{animation:appear .45s both}.step1{animation-delay:.15s}.step2{animation-delay:.3s}.step3{animation-delay:.45s}.pass{animation:pass 1.85s ease-in-out both}.swapL{animation:cross 1.15s ease-in-out both}.swapR{animation:crossR 1.15s ease-in-out both}}@keyframes buzz{50%{transform:translateX(5px)}}@keyframes appear{from{opacity:0;transform:translateY(20px)}}@keyframes pass{from{transform:translateX(-1400px)}to{transform:translateX(1700px)}}@keyframes cross{50%{transform:translate(168px,-34px)}to{transform:translateX(337px)}}@keyframes crossR{50%{transform:translate(-168px,22px)}to{transform:translateX(-337px)}}li u{position:relative;width:clamp(78px,15vw,174px);aspect-ratio:1.65;overflow:hidden;border-radius:10px;background:#48243a}li u svg *{animation:none!important}li u .pass{display:none}li button{padding:12px 20px 12px 12px}li sup{align-self:end}li h2{align-self:start}@media(max-width:540px){li button{gap:6px 10px;padding:12px}li u{width:77px;aspect-ratio:1}li h2{font-size:19px}li mark{font-size:17px}li sup{font-size:11px}}@media(max-width:365px){li mark{display:none}li button{grid-template-columns:auto 1fr}}@media(prefers-reduced-motion:reduce){.pass{display:none}}figure .speaker0 [data-person]:not([data-person="0"]),figure .speaker1 [data-person]:not([data-person="1"]){display:none}article b{line-height:1.18}article p{text-wrap:pretty}article.intro b{line-height:1.08}article:not([data-side]) b{text-wrap:balance}
@media(max-width:540px){article.top,article,article.r{top:max(70px,env(safe-area-inset-top));padding:16px}article.intro b{font-size:25px}article p{font-size:clamp(16px,4.58vw,20px);line-height:1.38}article small{font-size:12px}header label{line-height:1.3;max-width:calc(100% - 60px)}}
@media(max-height:520px){article:not(.top){top:50%}article.top{top:61px;padding:10px 15px}article.intro b{font-size:20px}article p{font-size:15px;line-height:1.23}article small{margin-top:3px}}
@media(prefers-reduced-motion:reduce){.swapL{transform:translateX(337px)}.swapR{transform:translateX(-337px)}}
</style><dialog aria-label="Conceitos em cena"><main><header><label></label><button aria-label="Fechar história">×</button></header><figure></figure><article aria-live="polite" aria-atomic="true"><div><b></b><p></p><small></small></div></article><footer><button aria-label="Cena anterior">←</button><aside><span></span><i><em></em></i></aside><button class="next"></button></footer></main><section><nav><button aria-label="Fechar">×</button><strong></strong><h1>Conceitos em cena</h1><ol></ol></nav></section></dialog>`;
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
q('b').textContent=caption(n,s);q('p').textContent=t;q('small').textContent=n===0?'História fictícia':!book.id&&n===pages.length-1?'Para ler mais · Freud, A dinâmica da transferência (1912).':'';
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