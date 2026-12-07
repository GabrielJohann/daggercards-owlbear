import type { Domain, DomainId } from "../shared/types";

/** Domínios e suas cores principais (conforme as faixas do livro). */
export const DOMAINS: Record<DomainId, Domain> = {
  arcano: { id: "arcano", name: "Arcano", color: "#5b2d8a", onColor: "#ffffff" },
  codice: { id: "codice", name: "Códice", color: "#2c5aa0", onColor: "#ffffff" },
  esplendor: { id: "esplendor", name: "Esplendor", color: "#d4a62a", onColor: "#1d1a10" },
  falange: { id: "falange", name: "Falange", color: "#9a9ea6", onColor: "#16181d" },
  graca: { id: "graca", name: "Graça", color: "#a3306d", onColor: "#ffffff" },
  lamina: { id: "lamina", name: "Lâmina", color: "#b0272d", onColor: "#ffffff" },
  "meia-noite": { id: "meia-noite", name: "Meia-Noite", color: "#26262c", onColor: "#ffffff" },
  pavor: { id: "pavor", name: "Pavor", color: "#4a1942", onColor: "#ffffff" },
  sabedoria: { id: "sabedoria", name: "Sabedoria", color: "#2e7a3c", onColor: "#ffffff" },
  valor: { id: "valor", name: "Valor", color: "#d86f1d", onColor: "#ffffff" },
};

export const DOMAIN_ORDER: DomainId[] = [
  "arcano",
  "codice",
  "esplendor",
  "falange",
  "graca",
  "lamina",
  "meia-noite",
  "sabedoria",
  "valor",
  "pavor",
];
