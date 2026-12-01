# pixelfx (vendored)

Cópia parcial de https://github.com/patch-gg/pixelfx (v0.3.1, branch `main`), licença MIT (ver LICENSE e NOTICE.md).

Copiado em 2026-12-01 direto do repositório (o npm 12 bloqueia instalar pacotes do GitHub). Contém só o
motor (`core/`). Os efeitos da biblioteca são de visão lateral; os efeitos das cartas são próprios, vistos
de cima, e ficam em `src/fx/pixelTopDown.ts` (usam o `Painter` daqui).

O código foi revisado: não faz requisições de rede, não usa eval e não acessa o DOM.

## Alteração local

- `core/painter.js` → `line()`: ignora linhas com coordenadas NaN/Infinity e limita o laço. Sem isso, o efeito
  `shadow/shadow-tendrils` com seed 11 entrava em laço infinito e travava a extensão inteira.
