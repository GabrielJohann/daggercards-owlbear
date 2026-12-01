import type { CharacterClass, DomainId, PlayerCardState } from "../shared/types";

/** Classe em que o jogador escolhe os próprios domínios (até MAX_CUSTOM_DOMAINS). */
export const CUSTOM_CLASS_ID = "custom";
export const MAX_CUSTOM_DOMAINS = 3;

/**
 * Classes e seus domínios.
 * PROVISÓRIO: baseado no livro básico em inglês — será substituído pela lista enviada pelo usuário.
 */
export const CLASSES: CharacterClass[] = [
  { id: "bardo", name: "Bardo", domains: ["graca", "codice"] },
  { id: "druida", name: "Druida", domains: ["sabedoria", "arcano"] },
  { id: "guardiao", name: "Guardião", domains: ["valor", "lamina"] },
  { id: "patrulheiro", name: "Patrulheiro", domains: ["falange", "sabedoria"] },
  { id: "ladino", name: "Ladino", domains: ["meia-noite", "graca"] },
  { id: "serafim", name: "Serafim", domains: ["esplendor", "valor"] },
  { id: "feiticeiro", name: "Feiticeiro", domains: ["arcano", "meia-noite"] },
  { id: "guerreiro", name: "Guerreiro", domains: ["lamina", "falange"] },
  { id: "mago", name: "Mago", domains: ["codice", "esplendor"] },
  { id: CUSTOM_CLASS_ID, name: "Custom", domains: [] },
];

export function getClass(id: string | undefined): CharacterClass | undefined {
  return CLASSES.find((c) => c.id === id);
}

/** Domínios do personagem: os da classe, ou os escolhidos na classe Custom. */
export function domainsOf(state: Pick<PlayerCardState, "classId" | "customDomains"> | undefined): DomainId[] {
  if (!state) return [];
  if (state.classId === CUSTOM_CLASS_ID) return (state.customDomains ?? []).slice(0, MAX_CUSTOM_DOMAINS);
  return getClass(state.classId)?.domains ?? [];
}
