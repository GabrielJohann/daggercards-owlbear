/** Prefixo único da extensão (usado em ids de ferramenta, popover, metadata...). */
export const ID = "com.daggercards";

export const TOOL_ID = `${ID}/tool`;
export const MODE_ID = `${ID}/mode/hand`;
export const ACTION_SETUP_ID = `${ID}/action/setup`;

export const HAND_POPOVER_ID = `${ID}/popover/hand`;
export const SETUP_MODAL_ID = `${ID}/modal/setup`;
export const SWAP_MODAL_ID = `${ID}/modal/swap`;
export const LIBRARY_MODAL_ID = `${ID}/modal/library`;
export const ACTION_LIBRARY_ID = `${ID}/action/library`;

export const FX_MODAL_ID = `${ID}/modal/fx`;
export const SETTINGS_MODAL_ID = `${ID}/modal/settings`;

/** Canal de broadcast usado para avisar a mesa quando alguém gasta Esperança/Estresse. */
export const SPEND_CHANNEL = `${ID}/spend`;
/** Carta jogada no tabuleiro (enviado para todos). */
export const PLAY_CHANNEL = `${ID}/play`;
/** Arrastar carta (local: mão → camada de efeitos). */
export const DRAG_CHANNEL = `${ID}/drag`;
/** Background → camada de efeitos (local). */
export const FX_IN_CHANNEL = `${ID}/fx-in`;
/** Camada de efeitos → background (local). */
export const FX_OUT_CHANNEL = `${ID}/fx-out`;

/** Distância do fundo da tela até a mão, para ficar acima da barra inferior do Owlbear Rodeo. */
export const HAND_BOTTOM_OFFSET = 64;

/** Prefixo das chaves de metadata da sala, uma chave por jogador. */
export const PLAYER_STATE_PREFIX = `${ID}/player/`;

/** Chave da metadata da sala com as cartas criadas pelo mestre (biblioteca do mestre). */
export const CUSTOM_CARDS_KEY = `${ID}/custom`;
/** Prefixo dos ids das cartas criadas pelo mestre. */
export const CUSTOM_ID_PREFIX = "x-";
/** Tamanho máximo da metadata da sala no Owlbear Rodeo (bytes). */
export const ROOM_METADATA_LIMIT = 16 * 1024;

/** Máximo de cartas na mão. O excedente vai para o baralho reserva. */
export const MAX_HAND = 5;

export const MIN_LEVEL = 1;
export const MAX_LEVEL = 10;
