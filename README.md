# DaggerCards — extensão para o Owlbear Rodeo

Ferramenta que mostra a "mão" de cartas de domínio (Daggerheart) de cada jogador na parte de baixo da tela.

## Rodando em desenvolvimento

```bash
npm install
npm run dev
```

No Owlbear Rodeo: **Perfil → Extensions → Add Custom Extension** e informe
`http://localhost:5173/manifest.json`. Depois ative a extensão na sala.

As páginas também abrem direto no navegador com dados de exemplo (modo preview, sem Owlbear):

- `http://localhost:5173/hand.html` — mão minimizada (passe o mouse para expandir)
- `http://localhost:5173/hand.html?expanded` — mão expandida
- `http://localhost:5173/hand.html?expanded&role=gm` — visão do mestre
- `http://localhost:5173/hand.html?expanded&items` — mão abrindo direto nos itens recebidos do mestre
- `http://localhost:5173/library.html` — criação de cartas do mestre (as alterações ficam só na memória da página)
- `http://localhost:5173/setup.html` (ou `?new`) — escolha de classe/nível/cartas
- `http://localhost:5173/swap.html` — baralho reserva / trocas
- `http://localhost:5173/fx.html` — prévia dos efeitos: escolha um domínio e clique na tela

## Build

```bash
npm run build
```

Gera `dist/`, que pode ser hospedado em qualquer host estático (Vercel, Netlify, GitHub Pages...).
O manifest fica em `<url-do-host>/manifest.json`.

## Estrutura

| Arquivo | Função |
| --- | --- |
| `public/manifest.json` | Manifest da extensão (`background_url` aponta para `background.html`) |
| `src/background/main.ts` | Registra a ferramenta, o modo "Mão de cartas" e a ação "Escolher cartas"; mostra avisos de Esperança/Estresse |
| `src/hand/main.ts` | Popover da mão (jogador) e visão das mãos dos jogadores (mestre) |
| `src/setup/main.ts` | Modal de escolha de classe, nível e cartas |
| `src/swap/main.ts` | Modal do baralho reserva (trocar cartas entre reserva e mão) |
| `src/library/main.ts` | Modal do mestre "Criação de cartas": cria cartas de domínio, pergaminhos e itens, guarda na biblioteca do mestre e envia aos jogadores |
| `src/data/cards/custom.ts` | Cartas criadas pelo mestre: leitura da metadata da sala e conversão para o formato das cartas oficiais |
| `src/fx/pixelTopDown.ts` + `pixel.ts` | Catálogo de 22 animações em pixel art vistas de cima (fogo, gelo, água, raio, veneno, luz, sombra…) e as variações oferecidas por domínio (`DOMAIN_VARIANTS`). Usa o motor da [pixelfx](https://github.com/patch-gg/pixelfx) (MIT, copiado em `src/vendor/pixelfx` — ver `SOURCE.md`) |
| `src/i18n/` | Idiomas (português/inglês): `strings.ts` tem os textos da interface; `content.ts` dá nomes/textos das cartas no idioma escolhido. A escolha fica no navegador de cada pessoa |
| `src/data/cards/en/<domínio>.ts` | Tradução das cartas para o inglês (nome + texto), ligada à carta pelo nome em português |
| `src/fx/factory.ts` | Escolhe a animação de cada carta conforme as opções do jogador (variação por domínio ou "Clássico") |
| `src/shared/resources.ts` + `resourceUi.ts` | Marcadores de Esperança e Estresse (máximos configuráveis, losangos na mão) |
| `src/fx/main.ts` + `effects.ts` | Camada transparente (modal em tela cheia que não bloqueia o mouse) com os efeitos das cartas jogadas, a carta fantasma do arrasto e a carta jogada no canto inferior direito |
| `src/shared/storage.ts` | Leitura/gravação do estado de cada jogador na metadata da sala |
| `src/data/cards/<domínio>.ts` | As 210 cartas de domínio (21 por domínio, 10 domínios — Pavor/Dread incluído), uma por linha `c(nível, tipo, custo, nome, texto)` |
| `src/data/cards/builder.ts` | Detecta os controles da carta pelo texto ("uma vez por descanso" → Usada, "gaste N Esperança", "marque N Fadiga") |
| `src/data/classes.ts` / `domains.ts` | Classes (provisórias) e domínios com suas cores |

### Controles das cartas

Os controles abaixo de cada carta são detectados automaticamente pelo texto. Para corrigir uma carta,
passe `{ controls: [...] }` como último argumento de `c(...)`, por exemplo
`{ controls: [USED, hope("var")] }` (caixa "Usada" + gasto variável de Esperança).
Cartas com `{ noLimit: true }` não contam no limite de 5 da mão e não podem ir para a reserva.

## Como os dados são salvos

Cada jogador tem uma chave na metadata da sala: `com.daggercards/player/<playerId>`, com classe,
nível, cartas da mão (máx. 5), cartas da reserva, itens e cartas marcadas como usadas. Isso persiste entre
sessões e permite que o mestre veja as mãos de todos.

## Cartas criadas pelo mestre

O mestre abre **Criar carta** (botão na visão do mestre ou ação na barra da ferramenta) e cria:

- **Carta de domínio**: domínio, tipo, nível, custo de troca, descrição e controles (Esperança,
  Estresse, caixa Usada ou nenhum). Pode entrar no **catálogo** (aparece em "Escolher cartas" para
  todos com o domínio ou para um jogador) e/ou ser **enviada direto** — vai para a mão, ou para a
  reserva se a mão estiver cheia. Conta no limite de 5 da mão.
- **Pergaminho**: sem domínio (o mestre só escolhe qual efeito visual aparece no mapa), com nível,
  custo, descrição e controles. Não conta no limite da mão. Com **Uso único**, ao ser usado (botão
  "Usar" ou jogado no mapa) ele sai da mão e volta para a reserva, de onde pode ser puxado de novo.
- **Item**: só nome e descrição; aparece no monte **Itens** ao lado da reserva. Com **Uso único**,
  o botão "Usar" tira o item do jogador (ele continua na biblioteca do mestre).

No catálogo e no envio aparecem só os jogadores que estão na sala agora.

## Custo de troca

Ao puxar uma carta da reserva para a mão (Trocar ou Mover para a mão), se o custo de troca for 1
ou mais, o jogador responde se está num descanso. No descanso não há custo; fora dele o custo é
marcado automaticamente no Estresse (até o máximo) e a mesa recebe o aviso.

Tudo fica na biblioteca do mestre, numa única chave da sala (`com.daggercards/custom`); os jogadores
guardam só os ids (`x-…`). Excluir uma carta da biblioteca também a tira de todos os jogadores. A
metadata da sala do Owlbear tem limite de 16 KB no total; o rodapé da tela mostra o espaço usado.

## Licença e créditos

- O código do DaggerCards está sob a licença MIT — veja [LICENSE](LICENSE).
- `src/vendor/pixelfx/` é uma cópia do [pixelfx](https://github.com/patch-gg/pixelfx), também MIT,
  com a licença e os avisos originais na própria pasta (`LICENSE`, `NOTICE.md`, `SOURCE.md`).
- Daggerheart e os textos das cartas de domínio pertencem à Darrington Press / Critical Role.
  Este é um projeto de fã, sem fins lucrativos e não oficial, sem vínculo com a Darrington Press.
