import { c, defineDomain } from "./builder";

export const FALANGE = defineDomain("falange", [
  c(1, "Talento", 1, "Intocável", `
Receba um bônus na Evasão igual à metade da sua Agilidade.`),
  c(1, "Talento", 0, "Movimento Ligeiro", `
Uma vez por descanso, marque 1 PF para se deslocar para qualquer lugar em alcance distante sem precisar de um teste de Agilidade.
Se terminar esse movimento em alcance corpo a corpo de um adversário e imediatamente atacá-lo, você ganha um bônus de +1 no teste de ataque.`),
  c(1, "Talento", 1, "Um Passo à Frente", `
Quando você é alvo de um ataque originado de um ponto fora de alcance corpo a corpo, você pode marcar 1 Ponto de Fadiga para rolar 1d4 e receber um bônus igual ao resultado na sua Evasão contra esse ataque.`),
  c(2, "Talento", 1, "Aproximação Estratégica", `
Após um descanso longo, coloque um número de marcadores igual ao seu Conhecimento nesta carta (mínimo de 1). Na primeira vez que você se mover para perto de um adversário e atacá-lo, você pode gastar um marcador para escolher uma das opções abaixo:
- Você faz o ataque com vantagem;
- Você recupera 1 Ponto de Fadiga de um aliado corpo a corpo ao adversário;
- Você soma 1d8 à rolagem de dano.
Após um descanso longo, marcadores não utilizados são perdidos.`),
  c(2, "Talento", 2, "Ferocidade", `
Ao fazer com que um adversário marque um ou mais Pontos de Vida, você pode gastar 2 Pontos de Esperança para aumentar sua Evasão em um número igual à quantidade de PV que ele marcou. Esse bônus dura até o término do próximo ataque feito contra você.`),
  c(3, "Talento", 1, "Resistir", `
Ao marcar 1 Ponto de Armadura para reduzir o dano sofrido, você pode marcar 1 Ponto de Fadiga para marcar 1 Ponto de Armadura adicional.`),
  c(3, "Talento", 1, "Táticas", `
Ao prestar ajuda a um aliado, você pode gastar 1 Ponto de Esperança para somar uma de suas Experiências à rolagem, junto ao seu dado de vantagem.
Ao fazer um teste em dupla, você pode usar 1d20 como seu Dado de Esperança.`),
  c(4, "Talento", 1, "Impulso", `
Marque 1 Ponto de Fadiga para usar um aliado próximo voluntário como impulso para se lançar no ar e fazer um ataque aéreo contra um alvo distante.
Você tem vantagem no ataque, soma 1d10 à rolagem de dano e termina seu movimento corpo a corpo ao alvo.`),
  c(4, "Talento", 1, "Redirecionar", `
Quando um ataque originado de um ponto além do alcance corpo a corpo falha contra você, role um número de d6 igual à sua Proficiência. Se tirar 6 em qualquer dado, você pode marcar 1 Ponto de Fadiga para redirecionar o ataque, fazendo-o causar dano a um adversário muito próximo.`),
  c(5, "Talento", 1, "Conhece Teu Inimigo", `
Enquanto estiver observando uma criatura, você pode fazer um teste de Instinto contra ela. Em um sucesso, gaste 1 Ponto de Esperança e pergunte ao mestre uma das seguintes informações a respeito dela:
- PV e PF restantes;
- Dificuldade e limiares de dano;
- Táticas e dados de dano padrão;
- Habilidades e Experiências.
Além disso, em um sucesso, você pode marcar 1 PF para fazer o mestre perder 1 Ponto de Medo.`),
  c(5, "Talento", 1, "Golpe Pessoal", `
Você tem um golpe icônico de combate. Descreva-o e dê um nome a ele. Uma vez por descanso, ao utilizá-lo como parte de uma ação, você pode rolar 1d20 como seu Dado de Esperança. Em um sucesso, você recupera 1 Ponto de Fadiga.`),
  c(6, "Talento", 0, "Contra-Ataque Rápido", `
Quando um ataque originado de um ponto em alcance corpo a corpo falha contra você, você pode marcar 1 Ponto de Fadiga e aproveitar a oportunidade para causar o dano de uma de suas armas ativas ao atacante.`),
  c(6, "Talento", 1, "Recuperação", `
Durante um descanso curto, você pode escolher um movimento de repouso de descanso longo. Você pode gastar 1 Ponto de Esperança para permitir que um aliado também faça isso.`),
  c(7, "Talento", 2, "Dom da Falange", `
Se 4 ou mais cartas de domínio na sua mão pertencerem ao domínio da Falange, receba os seguintes benefícios:
- Bônus de +1 na Agilidade;
- Uma vez por descanso, você pode gastar 3 Pontos de Esperança para fazer com que um ataque bem-sucedido contra você falhe.`),
  c(7, "Talento", 1, "Acuidade Cruel", `
Ao acertar um ataque com uma arma, receba um bônus igual à sua Acuidade ou Agilidade na rolagem de dano.`),
  c(8, "Talento", 1, "Amontoar", `
Faça um teste de Agilidade contra todos os alvos próximos. Gaste 1 Ponto de Esperança para mover os alvos que você acertou, bem como quaisquer aliados próximos voluntários, para outro ponto em alcance próximo.`),
  c(8, "Talento", 3, "Golpe Debilitante", `
Ao acertar um ataque, você pode marcar 1 PF para fazer com que o próximo ataque bem-sucedido contra o mesmo alvo cause 2d12 de dano adicional.`),
  c(9, "Talento", 1, "Quase Lá", `
Se tiver 2 PV ou menos desmarcados, você não sofre dano menor.`),
  c(9, "Talento", 3, "Ataque Fragmentado", `
Gaste 1 Ponto de Esperança e faça um ataque contra todos os adversários no alcance da sua arma. Uma vez por descanso longo, em um sucesso contra qualquer um dos alvos, role todo o dano causado e em seguida o redistribua como quiser entre os alvos atingidos. Antes de causar dano a um alvo, role um dado de dano adicional e some o resultado dele ao dano que causar ao alvo.`),
  c(10, "Talento", 2, "Passo Célere", `
Quando um ataque falha contra você, recupere 1 Ponto de Fadiga. Se não puder recuperar PF, receba 1 Ponto de Esperança.`),
  c(10, "Talento", 1, "Trajeto Mortal", `
Gaste 3 Pontos de Esperança para percorrer o campo de batalha em linha reta até um ponto em alcance distante, fazendo um ataque contra todos os adversários no alcance da sua arma ao longo do caminho percorrido. Escolha a ordem na qual o dano é causado aos alvos atingidos. Para o primeiro alvo, role o dano da sua arma com +1 de bônus na Proficiência. Depois disso, remova um dado do teste de dano e cause o dano restante ao próximo alvo. Continue removendo um dado para cada alvo subsequente até que não tenha mais dados de dano ou adversários.
Você não pode escolher o mesmo alvo mais de uma vez por ataque.`),
]);
