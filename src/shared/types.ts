export type DomainId =
  | "arcano"
  | "codice"
  | "esplendor"
  | "falange"
  | "graca"
  | "lamina"
  | "meia-noite"
  | "pavor"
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
  | { kind: "spend"; resource: Resource; amount: number | "var" }
  /** Uso único: botão "Usar" (pergaminho volta para a reserva; item sai dos itens). */
  | { kind: "consume" };

export interface CardDef {
  id: string;
  name: string;
  domain: DomainId;
  level: number;
  type: CardType;
  /** Custo de troca: Fadiga marcada para puxar a carta da reserva para a mão. */
  swapCost: number;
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
  /**
   * Cartas criadas pelo mestre que não são de domínio:
   * - "scroll" (pergaminho): sem domínio e fora do limite da mão; `domain` só escolhe o efeito visual;
   * - "item": só nome e texto; fica na área "Itens" (fora da mão e da reserva).
   */
  kind?: "scroll" | "item";
  /** Criada pelo mestre (definição guardada na metadata da sala). */
  custom?: boolean;
  /** Uso único: o pergaminho volta para a reserva; o item sai dos itens do jogador. */
  singleUse?: boolean;
}

export type CustomKind = "domain" | "scroll" | "item";

/**
 * Carta criada pelo mestre, como fica guardada na sala (biblioteca do mestre).
 * Vira um CardDef em src/data/cards/custom.ts.
 */
export interface CustomCardData {
  /** Sempre começa com CUSTOM_ID_PREFIX. */
  id: string;
  kind: CustomKind;
  name: string;
  text: string;
  /** Carta de domínio: o domínio. Pergaminho: domínio cujo efeito visual aparece ao jogar no mapa. */
  domain?: DomainId;
  cardType?: CardType;
  level?: number;
  /** Custo de troca (Estresse marcado para puxar a carta da reserva fora de um descanso). */
  cost?: number;
  /** Controles escolhidos pelo mestre (caixa Usada e/ou gastos). */
  controls?: CardControl[];
  /** Pergaminho ou item de uso único. */
  singleUse?: boolean;
  /**
   * Carta de domínio no catálogo da escolha de cartas: "all" (todos com o domínio) ou o id de
   * um jogador. Ausente = fora do catálogo (o mestre envia direto).
   */
  catalog?: string;
  createdAt: number;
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
  /** Itens recebidos do mestre (área "Itens", fora da mão e da reserva). */
  items?: string[];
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
  /** Cópia da carta quando ela foi criada pelo mestre (a camada de efeitos não lê a sala). */
  card?: CardDef;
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
