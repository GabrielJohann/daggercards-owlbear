import { c, defineDomain } from "./builder";

export const MEIA_NOITE = defineDomain("meia-noite", [
  c(1, "Feitiço", 1, "Chuva de Lâminas", `
Gaste 1 Ponto de Esperança para fazer um teste de conjuração e arremessar lâminas mágicas contra todos os alvos muito próximos. Alvos atingidos sofrem d8+2 de dano mágico com sua Proficiência.
Se um alvo atingido estiver Vulnerável, ele sofre 1d8 de dano adicional.`),
  c(1, "Talento", 0, "Delinquente", `
Você tem vantagem em testes para arrombar fechaduras não mágicas, desarmar armadilhas não mágicas ou roubar itens de um alvo (seja por meio da furtividade ou da força).`),
  c(1, "Feitiço", 0, "Disfarce Inquietante", `
Quando tem alguns minutos para se preparar, você pode marcar 1 Ponto de Fadiga para tomar a forma de qualquer humanoide que você possa ver com clareza em sua mente. Enquanto estiver disfarçado dessa forma, você tem vantagem em testes de Presença para evitar ser descoberto.
Coloque um número de marcadores igual ao seu atributo de conjuração nesta carta. Quando fizer uma ação enquanto estiver disfarçado, gaste um marcador. Após a ação que consumiu o último marcador, o efeito termina.`),
  c(2, "Feitiço", 1, "Espírito da Meia-noite", `
Gaste 1 Ponto de Esperança para invocar um espírito de tamanho humanoide que pode se mover ou carregar coisas para você até seu próximo descanso.
Você também pode mandá-lo atacar um adversário. Ao fazer isso, faça um teste de conjuração contra um alvo muito distante. Em um sucesso, o espírito se move até ficar corpo a corpo ao alvo. Role um número de d6 igual ao seu atributo de conjuração e cause o resultado deles como dano mágico ao alvo. O espírito então se dissipa. Você pode ter apenas um espírito por vez.`),
  c(2, "Feitiço", 0, "Sombra Traiçoeira", `
Faça um teste de conjuração contra todos os adversários muito próximos. Alvos atingidos ficam temporariamente Imobilizados pela própria sombra no lugar em que estão.`),
  c(3, "Talento", 1, "Estrangulamento", `
Quando se posiciona atrás de uma criatura de tamanho similar ao seu, você pode marcar 1 Ponto de Fadiga para estrangulá-la, deixando-a temporariamente Vulnerável.
Quando uma criatura ataca um alvo Vulnerável dessa forma, ela causa 2d6 de dano adicional.`),
  c(3, "Feitiço", 1, "Véu da Noite", `
Faça um teste de conjuração (13). Em um sucesso, você pode criar uma cortina de escuridão entre dois pontos em alcance distante. Apenas você pode enxergar através dessa escuridão. Você é considerado Escondido para adversários no outro lado da cortina e tem vantagem em testes de ataque feitos através da escuridão. A cortina dura até você conjurar outro feitiço.`),
  c(4, "Feitiço", 1, "Glifo do Ocaso", `
Faça um teste de conjuração contra um alvo muito próximo. Em um sucesso, gaste 1 Ponto de Esperança para conjurar um glifo sombrio sobre ele. O glifo expõe os pontos fracos do alvo, reduzindo temporariamente sua Dificuldade em um valor igual ao seu Conhecimento (mínimo de 1).`),
  c(4, "Talento", 0, "Mestre da Furtividade", `
Ao rolar com Medo enquanto tenta se mover por uma área perigosa sem ser percebido, você pode marcar 1 PF para rolar com Esperança em vez disso.
Se um aliado próximo também estiver tentando se mover sem ser percebido e rolar com Medo, você pode marcar 1 PF para mudar o resultado e fazê-lo rolar com Esperança.`),
  c(5, "Feitiço", 2, "Recuo Espectral", `
Gaste 1 Ponto de Esperança para ativar Recuo Espectral no local onde você está. Gaste mais 1 Ponto de Esperança a qualquer momento antes de seu próximo descanso para desaparecer da sua localização atual e reaparecer no local onde estava quando ativou Recuo Espectral. Depois que você reaparecer, este feitiço termina.`),
  c(5, "Feitiço", 1, "Silêncio", `
Faça um teste de conjuração contra um alvo próximo. Em um sucesso, gaste 1 Ponto de Esperança para conjurar um efeito mágico supressor sobre o alvo. Esse efeito afeta tudo em alcance muito próximo do alvo e o acompanha quando ele se move.
O alvo, e tudo mais na área afetada, fica Silenciado. Enquanto estiver Silenciado, o alvo não pode fazer barulho ou conjurar feitiços. Essa condição dura até o mestre gastar 1 Ponto de Medo no turno dele para encerrá-la, até você conjurar Silêncio novamente ou até você sofrer dano maior.`),
  c(6, "Feitiço", 0, "Disfarce em Massa", `
Quando tem alguns minutos de silêncio para se concentrar, você pode marcar 1 Ponto de Fadiga para alterar a aparência de todas as criaturas Próximas voluntárias. As novas formas devem ter estrutura corporal e tamanho semelhantes e podem ser de alguém que você já tenha visto ou uma criação sua. Uma criatura disfarçada dessa forma tem vantagem em testes de Presença para evitar ser descoberta.
Ative uma contagem regressiva (8). Ela diminui em virtude de uma consequência escolhida pelo mestre. Quando a contagem regressiva é ativada, o disfarce termina.`),
  c(6, "Feitiço", 0, "Sussurros Sombrios", `
Você pode se comunicar mentalmente com qualquer pessoa com a qual tenha tido contato físico. Uma vez que tenha aberto um canal de comunicação com o alvo, ele pode se comunicar com você da mesma forma. Além disso, você pode marcar 1 Ponto de Fadiga para fazer um teste de conjuração contra ele. Em um sucesso, você pode fazer uma das seguintes perguntas, que deve ser respondida pelo mestre:
- Onde a pessoa está?
- O que ela está fazendo?
- Do que ela tem medo?
- Com o que ela mais se preocupa?`),
  c(7, "Talento", 2, "Dom da Meia-noite", `
Se 4 ou mais cartas de domínio na sua mão pertencerem ao domínio da Meia-noite, receba os seguintes benefícios:
- Uma vez por descanso, se você tiver 0 Pontos de Esperança e o mestre receber Medo, você pode receber 1 Ponto de Esperança;
- Ao acertar um ataque, você pode marcar 1 Ponto de Fadiga para somar o resultado do seu Dado de Medo à rolagem de dano.`),
  c(7, "Feitiço", 1, "Esvanecer", `
Quando um ataque que causaria dano físico a você falha, você pode gastar 1 Ponto de Esperança para ficar Escondido em um invólucro de sombras e se teleportar a um ponto próximo do atacante. Você permanece Escondido até o próximo teste que fizer.`),
  c(8, "Talento", 2, "Caçador Sombrio", `
Suas capacidades são aprimoradas quando você age nas sombras. Enquanto estiver na penumbra ou na escuridão, você recebe um bônus de +1 na Evasão e tem vantagem em testes de ataque.`),
  c(8, "Feitiço", 1, "Carga Mágica", `
Ao sofrer dano mágico, coloque um número de marcadores nesta carta igual ao número de PV marcados. Você pode acumular um número de marcadores igual ao seu atributo de conjuração.
Quando acertar um ataque contra um alvo, você pode gastar um número qualquer de marcadores e somar uma quantidade equivalente de d6 à rolagem de dano.`),
  c(9, "Feitiço", 2, "Terror Noturno", `
Uma vez por descanso longo, escolha quaisquer alvos muito próximos. Eles passam a ver você como uma horrorosa visão de pesadelo. Os alvos devem ter sucesso em um teste de reação (16) ou ficam temporariamente Horrorizados. Enquanto estiverem Horrorizados, eles ficam Vulneráveis. Roube uma quantidade de Medo do mestre igual ao número de alvos Horrorizados (até o máximo de acúmulos de Medo do mestre). Role um número de d6 igual à quantidade de Medo roubado e cause o resultado deles como dano a cada alvo Horrorizado. Em seguida, descarte todo o Medo que roubou.`),
  c(9, "Talento", 1, "Tributo do Anoitecer", `
Escolha um alvo muito distante. Quando você tem sucesso em um teste que resulta em uma rolagem de dano contra ele, coloque um marcador nesta carta. Ao causar dano contra esse alvo, gaste qualquer número de marcadores para rolar a mesma quantidade de d12 e somar à rolagem de dano. Você pode manter o Tributo do Anoitecer apenas sobre uma criatura por vez.
Ao escolher um novo alvo ou fazer um descanso, marcadores não utilizados são perdidos.`),
  c(10, "Feitiço", 2, "Eclipse", `
Faça um teste de conjuração (16). Uma vez por descanso longo, em um sucesso, faça com que toda a área em alcance distante caia em completa escuridão, onde apenas você e seus aliados podem enxergar. Os testes de ataque contra você e seus aliados têm desvantagem dentro dessa escuridão.
Além disso, quando você ou um aliado tem sucesso com Esperança contra um adversário dentro dessa área, o alvo deve marcar 1 Ponto de Fadiga.
Este feitiço dura até o mestre gastar 1 Ponto de Medo no turno dele ou até você sofrer dano grave.`),
  c(10, "Feitiço", 1, "Espectro das Trevas", `
Marque 1 Ponto de Fadiga para se tornar Incorpóreo. Essa condição dura até você fazer um teste tendo outra criatura como alvo. Enquanto estiver Incorpóreo, você é imune a dano físico e pode flutuar e atravessar objetos sólidos. Outras criaturas ainda podem vê-lo nessa forma.`),
]);
