import { c, defineDomain } from "./builder";

export const SABEDORIA = defineDomain("sabedoria", [
  c(1, "Talento", 0, "Rastreador Talentoso", `
Ao rastrear uma criatura ou grupo de criaturas com base nos sinais da passagem delas, você pode gastar qualquer quantidade de Pontos de Esperança e fazer um número equivalente destas perguntas ao mestre:
- Para que direção ele(a) foi (foram)?
- Há quanto tempo a criatura ou grupo passou por aqui?
- O que a criatura ou grupo fazia neste lugar?
- Quantas criaturas havia?
Ao encontrar os alvos rastreados dessa forma, você recebe um bônus de +1 na Evasão contra eles.`),
  c(1, "Feitiço", 1, "Vinha Voraz", `
Faça um teste de conjuração contra um alvo distante. Em um sucesso, vinhas saem do chão, causando 1d8+1 de dano físico e Imobilizando o alvo temporariamente.
Além disso, em um sucesso, você pode gastar 1 Ponto de Esperança para Imobilizar temporariamente um adversário muito próximo do primeiro.`),
  c(1, "Talento", 0, "Voz da Natureza", `
Você fala o idioma do mundo natural. Quando quiser falar com as plantas e animais ao seu redor, faça um teste de Instinto (12). Em um sucesso, essas plantas ou animais fornecem a informação que conhecem. Se rolar com Medo, o conhecimento fornecido pode ser limitado ou ter um custo.
Além disso, antes de fazer um teste de conjuração em um ambiente natural, você pode gastar 1 Ponto de Esperança para receber +2 na rolagem.`),
  c(2, "Feitiço", 1, "Conjurar Enxame", `
*Besouros Blindados de Tekaira:* marque 1 PF para conjurar um enxame de besouros ao seu redor. Na próxima vez que sofrer dano, reduza a gravidade em um limiar. Você pode gastar 1 Ponto de Esperança para manter os besouros conjurados após sofrer dano.
*Vaga-Lumes:* faça um teste de conjuração contra todos os adversários próximos. Gaste 1 Ponto de Esperança para causar 2d8+3 de dano mágico aos alvos atingidos.`),
  c(2, "Feitiço", 1, "Familiar da Natureza", `
Gaste 1 Ponto de Esperança para invocar um pequeno espírito da natureza ou familiar da floresta. Esse familiar fica ao seu lado até seu próximo descanso, até você conjurar Familiar da Natureza novamente ou até ele ser alvo de um ataque. Se gastar 1 Ponto de Esperança adicional, você pode invocar um familiar voador. Você pode se comunicar com ele, fazer um teste de conjuração para mandá-lo executar tarefas simples e marcar 1 PF para enxergar pelos olhos dele.
Ao causar dano a um adversário corpo a corpo ao seu familiar, some 1d6 à rolagem de dano.`),
  c(3, "Feitiço", 1, "Projétil Corrosivo", `
Faça um teste de conjuração contra um alvo distante. Em um sucesso, cause d6+4 de dano mágico usando sua Proficiência. Além disso, você pode marcar 2 ou mais Pontos de Fadiga para deixá-lo permanentemente Corroído. Um alvo Corroído sofre uma penalidade de −1 na Dificuldade para cada 2 Pontos de Fadiga que você gastou. Essa condição é cumulativa.`),
  c(3, "Feitiço", 1, "Tronco Descomunal", `
Uma vez por descanso, você pode conjurar um tronco espesso, retorcido e fácil de escalar em um ponto em alcance próximo. A altura dele pode ser equivalente ao alcance distante.
Marque 1 Ponto de Fadiga para usar este feitiço como ataque. Faça um teste de conjuração contra um adversário ou grupo de adversários próximo. O tronco irrompe, lançando os alvos no ar e derrubando-os, causando d8 de dano físico usando sua Proficiência.`),
  c(4, "Feitiço", 2, "Campo Curativo", `
Uma vez por descanso longo, você pode conjurar um campo de plantas curativas ao seu redor. Toda a área em alcance próximo irrompe em vida e natureza vibrante, permitindo que você e todos os aliados nessa área recuperem 1 Ponto de Vida.
Gaste 2 Pontos de Esperança para curar 2 Pontos de Vida em vez de 1.`),
  c(4, "Feitiço", 1, "Constrição Mortal", `
Faça um teste de conjuração contra um alvo muito próximo e escolha uma das seguintes opções:
- Você puxa o alvo para um ponto corpo a corpo ou puxa a si mesmo para um ponto corpo a corpo a ele;
- Você constringe o alvo e o força a marcar 2 Pontos de Fadiga;
- Todos os adversários entre você e o alvo devem ter sucesso em um teste de reação (13) ou são atingidos por vinhas e sofrem 3d6+2 de dano físico.
Em um sucesso, vinhas saem de suas mãos, causando o efeito escolhido e Imobilizando o alvo temporariamente.`),
  c(5, "Feitiço", 1, "Fortaleza Selvagem", `
Faça um teste de conjuração (13). Em um sucesso, gaste 2 Pontos de Esperança para fazer crescer uma barricada natural em formato de domo na qual você e um aliado podem buscar cobertura. Uma criatura dentro do domo não pode atacar nem ser alvo de ataques. Ataques feitos contra o domo acertam automaticamente. O domo tem 3 PV (coloque marcadores nesta carta para representá-los) e tem 15/30 como seus limiares de dano.`),
  c(5, "Feitiço", 1, "Pele de Espinhos", `
Uma vez por descanso, gaste 1 Ponto de Esperança para fazer com que espinhos brotem de todo o seu corpo. Ao fazer isso, coloque um número de marcadores igual ao seu atributo de conjuração nesta carta. Ao sofrer dano, você pode gastar qualquer quantidade de marcadores e rolar um número equivalente de d6. Reduza o dano sofrido em um número igual à soma dos resultados. Se estiver corpo a corpo ao atacante, cause a mesma quantidade de dano a ele.
Após um descanso, marcadores não utilizados são perdidos.`),
  c(6, "Talento", 1, "Coletor", `
Como um movimento de repouso adicional que você pode escolher, role 1d6 para descobrir o que você coletou. Colabore com o mestre para descrever esse item e adicione-o ao seu inventário como um consumível. Seu grupo pode carregar no máximo cinco consumíveis coletados por vez.
- 1. Um alimento único (recupera 2 Pontos de Fadiga);
- 2. Uma bela relíquia (receba 2 Pontos de Esperança);
- 3. Uma runa arcana (+2 em um teste de conjuração);
- 4. Um frasco curativo (recupera 2 PV);
- 5. Um talismã da sorte (role qualquer dado novamente);
- 6. Escolha uma das opções acima.`),
  c(6, "Feitiço", 0, "Conjurar Montarias", `
Gaste qualquer quantidade de Pontos de Esperança para conjurar um número equivalente de montarias (como cavalos, camelos ou elefantes) que você e seus aliados podem usar até seu próximo descanso longo ou até que as montarias sofram dano. As montarias dobram sua velocidade de viagem por terra e, quando em perigo, permitem que você se mova para um ponto em alcance distante sem precisar de teste. Criaturas sobre as montarias sofrem uma penalidade de −2 em testes de ataque e ganham +2 de bônus nas rolagens de dano.`),
  c(7, "Feitiço", 2, "Aspecto Selvagem", `
Uma vez por descanso longo, marque 1 Ponto de Fadiga para canalizar a natureza ao seu redor e aprimorar a si mesmo. Descreva como sua aparência muda e, em seguida, coloque 1d6 nesta carta, com o 1 virado para cima.
Enquanto o Dado de Aspecto Selvagem estiver ativo, você soma seu valor a todos seus testes. Após somar seu valor a um teste, aumente o valor do dado em 1. Se o valor do dado for ultrapassar 6, ou se você fizer um descanso, essa forma termina e você deve marcar 1 Ponto de Fadiga adicional.`),
  c(7, "Talento", 2, "Dom da Sabedoria", `
Se 4 ou mais cartas de domínio na sua mão pertencerem ao domínio da Sabedoria, receba os seguintes benefícios:
- Enquanto estiver em um ambiente natural, você ganha um bônus de +2 em testes de conjuração;
- Uma vez por descanso, você pode dobrar a sua Agilidade ou Instinto ao fazer um teste que use esse atributo. Você deve fazer isso antes de rolar os dados.`),
  c(8, "Feitiço", 1, "Barreira Revigorante", `
Faça um teste de conjuração (15). Uma vez por descanso longo, em um sucesso, crie uma barreira temporária de energia protetora que fica Muito Próxima de você. Você e todos os aliados dentro da barreira quando este feitiço é conjurado recuperam 1d4 PV. Enquanto a barreira estiver de pé, você e todos os aliados no interior dela têm resistência a dano físico oriundo do lado de fora.
Quando você se mover, a barreira se move com você.`),
  c(8, "Feitiço", 2, "Espíritos da Floresta", `
Faça um teste de conjuração (13). Em um sucesso, gaste qualquer quantidade de Pontos de Esperança para criar um número equivalente de espíritos da floresta. Todos surgem em pontos à sua escolha em alcance distante e fornecem os seguintes benefícios:
- Seus aliados recebem um bônus de +3 em testes de ataque contra adversários corpo a corpo a um espírito;
- Se um aliado marcar 1 Ponto de Armadura enquanto estiver corpo a corpo a um dos espíritos, ele pode marcar 1 Ponto de Armadura adicional.
Após conceder um benefício ou sofrer qualquer dano, um espírito desaparece.`),
  c(9, "Talento", 2, "Santuário Selvagem", `
Após um descanso longo, coloque um número de marcadores nesta carta igual ao número de cartas do domínio da Sabedoria na sua mão e reserva.
Quando fizer um teste de conjuração, você pode gastar qualquer número de marcadores após o teste para receber um bônus de +1 por marcador.
Ao ter sucesso crítico em um teste de conjuração para um feitiço do domínio da Sabedoria, você recebe um marcador.
Após o próximo descanso longo, marcadores não utilizados são perdidos.`),
  c(9, "Feitiço", 2, "Soberania Vegetal", `
Faça um teste de conjuração (18). Uma vez por descanso longo, em um sucesso, você remodela o mundo natural, alterando a flora em qualquer ponto em alcance distante. Por exemplo, você pode fazer árvores brotarem instantaneamente, criar um caminho através de vegetação densa ou erguer uma muralha de raízes.`),
  c(10, "Feitiço", 2, "Força da Natureza", `
Marque 1 Ponto de Fadiga para se transformar em um grande espírito da natureza, recebendo os seguintes benefícios:
- Ao ter sucesso em um teste de ataque ou conjuração, receba +10 de bônus na rolagem de dano;
- Ao causar dano suficiente para derrotar uma criatura Próxima, você a absorve e recupera 1 PA;
- Você não pode ser Imobilizado.
Antes de fazer um teste, você deve gastar 1 Ponto de Esperança. Se não puder fazer isso, volta à forma normal.`),
  c(10, "Feitiço", 2, "Tempestade", `
Escolha um dos tipos de tempestade abaixo e faça um teste de conjuração contra todos os alvos distantes. Alvos atingidos sofrem os efeitos até o mestre gastar 1 Ponto de Medo no turno dele para encerrar esta condição.
- *Nevasca:* causa 2d20+8 de dano mágico e deixa os alvos temporariamente Vulneráveis.
- *Furacão:* causa 3d10+10 de dano mágico. Escolha uma direção para a qual o vento sopra. Alvos não podem se mover contra o vento.
- *Tempestade de Areia:* causa 5d6+9 de dano mágico. Ataques oriundos de um ponto além do alcance corpo a corpo têm desvantagem.`),
]);
