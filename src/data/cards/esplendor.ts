import { c, defineDomain, hope } from "./builder";

export const ESPLENDOR = defineDomain("esplendor", [
  c(1, "Feitiço", 1, "Raio Luminoso", `
Faça um teste de conjuração contra um alvo distante. Em um sucesso, gaste 1 Ponto de Esperança para lançar um raio de luz radiante contra ele, causando d8+2 de dano mágico usando sua Proficiência. O alvo fica temporariamente Vulnerável e emite uma luz intensa até se recuperar dessa condição.`),
  c(1, "Feitiço", 1, "Toque Reparador", `
Você toca uma criatura e canaliza magia curativa para fechar seus ferimentos. Quando pode passar alguns minutos se concentrando em quem está ajudando, gaste 2 Pontos de Esperança para recuperar 1 PV ou PF do alvo.
Uma vez por descanso longo, ao passar esse momento curativo descobrindo algo novo sobre a criatura ou revelando algo sobre si mesmo a ela, você pode fazê-la recuperar 2 Pontos de Vida ou Pontos de Fadiga em vez de 1.`),
  c(1, "Talento", 0, "Validação", `
Uma vez por descanso, após o teste de um aliado, mas antes das consequências ocorrerem, você pode auxiliá-lo com palavras de apoio. Ao fazer isso, seu aliado pode rolar os dados novamente.`),
  c(2, "Feitiço", 1, "Mãos Curativas", `
Faça um teste de conjuração (13) tendo como alvo uma criatura corpo a corpo que não seja você. Em um sucesso, marque 1 Ponto de Fadiga para recuperar 2 Pontos de Vida ou Pontos de Fadiga do alvo. Se falhar, marque 1 Ponto de Fadiga para recuperar 1 PV ou PF do alvo. Você não pode curar o mesmo alvo novamente até seu próximo descanso longo.`),
  c(2, "Feitiço", 1, "Últimas Palavras", `
Você pode conceder um momento de vida a um cadáver para conversar com ele. Faça um teste de conjuração (13). Em um sucesso com Esperança, o cadáver responde até três perguntas. Em um sucesso com Medo, o cadáver responde uma pergunta. O cadáver responde com sinceridade, mas não pode fornecer informações que desconhecia enquanto estava vivo. Se falhar, ou após o cadáver terminar de responder às suas perguntas, ele se desfaz em pó.`),
  c(3, "Talento", 2, "Novo Fôlego", `
Uma vez por descanso, ao acertar um ataque contra um adversário, você pode recuperar 1 Ponto de Vida ou 3 Pontos de Fadiga. Em um sucesso com Esperança, você também recupera 1 PV e 3 PF de um aliado próximo.`),
  c(3, "Talento", 1, "Voz da Razão", `
Você fala com poder e autoridade sem igual. Você tem vantagem em testes para acalmar situações violentas ou convencer alguém a seguir sua ordem.
Além disso, você demonstra mais firmeza sob pressão. Quando todos seus Pontos de Fadiga estiverem marcados, você ganha um bônus de +1 na Proficiência para rolagens de dano.`),
  c(4, "Feitiço", 1, "Adivinhação", `
Uma vez por descanso longo, gaste 3 Pontos de Esperança para se comunicar com as forças do além e fazer uma única pergunta sobre algum evento, lugar, pessoa ou situação no futuro próximo que possa ser respondida com "sim" ou "não". O tempo presente desaparece por um momento e a resposta surge magicamente diante de você.`),
  c(4, "Feitiço", 1, "Sigilo da Vida", `
Gaste 3 Pontos de Esperança e escolha um aliado próximo. Ele é marcado por um brilhante sigilo de proteção. Quando esse aliado for fazer um movimento de morte, ele recupera 1 PV em vez disso.
Este efeito termina quando salva o alvo de um movimento de morte, quando você conjura Sigilo da Vida sobre outro alvo ou quando faz um descanso longo.`),
  c(5, "Feitiço", 1, "Moldar Material", `
Gaste 1 Ponto de Esperança para moldar parte de um material natural que esteja tocando (como gelo, madeira ou pedra) à sua vontade. A área do material não pode ser maior que você. Por exemplo, você pode criar uma ferramenta rudimentar ou criar uma porta.
Você só pode afetar o material próximo do ponto que você está tocando.`),
  c(5, "Feitiço", 2, "Punição", `
Uma vez por descanso, gaste 3 Pontos de Esperança para carregar sua Punição. Ao acertar seu próximo ataque com uma arma, dobre o resultado da rolagem de dano. Independentemente do tipo de dano da arma, este ataque causa dano mágico.`),
  c(6, "Feitiço", 2, "Restauração", `
Após um descanso longo, coloque um número de marcadores igual ao seu atributo de conjuração nesta carta. Toque uma criatura e gaste qualquer quantidade de marcadores. Para cada marcador gasto, recupere 2 Pontos de Vida ou Pontos de Fadiga do alvo.
Você também pode gastar um marcador desta carta para tocar uma criatura e recuperá-la da condição Vulnerável ou curar uma doença física ou mágica (o mestre pode exigir o gasto de mais marcadores, dependendo da potência da doença).
Após um descanso longo, marcadores não utilizados são perdidos.`),
  c(6, "Feitiço", 2, "Zona de Proteção", `
Faça um teste de conjuração (16). Uma vez por descanso longo, em um sucesso, escolha um ponto em alcance distante e crie uma zona de proteção visível para todos os aliados muito próximos do ponto de origem. Ao fazer isso, coloque 1d6 nesta carta, com o 1 virado para cima. Quando um aliado na zona de proteção sofre dano, reduza esse dano pelo valor do dado. Em seguida, aumente o valor do dado em um. Se o valor do dado for ultrapassar 6, este efeito termina.`),
  c(7, "Talento", 2, "Dom do Esplendor", `
Se 4 ou mais cartas de domínio na sua mão pertencerem ao domínio do Esplendor, receba os seguintes benefícios:
- Um bônus de +3 no seu limiar de dano grave;
- Uma vez por descanso longo, quando o dano sofrido exigir que marque PV, você pode, em vez disso, marcar uma quantidade equivalente de PF ou gastar uma quantidade equivalente de Esperança.`),
  c(7, "Feitiço", 1, "Golpe Curativo", `
Ao causar dano a um adversário, você pode gastar 2 Pontos de Esperança para recuperar 1 PV de um aliado próximo.`),
  c(8, "Feitiço", 2, "Aura Defensora", `
Marque 1 Ponto de Fadiga para conjurar uma aura protetora sobre um alvo muito próximo. Quando o alvo marca 1 Ponto de Armadura, ele reduz a gravidade do ataque em um limiar adicional. Se este feitiço fizer uma criatura que sofreria dano não marcar Pontos de Vida, o efeito termina.
Você pode manter a Aura Defensora apenas sobre uma criatura por vez.`),
  c(8, "Feitiço", 2, "Fulgor Atordoante", `
Faça um teste de conjuração para disparar raios solares contra todos os adversários distantes à sua frente. Em um sucesso, gaste qualquer quantidade de Pontos de Esperança e force um número equivalente de alvos atingidos a fazer um teste de reação (14).
Alvos bem-sucedidos sofrem 3d20+3 de dano mágico. Alvos que falharem sofrem 4d20+5 de dano mágico e ficam temporariamente Atordoados. Enquanto estiverem Atordoados, os alvos não podem usar reações e não podem fazer quaisquer outras ações até que se recuperem desta condição.`),
  c(9, "Feitiço", 2, "Aura Esmagadora", `
Faça um teste de conjuração (15) para fortalecer sua aura com magia. Em um sucesso, gaste 2 Pontos de Esperança para tornar sua Presença igual ao seu atributo de conjuração até seu próximo descanso longo.
Enquanto este feitiço estiver ativo, seus adversários devem marcar 1 Ponto de Fadiga ao selecionarem você como alvo de um ataque.`),
  c(9, "Feitiço", 2, "Feixe de Remissão", `
Faça um teste de conjuração (16). Em um sucesso, marque uma quantidade qualquer de PF para escolher uma linha de aliados em alcance distante como alvo. Você pode recuperar um número de Pontos de Vida, divididos como você quiser entre os alvos, igual à quantidade de PF que marcou.`),
  c(10, "Feitiço", 2, "Ressurreição", `
Faça um teste de conjuração (20). Em um sucesso, faça com que uma criatura morta há no máximo 100 anos volte à vida com todas as suas capacidades. Em seguida, role 1d6. Se tirar 5 ou menos, coloque esta carta na reserva permanentemente.
Se falhar, você não pode conjurar Ressurreição novamente por uma semana.`),
  c(10, "Feitiço", 3, "Revigorar", `
Após você ou um aliado próximo usar uma habilidade com limite de uso (como uma vez por descanso ou uma vez por sessão), você pode gastar uma quantidade qualquer de Pontos de Esperança e rolar um número equivalente de d6. Se tirar 6 em qualquer dado, a habilidade pode ser usada novamente.`, { controls: [hope("var")] }),
]);
