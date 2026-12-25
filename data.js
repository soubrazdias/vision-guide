/* Conteúdo: resumido em palavras próprias a partir de "Abra seus olhos", de Tatiana Gebrael.
   min = minutos do livro (tb = como o livro diz; tb começando em "Sem tempo" = duração sugerida pelo app).
   p = período: 0 manhã, 1 ao longo do dia, 2 noite. g = passos [peso, texto]. cy = ciclo [segundos, texto]. */
const EX={
palming:{n:'Palming',s:'Descanso no escuro total',p:2,min:6,tb:'6 minutos, de 1 a 3 vezes por dia',pil:'Relaxamento',
 pq:'Aquece a região e dá aos olhos escuridão completa para descansar. É o exercício que a autora considera a base de tudo.',
 g:[[1,'Esfregue as palmas das mãos até ficarem quentes.'],[1,'Feche os olhos. Faça conchas com as mãos e cubra os olhos, cruzando os dedos na testa.'],[2,'Apoie os cotovelos. Solte os ombros e respire fundo.'],[5,'Procure o escuro mais completo que conseguir. Continue respirando devagar.'],[1,'Últimos instantes. Aproveite o descanso.']],
 cu:'As mãos formam conchas: não encoste nem aperte o globo ocular.'},
massagem:{n:'Automassagem',s:'Rosto, nuca, pescoço e ombros',p:2,min:8,tb:'Sem tempo definido no livro; o app sugere 8 minutos',pil:'Relaxamento',
 pq:'Solta a tensão em volta dos olhos e leva circulação ao rosto e à cabeça.',
 g:[[1,'Aqueça as mãos, entrelace e chacoalhe os dedos.'],[1,'Deslize as mãos pelo rosto, pescoço e ombros, como quem passa um creme.'],[2,'Faça círculos na testa, acima dos olhos, com pressão agradável.'],[1,'Desça para as maçãs do rosto e a mandíbula.'],[1,'Dê beliscões leves ao longo das sobrancelhas.'],[1,'Batidinhas leves pelo rosto, sempre ao redor dos olhos, nunca sobre eles.'],[2,'Massageie o couro cabeludo, como se passasse xampu, e capriche na nuca.'],[2,'Segure a pele de trás do pescoço e vire o rosto devagar para os dois lados.'],[1,'Aperte cada ombro com a mão oposta e termine com batidinhas no peito.']],
 cu:'Nunca massageie nem bata no globo ocular.'},
compressa:{n:'Compressa',s:'Toalha úmida, fria ou morna',p:2,min:5,tb:'De 5 a 10 minutos por aplicação',pil:'Relaxamento',mat:'Toalha pequena e água gelada ou morna',
 pq:'A fria refresca e alivia. A morna relaxa a musculatura. Dá para alternar: 2 minutos de cada, de 5 a 6 vezes.',
 g:[[1,'Molhe a toalha em água gelada ou morna e torça bem.'],[1,'Feche os olhos e apoie a toalha sobre eles, sem apertar.'],[5,'Respire devagar e deixe o rosto amolecer.'],[1,'Últimos instantes antes de retirar.']],
 cu:'Teste a temperatura no pulso: morna, nunca quente. Gelo não vai direto na pele.'},
sunning:{n:'Sunning',s:'Sol nos olhos fechados',p:0,min:10,tb:'Pelo menos 10 minutos de cada vez',pil:'Claro e escuro',
 pq:'Virar o rosto alterna luz e sombra nas pálpebras e faz a pupila abrir e fechar.',
 g:[[1,'Ao ar livre, sem óculos nem lentes, vire o rosto para a luz e feche os olhos.'],[1,'Solte os ombros. Os olhos ficam fechados o tempo todo.'],[7,'Vire a cabeça devagar de um lado para o outro, sentindo a luz e a sombra.'],[1,'Vire-se de costas para o sol antes de abrir os olhos.']],
 cu:'Nunca abra os olhos em direção ao sol: isso pode queimar a retina. O livro contraindica o exercício com inflamação aguda ou no pós-operatório. O app recomenda o sol fraco do começo ou do fim do dia, embora o livro libere qualquer horário. Sem sol hoje? Pule sem culpa.'},
banho:{n:'Banho no escuro',s:'Deixe a pupila abrir',p:2,min:8,tb:'Sem tempo definido no livro; o app sugere 8 minutos',pil:'Claro e escuro',
 pq:'No escuro a pupila dilata e entram em ação os bastonetes, as células da visão noturna.',
 g:[[1,'Deixe toalha e sabonete à mão e apague as luzes do banheiro.'],[1,'No começo parece tudo preto. Espere, sem forçar.'],[5,'Repare nas formas que vão surgindo enquanto toma banho.'],[1,'Termine com calma e acenda a luz só ao sair.']],
 cu:'Risco de escorregar: use tapete antiderrapante e uma luz bem fraca se precisar. Pule se tiver problema de equilíbrio.'},
longe:{n:'Olhar longe',s:'Contemple a mais de 40 metros',p:1,min:5,tb:'De 5 a 10 minutos por dia, de uma vez ou picado',pil:'Longe e perto',
 pq:'Quem passa o dia em telas quase não olha longe. Aqui o foco relaxa na distância.',
 g:[[1,'Vá a uma janela ou área aberta e escolha um ponto a mais de 40 metros.'],[3,'Percorra a paisagem com calma. Pisque com frequência.'],[3,'Se estiver borrado, tudo bem. Observe sem apertar os olhos.'],[2,'Procure algo novo na cena: uma cor, um contorno, um movimento.']],
 cu:'Vale também à noite. Não olhe para o sol.'},
longeperto:{n:'Longe-perto',s:'Alterne o foco a cada 5 segundos',p:1,min:2,tb:'5 segundos em cada ponto, de 5 a 10 repetições',pil:'Longe e perto',
 pq:'Alternar a distância faz o cristalino trabalhar nos dois sentidos.',
 cy:[[5,'Perto: olhe a palma da mão, a 30 centímetros.','Perto'],[5,'Longe: olhe o ponto mais distante que puder.','Longe']],pre:'Fique diante de uma janela e erga a palma da mão a uns 30 cm dos olhos.'},
detalhes:{n:'Olhar os detalhes',s:'Percorra uma imagem com calma',p:1,min:3,tb:'Sem tempo definido no livro; o app sugere 3 minutos',pil:'Visão central',mat:'Uma flor, foto ou objeto cheio de detalhes',
 pq:'Observar o miúdo usa a mácula, a região da retina que cuida de detalhes e cores.',
 g:[[1,'Escolha uma flor, foto ou objeto cheio de detalhes.'],[3,'Siga o contorno com os olhos, parte por parte. Pisque.'],[3,'Agora as cores: onde são mais claras, onde escurecem?'],[2,'Encontre três detalhes que você não tinha notado.']]},
cartao:{n:'Cartão preto',s:'Acorde a visão periférica',p:1,min:8,tb:'De 8 a 10 minutos',pil:'Visão periférica',mat:'Cartão preto de 10 × 4 cm e fita crepe',
 pq:'Com o centro tapado, o cérebro passa a dar atenção às laterais do campo de visão.',
 g:[[1,'Cole o cartão na horizontal entre as sobrancelhas, com uma bolinha de fita crepe.'],[3,'Olhe para a frente, sem virar os olhos. Balance as mãos ao lado da cabeça.'],[2,'Descanse os braços e gire o corpo de um lado para o outro, ainda olhando para a frente.'],[3,'Volte às mãos. Pisque, respire e leve como uma dança.']],
 cu:'Faça em um espaço livre de móveis e degraus. Não ande pela casa com o cartão.'},
tampao:{n:'Tampão e bolinha',s:'Estimule o olho mais fraco',p:0,min:15,tb:'Pelo menos 15 minutos por dia',pil:'Equilíbrio dos dois olhos',mat:'Tampão (ou cartão de 10 × 4 cm na diagonal) e bola de tênis',
 pq:'Cobrir o olho mais forte dá ao mais fraco a chance de assumir o trabalho, de modo leve.',
 g:[[1,'Cubra o olho mais forte com o tampão, sem apertar.'],[4,'Jogue a bolinha de uma mão para a outra, ou contra a parede.'],[4,'Varie: bata uma palma antes de pegar. Se cair, ria e continue.'],[4,'Se preferir, faça algo leve em casa, como regar plantas ou tomar café.'],[1,'Tire o tampão devagar e pisque.']],
 cu:'Nada de leitura, TV, computador, escada ou direção com o tampão. Se você tem estrabismo, visão dupla ou ambliopia, fale antes com o oftalmologista.'},
melissa:{n:'Melissa',s:'Coordenação entre olhos e corpo',p:0,min:8,tb:'8 minutos em média',pil:'Equilíbrio dos dois olhos',mat:'Cartão preto de 14 × 4 cm, fita crepe e bola de tênis',
 pq:'Com o cartão no meio do rosto, cada olho vê a bolinha só do seu lado.',
 g:[[1,'Prenda o cartão na vertical, com fita na testa e no queixo.'],[4,'Jogue a bolinha de uma mão para a outra, em arco por cima da cabeça.'],[3,'Acompanhe a bola com os olhos, com o pescoço solto.'],[2,'Difícil? Passe a bolinha de mão em mão. Fácil? Bata uma palma no meio.']],
 cu:'Faça parado, em um espaço livre.'},
balanco:{n:'Balanço longo',s:'Gire o corpo seguindo o dedo',p:1,min:4,tb:'Sem tempo definido no livro; o app sugere 4 minutos',pil:'Central e periférica',
 pq:'O olhar fica no dedo enquanto o fundo passa: visão central e periférica juntas.',
 g:[[1,'Em pé, erga um dedo na frente dos olhos.'],[3,'Gire o corpo inteiro de um lado para o outro, com os pés soltos, olhando só para o dedo.'],[1,'Repare: o fundo parece correr para o lado contrário. Pisque.'],[3,'Troque de braço e continue no mesmo ritmo.']],
 cu:'Se sentir tontura, pare e olhe para um ponto fixo.'},
movimento:{n:'Soltar o corpo',s:'Braços, costelas e circulação',p:0,min:3,tb:'Sem tempo definido no livro; o app sugere 3 minutos',pil:'Circulação',
 pq:'Para a autora, corpo aquecido é sangue chegando à cabeça e aos olhos.',
 g:[[2,'Balance os braços para cima e para baixo, abrindo e fechando.'],[2,'Sinta as costelas se moverem como uma sanfona. Deixe o ar entrar e sair.'],[1,'Bata os pés no chão e esfregue as mãos até aquecer.']]},
leitura:{n:'Técnica de leitura',s:'Letra por letra, sem óculos',p:1,min:8,tb:'Cerca de 5 rodadas; o app sugere 8 minutos',pil:'Exercício extra',mat:'Uma folha com letras de vários tamanhos (há uma em Progresso › Avaliação)',
 pq:'Ler letra por letra evita que o olhar congele e treina o foco de perto.',
 g:[[1,'Segure a folha a dois palmos dos olhos e escolha um parágrafo confortável.'],[2,'Vire a folha de ponta-cabeça e passe os olhos letra por letra. Pisque.'],[2,'Desvire e leia de novo, uma letra de cada vez.'],[2,'Escolha uma letra. Pisque 5 vezes olhando para ela e 5 vezes olhando longe. Repita.'],[2,'Encoste a folha no nariz e tente ler um trecho. Depois volte à distância normal.'],[1,'Compare: as letras parecem mais escuras?']],
 cu:'Pare se tiver dor, enjoo ou visão dupla.'},
jarro:{n:'Respiração do jarro',s:'Encha de baixo para cima',p:0,min:2,tb:'Pelo menos 10 repetições',pil:'Respiração',
 pq:'Prepara o corpo para relaxar. Pense no tronco como um jarro que se enche de água.',
 cy:[[6,'Inspire pelo nariz: primeiro a barriga, depois o peito.','Inspire'],[6,'Solte: primeiro o peito, depois a barriga.','Solte']],pre:'Sente-se com conforto e solte os ombros.'}
};
const FASES=[{n:'Relaxar',d:'dias 1 a 7',a:1,b:7,t:'Três exercícios por dia, só relaxamento: é por onde a autora manda começar.'},{n:'Fortalecer',d:'dias 8 a 21',a:8,b:21,t:'Entram sol, foco longe-perto e o trabalho com detalhes.'},{n:'Equilibrar',d:'dias 22 a 45',a:22,b:45,t:'Visão periférica, equilíbrio entre os dois olhos e leitura.'}];
const R1=['massagem','sunning','compressa'];
const R2=[['massagem','detalhes'],['balanco','compressa'],['jarro','banho'],['detalhes','massagem'],['movimento','compressa'],['balanco','detalhes'],['massagem','banho']];
const R3=[['tampao','massagem'],['cartao','compressa','balanco'],['melissa','detalhes','banho'],['tampao','jarro','leitura'],['cartao','massagem'],['melissa','leitura','compressa'],['movimento','balanco','detalhes','banho']];
const TODOS=Object.keys(EX);
const PERG=['Rotina estressante','Cansaço nos olhos','Cansaço no corpo','Olhos secos','Uso de colírio lubrificante','Sensibilidade à luz','Necessidade de óculos de sol','Cores desbotadas','Visão embaçada','Frequência de dor de cabeça','Intensidade da dor de cabeça','Frequência de dor nos olhos','Intensidade da dor nos olhos','Dificuldade com o sono','Desânimo ao começar o dia','Desânimo ao fim do dia','Visão dupla com os dois olhos','Visão dupla em um olho só','Moscas volantes','Halos ao redor das luzes','Dificuldade para ver à noite','Coceira ou irritação'];
const TXT=[[30,'O dia começa claro na praia.'],[24,'Um barco azul cruza a baía sem pressa.'],[19,'Na feira, as laranjas formam pequenas montanhas.'],[15.500,'O vento vira as páginas do jornal esquecido no banco.'],[12.500,'Do alto do morro dá para contar as janelas acesas da cidade.'],[10,'A menina segue a trilha das formigas até a raiz da mangueira velha.'],[8,'Entre as pedras da calçada nasceu uma flor amarela que quase ninguém percebeu.'],[6,'O relojoeiro ajusta a última engrenagem e escuta, satisfeito, o tique-taque recomeçar.']];
