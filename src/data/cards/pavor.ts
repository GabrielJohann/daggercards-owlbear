import { c, defineDomain, hope, stress, USED } from "./builder";

/**
 * Domínio do Pavor (Dread). Textos conforme as cartas enviadas pelo usuário.
 * Os controles são declarados à mão: o texto usa "Esperança"/"Estresse" sem "Pontos de",
 * que a detecção automática (builder.ts) não reconhece.
 */
export const PAVOR = defineDomain("pavor", [
  c(1, "Feitiço", 1, "Golpe Decrépito", `
Faça um Teste de Conjuração contra um alvo dentro do alcance Distante. Em caso de sucesso, o alvo sofre d6+1 de dano mágico usando sua Proficiência, e da próxima vez que o alvo causar dano a um aliado, esse dano é reduzido pela metade.
Se você tiver sucesso com Medo, o alvo em vez disso sofre d10+1 de dano mágico usando sua Proficiência.`),
  c(1, "Feitiço", 1, "Véu Umbral", `
Uma vez por descanso, quando você rolar com Medo, pode gastar qualquer quantidade de Esperança para colocar o mesmo número de marcadores nesta carta, envolvendo-se em uma energia sombria.
Após uma rolagem de ataque ser feita contra você, pode gastar qualquer quantidade de marcadores para aplicar uma penalidade de −1 à rolagem de ataque para cada marcador gasto.
No seu próximo descanso, remova todos os marcadores desta carta.`, { controls: [USED, hope("var")] }),
  c(1, "Feitiço", 0, "Voz do Pavor", `
Você pode falar magicamente direto aos ouvidos de uma criatura que possa ver. Para atormentá-la com suas palavras, faça um Teste de Conjuração contra ela. Em caso de sucesso, a criatura deve marcar um Estresse e se torna temporariamente Vulnerável.`),
  c(2, "Feitiço", 1, "Drenar Essência", `
Faça um Teste de Conjuração contra um alvo dentro do alcance Muito Próximo.
Em caso de sucesso, uma vez por descanso longo, o alvo sofre d20 de dano mágico usando sua Proficiência.
Você recupera um número de Pontos de Vida igual ao número de Pontos de Vida marcados pelo alvo com esse ataque.
Em um sucesso com Medo, você ganha +1 de bônus na sua Proficiência para este ataque.`, { controls: [USED] }),
  c(2, "Feitiço", 2, "Retribuição Hedionda", `
Quando um aliado dentro de alcance Próximo sofre dano de um alvo que você possa ver, você pode fazer um Teste de Reação de Conjuração contra o alvo.
Em caso de sucesso, marque 1 Estresse para causar d6 de dano mágico, usando sua Proficiência.`, { controls: [stress(1)] }),
  c(3, "Feitiço", 1, "Aterrorizar", `
Faça um Teste de Conjuração contra um alvo dentro de alcance Distante.
Em caso de sucesso, o alvo marca 1d4 de Estresse, e você pode fazê-lo recuar um nível de alcance (de Perto para Distante, de Distante para Muito Distante etc.).
Em um sucesso com Medo, o alvo se torna temporariamente Vulnerável.`),
  c(3, "Feitiço", 1, "Compartilhar Trauma", `
Você pode transferir o sofrimento de uma criatura para outra.
Uma vez por descanso, marque qualquer quantidade de Pontos de Vida em uma criatura disposta dentro do alcance Corpo a Corpo para limpar o mesmo número de Pontos de Vida em outra criatura disposta no mesmo alcance. Você pode escolher a si mesmo em lugar de qualquer uma das criaturas.`, { controls: [USED] }),
  c(4, "Feitiço", 2, "Correntes da Aflição", `
Marque 2 Estresse para acorrentar temporariamente um alvo dentro de alcance Próximo.
Quando uma criatura Acorrentada causa dano, o dano do ataque dela reduz o número de Pontos de Vida marcados em 1.
Você não pode ter mais de uma criatura Acorrentada por vez.`, { controls: [stress(2)] }),
  c(4, "Feitiço", 2, "Invocar Horror", `
Faça um Teste de Conjuração contra um alvo dentro de alcance Distante.
Em caso de sucesso, gaste 1 Esperança para convocar uma criatura de outro mundo para atacá-lo, causando d10 de dano mágico usando sua Proficiência.
O alvo deve ser bem-sucedido em um Teste de Reação (12) para resistir ao horror, ou marcar 1d4 de Estresse.
Após o ataque, a criatura se dissipa.`, { controls: [hope(1)] }),
  c(5, "Feitiço", 1, "Golpe Funesto", `
Após realizar um ataque bem-sucedido, você pode gastar 2 Esperança para drenar o poder do alvo.
Para cada Ponto de Vida que o alvo marcou com esse ataque, o GM perde um ponto de Medo.`, { controls: [hope(2)] }),
  c(5, "Feitiço", 0, "Névoa Espectral", `
Marque 1 Estresse para invocar uma névoa sobrenatural que torna você e qualquer aliado dentro de alcance Próximo momentaneamente incorpóreos.
Enquanto uma criatura estiver incorpórea, ela pode atravessar objetos sólidos e é imune a dano físico.
Uma criatura volta a ser corpórea depois de atravessar um objeto sólido ou realizar uma rolagem de ação. Caso contrário, o efeito termina no fim da cena.`, { controls: [stress(1)] }),
  c(5, "Feitiço", 0, "Aparição Súbita", `
Quando você causa dano mágico a um alvo, pode marcar 1 Estresse para se teletransportar imediatamente para o alcance Corpo a Corpo dele.
Ao fazer isso, o alvo se torna Vulnerável até perder um ou mais Pontos de Vida.`, { controls: [stress(1)] }),
  c(6, "Feitiço", 2, "Fogo Sombrio", `
Faça um Teste de Conjuração contra todos os inimigos dentro de alcance Próximo.
Você pode gastar 1 Esperança para cada inimigo contra o qual obtiver sucesso, e eles devem realizar um Teste de Reação (14).
Em caso de falha, sofrem 8d6 + Proficiência de dano mágico, sendo engolfados por chamas negras.
Em caso de sucesso, recebem metade do dano.`, { controls: [hope("var")] }),
  c(7, "Feitiço", 2, "Marcado pelo Pavor", `
Quando 4 ou mais das suas cartas de domínio pertencem ao domínio do Pavor (Dread), você ganha os seguintes benefícios:
- Quando obtiver sucesso com Medo, pode marcar 2 Estresse para impedir o GM de ganhar um Medo.
- Uma vez por descanso, ao fazer uma rolagem de ação, você pode adicionar +1 à rolagem para cada ficha de Medo que o GM tiver armazenado.`, { controls: [USED, stress(2)] }),
  // Na carta enviada, o texto é igual ao de "Marcado pelo Pavor".
  c(7, "Feitiço", 2, "Muralha da Fome", `
Quando 4 ou mais das suas cartas de domínio pertencem ao domínio do Pavor (Dread), você ganha os seguintes benefícios:
- Quando obtiver sucesso com Medo, pode marcar 2 Estresse para impedir o GM de ganhar um Medo.
- Uma vez por descanso, ao fazer uma rolagem de ação, você pode adicionar +1 à rolagem para cada ficha de Medo que o GM tiver armazenado.`, { controls: [USED, stress(2)] }),
  c(8, "Feitiço", 1, "Carne Profana", `
Você incorpora a escuridão com a qual sempre teve afinidade.
Quando esta carta está no seu arsenal:
- Receba +1 nos limiares de dano para cada ponto de Estresse que você tiver marcado.
- Quando rolar com Medo, você pode gastar 2 Pontos de Esperança para limpar um Espaço de Armadura.`, { controls: [hope(2)] }),
  c(8, "Feitiço", 2, "Exército Sombrio", `
Faça um Teste de Conjuração (14). Uma vez por descanso prolongado, em caso de sucesso, você pode invocar um grupo de demônios que o cercam e o acompanham. Coloque 8 marcadores nesta carta.
Quando você causar dano a um alvo em alcance Muito Próximo, você pode gastar um marcador para aumentar o dano em +1d8. Além disso, quando você receber dano, pode gastar um marcador para reduzi-lo em 1d8. Cada vez que você gasta um marcador, um demônio age em seu nome e então desaparece.
Remova todos os marcadores desta carta após o próximo descanso longo.`, { controls: [USED] }),
  c(9, "Feitiço", 2, "Condenação", `
Faça um Teste de Conjuração contra um alvo em alcance distante.
Em caso de sucesso, marque qualquer quantidade de Fadiga para rolar um número igual de d20s, causando dano mágico igual ao total obtido.
Se o alvo for derrotado como resultado desse ataque, todos os inimigos em alcance distante marcam Estresse.`, { controls: [stress("var")] }),
  c(9, "Feitiço", 0, "Saborear a Angústia", `
Quando um inimigo dentro de alcance Próximo marcar 1 PF ou sofrer dano Grave, você pode gastar 1 Esperança para remover 1 PF ou forçar o GM a perder 1 Medo.`, { controls: [hope(1)] }),
  c(10, "Feitiço", 1, "Avatar do Terror", `
Marque 1 PF para se transformar em uma criatura alimentada pelo medo.
Enquanto estiver nessa forma, suas rolagens de dano recebem um bônus de +1d6 para cada Medo que o GM possuir.
Além disso, ganhe 1 Esperança quando o GM usar um recurso de Medo contra um inimigo dentro do Alcance Próximo.
Você deve gastar 1 Esperança para realizar uma ação enquanto estiver nessa forma. Caso contrário, você sai dela.`, { controls: [stress(1), hope(1)] }),
  c(10, "Feitiço", 2, "Invocar Tormento", `
Alvos que tenham marcado todos os seus PFs recebem o dobro de dano de seus ataques.
Além disso, quando você derrota uma criatura que tenha todos os seus PFs marcados, você remove 1 PF.`),
]);
