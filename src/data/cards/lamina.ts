import { c, defineDomain } from "./builder";

export const LAMINA = defineDomain("lamina", [
  c(1, "Talento", 1, "Levante-se", `
Ao sofrer dano grave, você pode marcar 1 Ponto de Fadiga para reduzir a gravidade em um limiar.`),
  c(1, "Talento", 1, "Não o Suficiente", `
Ao rolar dados de dano, você pode rolar novamente quaisquer resultados 1 ou 2.`),
  c(1, "Talento", 0, "Turbilhão", `
Quando acerta um ataque contra um alvo muito próximo, você pode gastar 1 Ponto de Esperança para usar este ataque contra todos os outros alvos muito próximos. Todos os adversários adicionais que você acertar ao usar este talento sofrem metade do dano.`),
  c(2, "Talento", 1, "Ataque Imprudente", `
Marque 1 Ponto de Fadiga para receber vantagem em um teste de ataque.`),
  c(2, "Talento", 1, "Fraternidade Marcial", `
Uma vez por descanso longo, ao elogiar ou perguntar algo que alguém fez bem, vocês recebem 3 Pontos de Esperança.`),
  c(3, "Talento", 1, "Mexa-se", `
Uma vez por descanso, quando uma criatura corpo a corpo for causar dano a você, você pode evitar o ataque e sair com segurança do alcance do inimigo.`),
  c(3, "Talento", 1, "Versatilidade", `
Em vez de usar o atributo requerido por uma arma equipada, você pode usar um atributo diferente.
Ao causar dano, você pode marcar 1 Ponto de Fadiga para usar o valor máximo de um de seus dados de dano.`),
  c(4, "Talento", 0, "Armadura Fortificada", `
Você recebe um bônus de +2 nos seus limiares de dano enquanto estiver usando armadura.`),
  c(4, "Talento", 2, "Concentração Mortal", `
Uma vez por descanso, você pode se concentrar totalmente em um alvo à sua escolha, recebendo um bônus de +1 em sua Proficiência. Esse bônus dura até você derrotar o alvo, atacar outra criatura ou a batalha terminar.`),
  c(5, "Talento", 1, "Vantagem do Campeão", `
Ao ter sucesso crítico em um ataque, você pode gastar até 3 Pontos de Esperança e escolher uma das opções a seguir para cada Ponto de Esperança gasto:
- Você recupera 1 Ponto de Vida;
- Você recupera 1 Ponto de Armadura;
- O alvo deve marcar 1 PV adicional.
Você não pode escolher a mesma opção mais de uma vez.`),
  c(5, "Talento", 0, "Vitalidade", `
Ao escolher esta carta, receba dois destes benefícios permanentemente:
- 1 PF adicional;
- 1 PV adicional;
- Bônus de +2 em seus limiares de dano.
Em seguida, coloque esta carta na sua reserva permanentemente.`),
  c(6, "Talento", 2, "Calejado pela Batalha", `
Uma vez por descanso longo, quando for fazer um movimento de morte, você pode gastar 1 Ponto de Esperança para, em vez disso, recuperar 1 PV.`),
  c(6, "Talento", 1, "Fúria", `
Antes de fazer um ataque, você pode marcar 1 Ponto de Fadiga para receber um bônus igual ao dobro de sua Força na rolagem de dano.
Você pode ativar este talento duas vezes por ataque.`),
  c(7, "Talento", 1, "Dom da Lâmina", `
Se 4 ou mais cartas de domínio na sua mão pertencerem ao domínio da Lâmina, receba os seguintes benefícios:
- Bônus de +2 em testes de ataque;
- Bônus de +4 no seu limiar de dano grave.`),
  c(7, "Talento", 1, "Golpe de Raspão", `
Quando erra um ataque, você pode marcar 1 Ponto de Fadiga para causar o dano da arma usando metade de sua Proficiência.`),
  c(8, "Talento", 2, "Grito de Guerra", `
Uma vez por descanso longo, enquanto se lança rumo ao perigo, você pode emitir um grito de guerra que inspira seus aliados. Cada aliado capaz de ouvi-lo recupera 1 Ponto de Fadiga e ganha 1 Ponto de Esperança. Além disso, seus aliados fazem testes de ataque com vantagem até que você ou algum aliado role uma falha com Medo.`),
  c(8, "Talento", 3, "Frenesi", `
Uma vez por descanso longo, você pode entrar Em Frenesi até que não haja mais adversários na sua linha de visão.
Enquanto estiver Em Frenesi, você não pode usar Pontos de Armadura e recebe um bônus de +10 em rolagens de dano e um bônus de +8 no seu limiar de dano grave.`),
  c(9, "Talento", 3, "Golpe da Morte", `
Uma vez por descanso longo, gaste 1 Ponto de Esperança para fazer um teste de ataque. O mestre informa contra quais adversários no alcance da sua arma o teste teria sucesso. Escolha um desses alvos e force-o a marcar 5 PV.`),
  c(9, "Talento", 2, "Guerra e Glória", `
Em um sucesso crítico ao atacar com uma arma, receba 1 Ponto de Esperança adicional ou recupere 1 Ponto de Fadiga adicional.
Além disso, ao causar dano suficiente para derrotar um inimigo, receba 1 Ponto de Esperança ou recupere 1 PF.`),
  c(10, "Talento", 0, "Monstro de Batalha", `
Ao acertar um ataque contra um adversário, em vez de rolar o dano, você pode marcar 4 Pontos de Fadiga para forçar o alvo a marcar um número de PV igual ao número de PV que você tem marcados no momento.`),
  c(10, "Talento", 3, "Massacrar", `
Ao acertar um ataque com sua arma, você nunca causa dano abaixo do limiar de dano maior do alvo (ele sempre marca no mínimo 2 Pontos de Vida).
Além disso, quando uma criatura no alcance da sua arma causa dano a um aliado com um ataque que não tem você como alvo, você pode marcar 1 PF para forçá-la a fazer um teste de reação (15). Se falhar, o alvo deve marcar 1 Ponto de Vida.`),
]);
