import { c, defineDomain } from "./builder";

export const GRACA = defineDomain("graca", [
  c(1, "Talento", 0, "Dissimulação", `
Gaste 1 Ponto de Esperança para receber vantagem em um teste para enganar ou fazer alguém acreditar em uma mentira que você contar.`),
  c(1, "Feitiço", 0, "Enfeitiçar", `
Faça um teste de conjuração contra um alvo próximo. Em um sucesso, ele fica temporariamente Enfeitiçado. Enquanto estiver Enfeitiçado, a atenção dele se fixa em você. O campo de visão dele se estreita e todos os sons além da sua voz são abafados. Uma vez por descanso, você pode marcar 1 Ponto de Fadiga para forçar o alvo a marcar 1 PF também.`),
  c(1, "Talento", 1, "Palavras Inspiradoras", `
Suas palavras são imbuídas de poder. Após um descanso longo, coloque um número de marcadores igual à sua Presença nesta carta. Ao falar com um aliado, você pode gastar um marcador desta carta para dar a ele um benefício dentre os seguintes:
- Seu aliado recupera 1 PF;
- Seu aliado recupera 1 PV;
- Seu aliado recebe 1 Ponto de Esperança.
Após um descanso longo, marcadores não utilizados são perdidos.`),
  c(2, "Talento", 2, "Insolência", `
Ao insultar ou provocar um alvo distante, faça um teste de Presença contra ele. Uma vez por descanso, em um sucesso, role um número de d4 igual à sua Proficiência. O alvo deve marcar um número de Pontos de Fadiga igual ao maior resultado obtido.`),
  c(2, "Feitiço", 1, "Não Minta para Mim", `
Faça um teste de conjuração contra um alvo muito próximo. Em um sucesso, ele não pode mentir para você enquanto estiver em alcance próximo, porém não é obrigado a falar. Se você fizer uma pergunta e ele se recusar a responder, ele deve marcar 1 Ponto de Fadiga e o efeito termina. O alvo em geral não está ciente de que este feitiço foi conjurado sobre ele até que fale uma verdade contra sua vontade.`),
  c(3, "Feitiço", 1, "Invisibilidade", `
Faça um teste de conjuração (10). Em um sucesso, marque 1 Ponto de Fadiga e deixe você ou um aliado corpo a corpo Invisível. Uma criatura Invisível só pode ser vista por meios mágicos e testes de ataque contra ela são feitos com desvantagem. Coloque um número de marcadores igual ao seu atributo de conjuração nesta carta. Quando a criatura Invisível faz uma ação, gaste um marcador desta carta. Após o término da ação que consumiu o último marcador, o efeito termina.
Você pode manter apenas uma criatura sob efeito de Invisibilidade por vez.`),
  c(3, "Feitiço", 1, "Lampejo Hipnótico", `
Faça um teste de conjuração contra todos os adversários próximos na sua frente. Uma vez por descanso, em um sucesso, você cria lampejos ilusórios de cores e luzes que deixam os alvos atingidos temporariamente Atordoados e os força a marcar 1 PF. Enquanto estiverem Atordoados, os alvos não podem usar reações e não podem fazer quaisquer outras ações até que se recuperem desta condição.`),
  c(4, "Feitiço", 1, "Espionar", `
Escolha um alvo muito distante. Você pode ver e ouvir pelos olhos e ouvidos dele. Você pode escolher entre usar seus próprios sentidos ou os do alvo à vontade até seu próximo descanso ou até conjurar outro feitiço.`),
  c(4, "Talento", 1, "Palavras Tranquilizantes", `
Durante um descanso curto, ao passar um tempo amparando outro personagem por meio do movimento de repouso Tratar Ferimentos, recupere 1 Ponto de Vida adicional desse personagem. Ao fazer isso, você também recupera 2 Pontos de Vida.`),
  c(5, "Feitiço", 1, "Palavras de Discórdia", `
Sussurre palavras de discórdia para um adversário corpo a corpo e faça um teste de conjuração (13). Em um sucesso, o alvo deve marcar 1 Ponto de Fadiga e atacar outro adversário em vez de você ou de seus aliados.
Após concluir o ataque, o alvo percebe o que aconteceu. Na próxima vez que conjurar Palavras de Discórdia sobre ele, você sofre uma penalidade de −5 no teste de conjuração.`),
  c(5, "Feitiço", 2, "Sondar Pensamentos", `
Você pode espionar a mente dos outros. Gaste 1 Ponto de Esperança para ler os pensamentos vagos e superficiais de um alvo distante. Faça um teste de conjuração contra o alvo para sondar pensamentos profundos e escondidos.
Se rolar com Medo, a critério do mestre, o alvo pode perceber que você está lendo a mente dele.`),
  c(6, "Talento", 2, "Jamais Esquecido", `
Ao marcar 1 ou mais Pontos de Vida devido a um ataque, você pode marcar 1 Ponto de Fadiga para colocar um número de marcadores nesta carta igual ao número de PV marcados. Para cada marcador nesta carta, você recebe um bônus de +5 na rolagem de dano do próximo ataque que acertar. Em seguida, zere todos os marcadores.`),
  c(6, "Feitiço", 0, "Partilhar o Fardo", `
Uma vez por descanso, absorva a Fadiga de uma criatura corpo a corpo voluntária. O alvo descreve quais conhecimentos ou emoções particulares são transferidos da mente dele para a sua. Transfira qualquer número de PF do alvo para você e em seguida receba 1 Ponto de Esperança para cada PF transferido.`),
  c(7, "Talento", 1, "Carisma Infinito", `
Após fazer um teste para obter favores, mentir ou persuadir, você pode gastar 1 Ponto de Esperança para rolar novamente seu Dado de Esperança ou Medo.`),
  c(7, "Talento", 2, "Dom da Graça", `
Se 4 ou mais cartas de domínio na sua mão pertencerem ao domínio da Graça, receba os seguintes benefícios:
- Você pode marcar 1 PA em vez de 1 PF;
- Quando fizer com que um alvo marque PV, você pode forçá-lo a marcar um número equivalente de PF em vez disso.`),
  c(8, "Feitiço", 3, "Enfeitiçar em Massa", `
Faça um teste de conjuração contra todos os alvos distantes. Alvos atingidos ficam temporariamente Enfeitiçados. Enquanto um alvo estiver Enfeitiçado, a atenção dele se fixa em você. O campo de visão dele se estreita e todos os sons além da sua voz são abafados. Marque 1 Ponto de Fadiga para forçar todos os Enfeitiçados a marcarem 1 PF, encerrando este feitiço.`),
  c(8, "Feitiço", 0, "Projeção Astral", `
Uma vez por descanso longo, marque 1 Ponto de Fadiga para projetar uma cópia de si mesmo que pode aparecer em qualquer lugar no qual você já tenha estado anteriormente.
Você pode ver e ouvir através da projeção e pode afetar o mundo como se você estivesse no lugar dela. Uma criatura que investigue a projeção pode discernir sua origem mágica. Esse efeito dura até seu próximo descanso ou até a sua projeção sofrer qualquer dano.`),
  c(9, "Feitiço", 3, "Imitador", `
Uma vez por descanso longo, esta carta pode imitar as habilidades de outra carta de domínio de 8º nível ou menor na mão de outro jogador. Gaste uma quantidade de Esperança igual à metade do nível da carta para ter acesso à habilidade. A cópia permanece até seu próximo descanso ou até o outro jogador colocar a carta original na reserva.`),
  c(9, "Talento", 0, "Mestre do Ofício", `
Receba um bônus permanente de +2 em duas de suas Experiências, ou +3 em apenas uma. Em seguida, coloque esta carta na sua reserva permanentemente.`),
  c(10, "Feitiço", 1, "Em Dobro", `
Quando um aliado próximo causa dano a um adversário, você pode fazer um teste de conjuração contra esse mesmo alvo. Em um sucesso, você causa o mesmo dano que seu aliado causou. Se você rolar com Medo, coloque esta carta na reserva.`),
  c(10, "Talento", 1, "Notoriedade", `
As pessoas sabem quem você é e o que já fez; por isso, o tratam de forma diferente. Ao se aproveitar de sua notoriedade para conseguir o que quer, você pode marcar 1 Ponto de Fadiga antes do teste para receber um bônus de +10 no resultado. Onde quer que vá, você obtém comida e bebida grátis, e o preço das mercadorias que você compra diminui em uma bolsa de ouro (até o mínimo de um punhado).
Esta carta não conta para o limite de 5 cartas de domínio na sua mão e não pode ser colocada na reserva.`, { noLimit: true }),
]);
