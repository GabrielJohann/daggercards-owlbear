export type DomainId =
  | "arcano"
  | "codice"
  | "esplendor"
  | "falange"
  | "graca"
  | "lamina"
  | "meia-noite"
  | "sabedoria"
  | "valor";

export interface Domain {
  id: DomainId;
  name: string;
  /** Cor principal do domínio (faixa do topo da carta). */
  color: string;
  /** Cor do texto sobre a cor principal (para manter contraste). */
  onColor: string;
}

export interface CharacterClass {
  id: string;
  name: string;
  /** Domínios da classe. A classe "Custom" não tem fixos: o jogador escolhe até 3. */
  domains: DomainId[];
}

export type CardType = "Feitiço" | "Talento" | "Grimório";

export type Resource = "hope" | "stress";

/**
 * Controles exibidos abaixo da carta:
 * - checkbox: marcar a carta como usada (ex.: "uma vez por descanso")
 * - spend: botão que gasta Esperança ou marca Fadiga.
 *   `amount: "var"` = quantidade variável (o jogador escolhe antes de gastar).
 */
export type CardControl =
  | { kind: "checkbox"; label: string }
  | { kind: "spend"; resource: Resource; amount: number | "var" };

export interface CardDef {
  id: string;
  name: string;
  domain: DomainId;
  level: number;
  type: CardType;
  /** Custo de troca: Fadiga marcada para puxar a carta da reserva para a mão. */
  recallCost: number;
  /**
   * Texto da carta. Formatação simples:
   * - linhas separadas por "\n" viram parágrafos
   * - linhas iniciadas com "- " viram itens de lista
   * - *Texto:* vira destaque (nome de habilidade de grimório)
   */
  text: string;
  controls: CardControl[];
  /** Não conta no limite de cartas da mão e não pode ir para a reserva (ex.: Notoriedade). */
  noLimit?: boolean;
}

/** Estado salvo por jogador na metadata da sala. Guarda apenas ids para economizar espaço. */
export interface PlayerCardState {
  playerId: string;
  playerName: string;
  classId: string;
  level: number;
  /** Cartas na mão (máx. MAX_HAND, sem contar cartas `noLimit`), na ordem exibida. */
  hand: string[];
  /** Cartas selecionadas além do limite da mão (baralho reserva). */
  vault: string[];
  /** Cartas marcadas como usadas. */
  used: Record<string, boolean>;
  /** Domínios escolhidos na classe "Custom" (até 3). */
  customDomains?: DomainId[];
  /** Marcadores de Esperança e Estresse do personagem. */
  resources?: Resources;
  /** Preferências dos efeitos das cartas deste jogador. */
  fx?: FxSettings;
  updatedAt: number;
}

export interface Resources {
  hope: number;
  hopeMax: number;
  stress: number;
  stressMax: number;
}

export type FxSize = "small" | "medium" | "large";

/** Configurações antigas: "classic" = efeitos suaves, "pixel" = pixel art. */
export type FxStyle = "classic" | "pixel";

export interface FxSettings {
  /** false = ao jogar a carta aparece só a carta no canto da tela, sem efeito no mapa. */
  enabled: boolean;
  /** Legado (antes da escolha por domínio). Usado só quando `variants` não define o domínio. */
  style?: FxStyle;
  /** Animação escolhida para cada domínio (id do catálogo, ou "classic" para o efeito suave). */
  variants?: Partial<Record<DomainId, string>>;
  size: FxSize;
  /** Cor personalizada (#rrggbb). null = cores originais da animação. */
  color: string | null;
}

/** Carta jogada no tabuleiro. `position` está em coordenadas da cena (iguais para todos). */
export interface PlayEvent {
  id: string;
  cardId: string;
  playerId: string;
  playerName: string;
  position: { x: number; y: number };
  /** Preferências do jogador no momento da jogada (todos veem o mesmo efeito). */
  fx: FxSettings;
  at: number;
}

/**
 * Mensagens locais enquanto o jogador arrasta uma carta (x/y = coordenadas da tela do Owlbear).
 * source "hand": enviado pela mão; source "board": enviado pelo background, que detecta
 * o movimento/clique do mouse sobre o tabuleiro enquanto a carta está "armada".
 */
export type DragMessage =
  | { type: "start"; cardId: string }
  | { type: "move"; cardId: string; x: number; y: number; outside: boolean; source?: "hand" | "board" }
  | { type: "end"; cardId: string; played: boolean; x?: number; y?: number; source: "hand" | "board" }
  /** Esc pressionado na mão (o foco do teclado costuma ficar nela depois do arrasto). */
  | { type: "cancel" };

/** Background → camada de efeitos. Cada mensagem espera um "ack" para confirmar que a camada está viva. */
export type FxInMessage = { type: "play"; event: PlayEvent } | { type: "ping"; id: string };
/** `instance` identifica cada abertura da camada (mensagens de aberturas antigas são ignoradas). */
export type FxOutMessage =
  | { type: "ready"; instance: string }
  | { type: "closed"; instance: string }
  | { type: "ack"; id: string };

export interface SpendMessage {
  playerName: string;
  /** Para quem recebe mostrar o nome da carta no próprio idioma. */
  cardId?: string;
  cardName: string;
  resource: Resource;
  amount: number;
}
