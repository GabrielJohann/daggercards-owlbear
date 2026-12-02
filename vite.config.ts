import { resolve } from "node:path";
import { defineConfig } from "vite";

// Cada página HTML vira uma entrada do build:
// - background.html: script invisível que registra a ferramenta no Owlbear Rodeo
// - hand.html: popover com a "mão" de cartas (parte de baixo da tela)
// - setup.html: modal de escolha de classe, nível e cartas
// - swap.html: modal do baralho reserva (troca de cartas)
// - fx.html: camada transparente com os efeitos das cartas jogadas
// - library.html: modal do mestre para criar cartas, pergaminhos e itens (biblioteca do mestre)
export default defineConfig({
  server: {
    // O Owlbear Rodeo carrega a extensão a partir do próprio domínio
    cors: { origin: "https://www.owlbear.rodeo" },
  },
  build: {
    rolldownOptions: {
      input: {
        background: resolve(import.meta.dirname, "background.html"),
        hand: resolve(import.meta.dirname, "hand.html"),
        setup: resolve(import.meta.dirname, "setup.html"),
        swap: resolve(import.meta.dirname, "swap.html"),
        fx: resolve(import.meta.dirname, "fx.html"),
        settings: resolve(import.meta.dirname, "settings.html"),
        library: resolve(import.meta.dirname, "library.html"),
      },
    },
  },
});
