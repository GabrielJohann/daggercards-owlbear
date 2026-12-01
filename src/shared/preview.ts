import type { PlayerCardState } from "./types";

/**
 * Dados de exemplo usados quando as páginas são abertas FORA do Owlbear Rodeo
 * (ex.: http://localhost:5173/hand.html?role=gm), só para desenvolver o visual.
 */
export const PREVIEW_PLAYER_ID = "preview-player";

export function previewStates(): PlayerCardState[] {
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
      ],
      vault: ["codice-livro-de-sitil"],
      used: { "esplendor-novo-folego": true },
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
