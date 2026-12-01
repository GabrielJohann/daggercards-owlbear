import { c, defineDomain } from "./builder";

export const VALOR = defineDomain("valor", [
  c(1, "Talento", 0, "Armadura Corporal", `
Enquanto não equipar uma armadura, você tem Armadura base igual a 3 + sua Força e usa estes limiares de dano base:
- 1º patamar: 9/19;
- 2º patamar: 11/24;
- 3º patamar: 13/31;
- 4º patamar: 15/38.`),
  c(1, "Talento", 0, "Imposição", `
Ataque um alvo corpo a corpo com sua arma principal. Em um sucesso, você causa dano e o empurra para um ponto em alcance próximo. Em um sucesso com Esperança, acrescente 1d6 à rolagem de dano.
Além disso, gaste 1 Ponto de Esperança para deixá-lo temporariamente Vulnerável.`),
  c(1, "Talento", 1, "Sou Seu Escudo", `
Quando um aliado muito próximo for sofrer dano, você pode marcar 1 Ponto de Fadiga para prostrar-se no caminho e virar o alvo do ataque no lugar dele. Ao sofrer dano desse ataque, você pode marcar um número qualquer de Pontos de Armadura.`),
  c(2, "Talento", 1, "Força Esmagadora", `
Você usa toda sua força física em combate. Ao acertar um ataque com uma arma com alcance corpo a corpo, receba um bônus igual à sua Força na rolagem de dano.`),
  c(2, "Talento", 0, "Presença Corajosa", `
Ao fazer um teste de Presença, você pode gastar 2 Pontos de Esperança para somar sua Força à rolagem.
Além disso, uma vez por descanso, quando for sofrer uma condição, você pode descrever como sua Presença Corajosa ajuda na situação e impede que você sofra a condição.`),
  c(3, "Talento", 1, "Inspiração Crítica", `
Uma vez por descanso, quando você obtém um sucesso crítico em um ataque, todos os aliados muito próximos podem recuperar 1 PF ou receber 1 Ponto de Esperança.`),
  c(3, "Talento", 1, "Palavras de Conforto", `
Uma vez por descanso longo, você pode consolar ou inspirar seus aliados com palavras sinceras. Todos os aliados em alcance distante recuperam 2 Pontos de Fadiga cada.`),
  c(4, "Talento", 2, "Bastião", `
Quando um aliado próximo falhar em um teste, você pode gastar 2 Pontos de Esperança para permitir que ele role novamente o Dado de Medo ou de Esperança.`),
  c(4, "Talento", 1, "Incitar", `
Descreva como você provoca um alvo próximo. Em seguida, faça um teste de Presença contra ele. Em um sucesso, o alvo deve marcar 1 PF e, na próxima vez que o mestre colocá-lo em foco, ele deve atacar você com desvantagem.`),
  c(5, "Talento", 1, "Armeiro", `
Você recebe um bônus de +1 na Armadura enquanto estiver usando armadura.
Ao escolher Reparar Armadura como movimento de repouso durante um descanso, seus aliados também recuperam 1 Ponto de Armadura.`),
  c(5, "Talento", 1, "Golpe Inspirador", `
Uma vez por descanso, ao ter sucesso crítico em um ataque, você e todos os aliados que possam vê-lo ou ouvi-lo podem recuperar 1 Ponto de Vida ou 1d4 Pontos de Fadiga.`),
  c(6, "Talento", 2, "Altivez", `
Receba um bônus igual à sua Proficiência no seu limiar de dano grave.
Ao marcar 1 ou mais PV devido a um ataque, recupere 1 Ponto de Fadiga.`),
  c(6, "Talento", 1, "Inevitável", `
Ao falhar em um teste, seu próximo teste é feito com vantagem.`),
  c(7, "Talento", 1, "Desprezar Fraqueza", `
Quando sofrer dano, você pode marcar 1 Ponto de Fadiga para reduzir a gravidade do dano em um limiar. Ao fazer isso, role 1d6. Se tirar 3 ou menos, coloque esta carta na reserva.`),
  c(7, "Talento", 1, "Dom do Valor", `
Se 4 ou mais cartas de domínio na sua mão pertencerem ao domínio do Valor, receba os seguintes benefícios:
- Bônus de +1 na Armadura;
- Ao marcar 1 ou mais Pontos de Vida sem marcar Pontos de Armadura, recupere 1 PA.`),
  c(8, "Talento", 2, "Abalo Sísmico", `
Gaste 2 Pontos de Esperança para golpear o solo abaixo de você. Faça um teste de Força contra todos os alvos próximos. Alvos atingidos são empurrados para um ponto em alcance distante e devem fazer um teste de reação (17). Quem falhar, sofre 4d10+8 de dano. Quem passar sofre metade do dano.`),
  c(8, "Talento", 1, "Testar os Limites", `
Uma vez por descanso longo, marque 3 Pontos de Fadiga para testar os limites de seu corpo. Você recebe um bônus de +2 em todos os seus atributos até seu próximo descanso.`),
  c(9, "Talento", 3, "Líder Exemplar", `
Ao causar dano a um adversário, você pode marcar 1 PF e descrever como encoraja seus aliados. O próximo personagem que atacar esse adversário pode recuperar 1 Ponto de Fadiga ou receber 1 Ponto de Esperança.`),
  c(9, "Talento", 1, "Manter Posição", `
Descreva a posição defensiva que você assume e gaste 1 Ponto de Esperança. Se um adversário se mover para alcance muito próximo, ele é puxado para o alcance corpo a corpo e fica temporariamente Imobilizado.
Esta condição dura até você se mover ou rolar uma falha com Medo, ou até o mestre gastar 2 Pontos de Medo no turno dele para encerrá-la.`),
  c(10, "Talento", 1, "Defesa Irredutível", `
Quando for marcar 1 Ponto de Armadura, role um número de d6 igual à sua Proficiência. Se algum tirar 6, reduza a gravidade em um limiar sem marcar 1 Ponto de Armadura.`),
  c(10, "Talento", 4, "Invencível", `
Ao marcar seu último Ponto de Vida, em vez de fazer um movimento de morte, você pode recuperar 1d6 Pontos de Vida. Em seguida, coloque esta carta na sua reserva.`),
]);
