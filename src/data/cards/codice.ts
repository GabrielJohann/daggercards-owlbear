import { c, defineDomain, stress, USED } from "./builder";

export const CODICE = defineDomain("codice", [
  c(1, "Grimório", 2, "Livro de Ava", `
*Propelir:* faça um teste de conjuração contra um alvo corpo a corpo. Em um sucesso, ele é empurrado para um ponto em alcance distante e sofre d10+2 de dano mágico com sua Proficiência.
*Armadura de Tava:* gaste 1 Ponto de Esperança para conceder um bônus de +1 na Armadura a um alvo que você possa tocar. Esse bônus dura até o próximo descanso do alvo ou até que você conjure Armadura de Tava novamente.
*Estaca de Gelo:* faça um teste de conjuração (12) para invocar um grande espinho de gelo em alcance distante. Se usá-lo como arma, em vez disso, faça o teste de conjuração contra a Dificuldade do alvo. Em um sucesso, cause d6 de dano físico usando sua Proficiência.`),
  c(1, "Grimório", 2, "Livro de Illiat", `
*Sonolência:* faça um teste de conjuração contra um alvo muito próximo. Em um sucesso, ele fica Adormecido até sofrer dano ou até o mestre gastar 1 Ponto de Medo no turno dele para encerrar a condição.
*Saraivada Arcana:* uma vez por descanso, gaste qualquer quantidade de Pontos de Esperança para atirar projéteis mágicos que acertam um alvo próximo à sua escolha. Role um número de d6 igual à quantidade de Pontos de Esperança gasta e cause o resultado deles como dano mágico ao alvo.
*Telepatia:* gaste 1 Ponto de Esperança para criar uma linha de comunicação mental com um alvo que você possa ver. Essa conexão dura até seu próximo descanso ou até você conjurar Telepatia novamente.`),
  c(1, "Grimório", 2, "Livro de Tyfar", `
*Chama Selvagem:* faça um teste de conjuração contra até três adversários corpo a corpo. Chamas irrompem de sua mão. Alvos atingidos sofrem 2d6 de dano mágico e marcam 1 Ponto de Fadiga.
*Mão Arcana:* você conjura uma mão mágica idêntica à sua em força e tamanho num ponto em alcance distante.
*Névoa Misteriosa:* faça um teste de conjuração (13) para conjurar uma névoa densa que fica em uma área estática dentro do alcance muito próximo. A neblina deixa essa área e tudo o que há nela fortemente obscurecido.`),
  c(2, "Grimório", 2, "Livro de Sitil", `
*Ajustar Aparência:* você muda magicamente sua aparência e vestimentas para evitar ser reconhecido.
*Paralelos:* gaste 2 Pontos de Esperança para conjurar este feitiço sobre si mesmo ou sobre um aliado próximo. Na próxima vez que o alvo fizer um ataque, ele pode acertar um alvo adicional dentro do alcance contra o qual seu teste de ataque seria bem-sucedido. Você pode manter este efeito ativo sobre uma única criatura por vez.
*Ilusão:* faça um teste de conjuração (14). Em um sucesso, você cria uma ilusão visual temporária em um ponto em alcance próximo. Ela não pode ultrapassar seu tamanho e dura enquanto você olhar para ela. A ilusão não levanta suspeitas até um observador estar corpo a corpo dela.`),
  c(2, "Grimório", 2, "Livro de Vagras", `
*Portal Arcano:* se não houver adversários corpo a corpo, faça um teste de conjuração (13). Em um sucesso, gaste 1 Ponto de Esperança para criar um portal de onde você está para outro ponto que você possa ver em alcance distante. Ele se fecha depois que uma criatura passar por ele.
*Revelar:* faça um teste de conjuração. Se houver algo escondido por magia em alcance próximo, ela é revelada.
*Tranca Rúnica:* faça um teste de conjuração (15) sobre um objeto que esteja tocando e que possa fechar (como um baú, cadeado, caixa ou fechadura). Em um sucesso, você pode trancar o objeto de modo que ele só possa ser aberto por criaturas designadas por você. Este feitiço pode ser quebrado em uma hora por uma pessoa com acesso à magia.`),
  c(3, "Grimório", 2, "Livro de Korvax", `
*Círculo Rúnico:* marque 1 Ponto de Fadiga para criar um círculo mágico temporário abaixo de onde você está. Todos os adversários que entrarem ou estiverem em alcance corpo a corpo sofrem 2d12+4 de dano mágico e são empurrados para um ponto em alcance muito próximo.
*Lapso:* gaste 1 Ponto de Esperança para forçar um alvo corpo a corpo a fazer um teste de reação (15). Se falhar, ele esquece o último minuto de conversa com você.
*Levitação:* faça um teste de conjuração para suspender temporariamente no ar um alvo que você possa ver e movê-lo para um ponto em alcance próximo relativo à posição original dele.`),
  c(3, "Grimório", 2, "Livro de Norai", `
*Amarração Mística:* faça um teste de conjuração contra um alvo distante. Em um sucesso, ele fica temporariamente Imobilizado e deve marcar 1 Ponto de Fadiga. Se tiver uma criatura que esteja voando como alvo, este feitiço faz com que ela aterrisse e fique temporariamente Imobilizada.
*Bola de Fogo:* faça um teste de conjuração contra um alvo muito distante. Em um sucesso, lance uma esfera de fogo que explode ao se chocar contra ele. O alvo e todas as criaturas Muito Próximas dele devem fazer um teste de reação (13). Alvos que falharem sofrem d20+5 de dano mágico com sua Proficiência. Alvos bem-sucedidos sofrem metade do dano.`),
  c(4, "Grimório", 3, "Livro de Escota", `
*Criar Construto:* gaste 1 Ponto de Esperança para escolher um grupo de objetos ao seu redor e, a partir deles, criar um construto animado que obedece comandos básicos. Faça um teste de conjuração para mandá-lo agir. Quando necessário, ele compartilha sua Evasão e atributos, e os ataques dele causam 2d10+3 de dano físico. Você pode manter apenas um construto por vez, e ele se desfaz ao sofrer qualquer quantidade de dano.
*Repudiar:* você pode interromper um efeito mágico em andamento. Faça um teste de reação usando seu atributo de conjuração. Se passar, uma vez por descanso, o efeito cessa e quaisquer consequências são evitadas.`),
  c(4, "Grimório", 2, "Livro de Grynn", `
*Deflexão:* uma vez por descanso longo, gaste 1 Ponto de Esperança para negar o dano de um ataque que tenha você ou um aliado muito próximo como alvo.
*Muralha de Fogo:* faça um teste de conjuração (15). Em um sucesso, crie uma muralha de fogo mágico entre dois pontos em alcance distante. Todas as criaturas no caminho dela devem escolher ficar em um dos lados, e qualquer uma que atravessá-la depois sofre 4d10+3 de dano mágico.
*Tranca Temporal:* escolha um objeto distante como alvo. Esse objeto para no tempo e espaço exatamente onde está até o seu próximo descanso. Se uma criatura tentar movê-lo, faça um teste de conjuração contra ela para sustentar este feitiço.`),
  c(5, "Feitiço", 2, "Muralha", `
Faça um teste de conjuração (15). Em um sucesso, gaste 1 Ponto de Esperança uma vez por descanso para criar uma parede mágica temporária entre dois pontos em alcance distante. Ela pode ter até 15 m de altura e se formar em qualquer ângulo. Criaturas ou objetos no caminho dela são desviados para um dos lados à sua escolha. A muralha perdura até seu próximo descanso ou até você conjurar Muralha novamente.`),
  c(5, "Feitiço", 2, "Teleporte", `
Uma vez por descanso longo, você pode instantaneamente se teleportar a si mesmo e qualquer número de aliados próximos voluntários para um lugar onde você já esteve anteriormente. Escolha uma das opções a seguir e faça um teste de conjuração (16):
- Se conhece o lugar muito bem, receba +3 de bônus;
- Se visitou o lugar com alguma frequência, receba +1 de bônus;
- Se não visitou o lugar com frequência, você não ganha um modificador;
- Se visitou o lugar apenas uma vez, sofra uma penalidade de −2.
Em um sucesso, você aparece no lugar pretendido. Se falhar, você aparece em um lugar diferente do pretendido. O grau da falha determina quão longe você aparece.`),
  c(6, "Feitiço", 0, "Banir", `
Faça um teste de conjuração contra um alvo próximo. Em um sucesso, role um número de d20 igual ao seu atributo de conjuração. O alvo deve fazer um teste de reação com Dificuldade igual ao seu resultado mais alto. Em um sucesso, o alvo marca 1 Ponto de Fadiga, mas não é banido. Uma vez por descanso, se falhar, ele é banido deste reino.
Quando os personagens rolarem com Medo, a Dificuldade sofre uma penalidade de −1 e o alvo faz outro teste de reação. Em um sucesso, ele volta do banimento.`),
  c(6, "Feitiço", 2, "Sigilo da Retaliação", `
Marque um adversário próximo com um Sigilo da Retaliação. O mestre ganha 1 Ponto de Medo. Quando o adversário marcado causar dano a você ou aos seus aliados, coloque 1d8 nesta carta. Você pode acumular um número de d8 igual ao seu nível. Ao atacar o adversário marcado com sucesso, role os dados que estão nesta carta e some o total à sua rolagem de dano; em seguida, retire os dados. Este efeito termina quando o adversário marcado é derrotado ou quando você conjura Sigilo da Retaliação novamente.`),
  c(7, "Talento", 2, "Dom do Códice", `
Se 4 ou mais cartas de domínio na sua mão pertencerem ao domínio do Códice, receba os seguintes benefícios:
- Você pode marcar 1 Ponto de Fadiga para somar sua Proficiência a um teste de conjuração;
- Uma vez por descanso, substitua esta carta por qualquer carta em sua reserva sem pagar o custo de troca.`),
  c(7, "Grimório", 0, "Livro de Homet", `
*Atravessar:* faça um teste de conjuração (13). Uma vez por descanso, em um sucesso, você e todas as criaturas que o estejam tocando podem atravessar uma parede ou porta Próxima. O efeito termina quando todos estiverem do outro lado.
*Portal Planar:* faça um teste de conjuração (14). Uma vez por descanso longo, em um sucesso, abra um portal para uma localidade que você já tenha visitado em outra dimensão ou plano de existência. Esse portal perdura até seu próximo descanso.`),
  c(8, "Grimório", 2, "Livro de Vyola", `
*Clareza Compartilhada:* uma vez por descanso longo, gaste 1 Ponto de Esperança para escolher duas criaturas voluntárias. Quando uma delas for marcar PF, ela pode escolher qual das duas irá marcar. Este feitiço dura até o próximo descanso dos alvos.
*Sondar Memórias:* faça um teste de conjuração contra um alvo distante. Em um sucesso, espione a mente do alvo e faça uma pergunta ao mestre. O mestre descreve as memórias do alvo que estejam relacionadas à resposta.`),
  c(8, "Feitiço", 3, "Refúgio Seguro", `
Quando tem alguns minutos de calma para se concentrar, você pode gastar 2 Pontos de Esperança para invocar seu Refúgio Seguro: um grande abrigo interdimensional onde você e seus aliados podem ficar. Ao fazer isso, uma porta mágica aparece em algum lugar em alcance próximo. Apenas criaturas designadas por você podem entrar. Após entrar, você pode deixar a entrada invisível. Qualquer pessoa no interior do refúgio pode sair a hora que quiser. Depois que você sair, a porta de entrada deve ser invocada novamente.
Ao fazer um descanso em seu Refúgio Seguro, você pode escolher um movimento de repouso adicional.`),
  c(9, "Grimório", 4, "Livro de Ronin", `
*Enervação Eterna:* uma vez por descanso longo, faça um teste de conjuração contra um alvo próximo. Em um sucesso, ele fica permanentemente Vulnerável. O alvo não pode se recuperar dessa condição por quaisquer meios.
*Transformação:* faça um teste de conjuração (15). Em um sucesso, transforme-se em um objeto inanimado que não exceda o dobro de seu tamanho normal. Você permanece nessa forma até sofrer dano.`),
  c(9, "Feitiço", 4, "Onda Desintegradora", `
Faça um teste de conjuração (18). Uma vez por descanso longo, em um sucesso, o mestre lhe informa quais adversários distantes têm Dificuldade 18 ou menor. Marque 1 Ponto de Fadiga para cada alvo que quiser atingir com este feitiço. O alvo morre e não pode voltar à vida por quaisquer meios.`, { controls: [USED, stress("var")] }),
  c(10, "Grimório", 2, "Livro de Yarrow", `
*Imunidade Mágica:* gaste 5 Pontos de Esperança para ficar imune a dano mágico até seu próximo descanso.
*Manipulação Temporal:* faça um teste de conjuração (18). Em um sucesso, o tempo desacelera temporariamente até parar para todos que estiverem em alcance distante, com exceção de você. Ele volta ao normal na próxima vez que você fizer um teste que tenha outra criatura como alvo.`),
  c(10, "Feitiço", 1, "União Transcendental", `
Uma vez por descanso longo, gaste 5 Pontos de Esperança para conjurar este feitiço sobre duas ou mais criaturas voluntárias. Até seu próximo descanso, quando uma criatura conectada por essa união for marcar Pontos de Vida ou Pontos de Fadiga, as criaturas conectadas podem escolher qual delas marcará.`),
]);
