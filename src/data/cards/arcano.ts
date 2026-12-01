import { c, defineDomain } from "./builder";

export const ARCANO = defineDomain("arcano", [
  c(1, "Feitiço", 1, "Caminhar na Parede", `
Gaste 1 Ponto de Esperança: uma criatura tocada por você pode escalar paredes e tetos como se estivesse caminhando em terra firme. Esse efeito dura até o fim da cena ou até você conjurar Caminhar na Parede novamente.`),
  c(1, "Feitiço", 1, "Caos Liberto", `
No início da sessão, coloque um número de marcadores igual ao seu atributo de conjuração nesta carta.
Faça um teste de conjuração contra um alvo distante e gaste qualquer número de marcadores para canalizar energia bruta de seu interior e liberá-la contra ele. Em um sucesso, role uma quantidade de d10 igual ao número de marcadores que gastou e cause o resultado deles como dano mágico ao alvo. Marque 1 Ponto de Fadiga para recarregar esta carta com marcadores (até uma quantidade igual ao seu atributo de conjuração).
No fim de cada sessão, marcadores não utilizados são perdidos.`),
  c(1, "Feitiço", 0, "Proteção Rúnica", `
Você tem um talismã pessoal que pode ser infundido com magia protetora e usado por você ou por um aliado. Descreva o que esse item é e por que ele é importante para você. O portador da proteção pode gastar 1 Ponto de Esperança para reduzir o dano sofrido em 1d8.
Se tirar 8 nesse dado, o poder da Proteção Rúnica se encerra após reduzir dano neste turno. Ela pode ser recarregada sem custo no seu próximo descanso.`),
  c(2, "Feitiço", 1, "Incendiar", `
Faça um teste de conjuração contra um alvo corpo a corpo. Em um sucesso, o alvo instantaneamente irrompe em chamas, sofre 1d20+3 de dano mágico e fica temporariamente Em Chamas.
Quando uma criatura Em Chamas age, ela sofre 2d6 de dano mágico adicional se ainda estiver Em Chamas no fim da ação dela.`),
  c(2, "Feitiço", 0, "Olho Flutuante", `
Gaste 1 Ponto de Esperança para criar um pequeno orbe flutuante que você pode mover para um ponto qualquer em alcance muito distante. Enquanto este feitiço estiver ativo, você pode ver pelo orbe como se estivesse onde ele está. Você pode escolher entre usar seus próprios sentidos ou os do orbe como quiser. Se o orbe sofrer dano ou sair do alcance, o feitiço termina.`),
  c(3, "Feitiço", 2, "Contramágica", `
Você pode interromper um efeito mágico em andamento fazendo um teste de reação com seu atributo de conjuração. Em um sucesso, o efeito termina, quaisquer consequências são evitadas e esta carta vai para sua reserva.`),
  c(3, "Feitiço", 1, "Voo", `
Faça um teste de conjuração (15). Em um sucesso, coloque um número de marcadores igual à sua Agilidade nesta carta (mínimo de 1). Ao fazer um teste enquanto estiver voando, gaste um marcador desta carta. Após terminar a ação que consumiu o último marcador, você pousa no solo diretamente abaixo de você.`),
  c(4, "Feitiço", 2, "Impacto Defensivo", `
Faça um teste de conjuração contra todos os alvos corpo a corpo. Alvos atingidos são empurrados para um ponto qualquer em alcance distante e sofrem d8+3 de dano mágico usando seu atributo de conjuração.`),
  c(4, "Feitiço", 1, "Translocação", `
Faça um teste de conjuração (12). Em um sucesso, gaste 1 Ponto de Esperança para se teleportar a um ponto que você possa ver em alcance distante. Se houver criaturas voluntárias Muito Próximas, gaste 1 Ponto de Esperança adicional para cada criatura que quiser levar consigo.`),
  c(5, "Feitiço", 1, "Corrente de Relâmpagos", `
Marque 2 Pontos de Fadiga para fazer um teste de conjuração e liberar relâmpagos em cadeia contra todos os alvos próximos. Alvos atingidos devem fazer um teste de reação com Dificuldade igual ao resultado de seu teste de conjuração. Se falharem, sofrem 2d8+4 de dano mágico. Adversários adicionais que não tenham sido alvo da Corrente de Relâmpagos e estejam próximos dos alvos que sofreram dano também devem fazer um teste de reação. Se falharem, sofrem 2d8+4 de dano mágico.
A corrente continua até não haver mais adversários no alcance.`),
  c(5, "Feitiço", 2, "Premonição", `
Você pode canalizar energia arcana para ter visões do futuro. Uma vez por descanso longo, imediatamente após o mestre apresentar as consequências de um teste que você fez, você pode ignorar esse movimento e suas consequências como se elas não tivessem acontecido e fazer outro movimento no lugar.`),
  c(6, "Feitiço", 1, "Fenda Espacial", `
Faça um teste de conjuração (15). Em um sucesso, você faz uma marca arcana no solo onde está no momento. Na próxima vez que você conjurar Fenda Espacial, abre-se um portal que fornece passagem segura para o ponto exato onde a marca foi colocada. A fenda permanece aberta até você fechá-la ou até conjurar outro feitiço.
Você pode cancelar o feitiço a qualquer momento para conjurar Fenda Espacial novamente e marcar outro lugar.`),
  c(6, "Feitiço", 0, "Telecinese", `
Faça um teste de conjuração contra um alvo distante. Em um sucesso, você pode usar sua mente para movê-lo para um ponto qualquer em alcance distante relativo à posição inicial dele. Você também pode arremessá-lo com um ataque, fazendo um teste de conjuração adicional contra o outro alvo desse ataque. Em um sucesso, você causa d12+4 de dano físico ao segundo alvo com sua Proficiência. Depois disso, o feitiço acaba.`),
  c(7, "Talento", 2, "Dom Arcano", `
Se 4 ou mais cartas de domínio na sua mão pertencerem ao domínio Arcano, receba os seguintes benefícios:
- Bônus de +1 em testes de conjuração;
- Uma vez por descanso, você pode trocar os resultados dos Dados de Esperança e Medo um pelo outro.`),
  c(7, "Feitiço", 2, "Ocultação", `
Ao ter sucesso em um teste de conjuração para conjurar um feitiço diferente, você pode gastar 1 Ponto de Esperança para ficar Oculto. Enquanto estiver Oculto, quando um adversário se movimentar para um lugar de onde normalmente veria você, ele não pode vê-lo se você estiver parado. Ao entrar ou se movimentar dentro da linha de visão de um adversário, ou ao atacar, você deixa de estar Oculto.`),
  c(8, "Feitiço", 2, "Aura de Confusão", `
Faça um teste de conjuração (14). Uma vez por descanso longo, em um sucesso, você cria uma camada ilusória sobre seu corpo, que torna difícil distinguir exatamente onde você está. Marque um número qualquer de Pontos de Fadiga e crie uma quantidade de camadas igual aos PF marcados. Quando um adversário ataca você, role um número de d6 igual à quantidade de camadas que tem no momento. Se tirar 5 ou mais em qualquer dado, uma camada da aura é destruída e o ataque falha. Se todos os resultados forem 4 ou menos, você sofre o dano e o feitiço termina.`),
  c(8, "Feitiço", 1, "Reflexo Arcano", `
Quando for sofrer dano mágico, você pode gastar qualquer quantidade de Pontos de Esperança e rolar um número equivalente de d6. Se tirar 6 em qualquer um desses dados, o ataque é refletido e, em vez de causar dano a você, causa dano ao atacante.`),
  c(9, "Feitiço", 0, "Projeção Sensorial", `
Uma vez por descanso, faça um teste de conjuração (15). Em um sucesso, você entra numa visão que lhe permite ver e ouvir claramente qualquer lugar onde já esteve anteriormente, como se estivesse lá no momento. Você pode se mover livremente dentro da visão, sem sofrer as restrições físicas de ter um corpo material. Este feitiço não pode ser detectado por meios mágicos ou mundanos. Você sai da visão ao sofrer dano ou ao conjurar outra magia.`),
  c(9, "Feitiço", 2, "Terremoto", `
Faça um teste de conjuração (16). Uma vez por descanso, em um sucesso, todos os alvos Muito Distantes que não estiverem voando devem fazer um teste de reação (18). Quem falhar sofre 3d10+8 de dano físico e fica temporariamente Vulnerável. Quem passar sofre metade do dano.
Além disso, quando você tem sucesso no teste de conjuração, o terreno dentro do alcance muito distante torna-se difícil e as estruturas dentro desse alcance podem ser danificadas ou desmoronar completamente.`),
  c(10, "Feitiço", 1, "Ajustar Realidade", `
Quando você ou um aliado voluntário faz uma rolagem, você pode gastar 5 Pontos de Esperança para mudar o resultado para um à sua escolha — ele deve ser plausível dentro das possibilidades fornecidas pelos dados.`),
  c(10, "Feitiço", 1, "Chuva Arcana", `
Faça um teste de conjuração contra todos os adversários distantes. Marque uma quantidade qualquer de Pontos de Fadiga para fazer chover fragmentos arcanos. Alvos atingidos sofrem 1d20+2 de dano mágico para cada PF marcado.`),
]);
