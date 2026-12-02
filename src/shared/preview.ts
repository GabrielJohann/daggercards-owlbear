import { setCustomCards } from "../data/cards/custom";
import type { CustomCardData, PlayerCardState } from "./types";

/**
 * Dados de exemplo usados quando as páginas são abertas FORA do Owlbear Rodeo
 * (ex.: http://localhost:5173/hand.html?role=gm), só para desenvolver o visual.
 */
export const PREVIEW_PLAYER_ID = "preview-player";

/** Cartas criadas pelo mestre de exemplo (catálogo, pergaminho, item e um guardado na biblioteca). */
export function previewCustomCards(): CustomCardData[] {
  return [
    {
      id: "x-prev-dom",
      kind: "domain",
      name: "Selo do Arquivista",
      text: "Gaste 1 Ponto de Esperança para lembrar de um texto que você já leu, palavra por palavra.",
      domain: "codice",
      cardType: "Grimório",
      level: 1,
      cost: 1,
      controls: [{ kind: "spend", resource: "hope", amount: 1 }],
      catalog: "all",
      createdAt: 1,
    },
    {
      id: "x-prev-scroll",
      kind: "scroll",
      name: "Pergaminho de Bola de Fogo",
      text: "Faça um teste de conjuração contra todos os alvos próximos de um ponto distante. Em um sucesso, cause 2d10 de dano mágico.",
      domain: "lamina",
      level: 3,
      cost: 0,
      controls: [{ kind: "spend", resource: "stress", amount: 1 }],
      singleUse: true,
      createdAt: 2,
    },
    {
      id: "x-prev-item",
      kind: "item",
      name: "Poção de Cura Menor",
      text: "Beba para recuperar 1d4 Pontos de Vida.",
      singleUse: true,
      createdAt: 3,
    },
    {
      id: "x-prev-lib",
      kind: "scroll",
      name: "Pergaminho de Luz",
      text: "Uma luz suave ilumina o ambiente até o fim da cena.",
      domain: "esplendor",
      level: 1,
      cost: 0,
      controls: [{ kind: "checkbox", label: "Usada" }],
      createdAt: 4,
    },
  ];
}

export function previewStates(): PlayerCardState[] {
  setCustomCards(previewCustomCards());
  return [
    {
      playerId: PREVIEW_PLAYER_ID,
      playerName: "Bruno",
      classId: "mago",
      level: 3,
      hand: [
        "codice-livro-de-illiat",
        "esplendor-raio-luminoso",
        "codice-livro-de-korvax",
        "esplendor-maos-curativas",
        "esplendor-novo-folego",
        "x-prev-scroll",
      ],
      vault: ["codice-livro-de-sitil"],
      used: { "esplendor-novo-folego": true },
      items: ["x-prev-item"],
      resources: { hope: 3, hopeMax: 6, stress: 2, stressMax: 7 },
      updatedAt: Date.now(),
    },
    {
      playerId: "preview-player-2",
      playerName: "Ana",
      classId: "guardiao",
      level: 2,
      hand: ["valor-sou-seu-escudo", "lamina-turbilhao", "valor-presenca-corajosa"],
      vault: [],
      used: {},
      updatedAt: Date.now(),
    },
  ];
}

export function previewRole(): "GM" | "PLAYER" {
  return new URLSearchParams(location.search).get("role")?.toLowerCase() === "gm" ? "GM" : "PLAYER";
}
