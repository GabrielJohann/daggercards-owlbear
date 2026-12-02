import OBR from "@owlbear-rodeo/sdk";
import {
  FX_MODAL_ID,
  HAND_BOTTOM_OFFSET,
  HAND_POPOVER_ID,
  LIBRARY_MODAL_ID,
  SETTINGS_MODAL_ID,
  SETUP_MODAL_ID,
  SWAP_MODAL_ID,
} from "./constants";

/** Ponto (coordenadas da tela do Owlbear) onde o centro-inferior da mão é ancorado. */
export interface HandAnchor {
  left: number;
  top: number;
}

export function handAnchorFor(viewportWidth: number, viewportHeight: number): HandAnchor {
  return { left: Math.round(viewportWidth / 2), top: Math.round(viewportHeight - HAND_BOTTOM_OFFSET) };
}

/**
 * Abre (ou reabre, ao mudar o tamanho da janela) a mão na parte de baixo da tela.
 * A âncora vai na URL para a página da mão saber exatamente onde está — isso é usado
 * para converter a posição em que a carta foi solta em coordenadas do tabuleiro.
 */
export async function openHandPopover() {
  const [width, height] = await Promise.all([OBR.viewport.getWidth(), OBR.viewport.getHeight()]);
  const anchor = handAnchorFor(width, height);
  await OBR.popover.open({
    id: HAND_POPOVER_ID,
    url: `/hand.html?ax=${anchor.left}&ay=${anchor.top}&vw=${width}&vh=${height}`,
    // Tamanho inicial (minimizado). A própria página ajusta o tamanho depois.
    width: 320,
    height: 64,
    anchorReference: "POSITION",
    anchorPosition: anchor,
    anchorOrigin: { horizontal: "CENTER", vertical: "BOTTOM" },
    transformOrigin: { horizontal: "CENTER", vertical: "BOTTOM" },
    hidePaper: true,
    disableClickAway: true,
    marginThreshold: 8,
  });
}

export function closeHandPopover() {
  return OBR.popover.close(HAND_POPOVER_ID);
}

export function openSetupModal() {
  return OBR.modal.open({ id: SETUP_MODAL_ID, url: "/setup.html", width: 1000, height: 760 });
}

export function openSwapModal() {
  return OBR.modal.open({ id: SWAP_MODAL_ID, url: "/swap.html", width: 1060, height: 720 });
}

/** Criação de cartas (só o mestre). */
export function openLibraryModal() {
  return OBR.modal.open({ id: LIBRARY_MODAL_ID, url: "/library.html", width: 1200, height: 800 });
}

export function openSettingsModal() {
  return OBR.modal.open({ id: SETTINGS_MODAL_ID, url: "/settings.html", width: 580, height: 760 });
}

/**
 * Camada de efeitos: tela cheia, transparente e sem capturar o mouse.
 * Cada abertura usa um id próprio (`instance`), para nunca colidir com uma camada
 * anterior que ainda esteja fechando.
 */
export function newFxInstanceId() {
  return `${FX_MODAL_ID}/${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

export function openFxOverlay(instance: string) {
  return OBR.modal.open({
    id: instance,
    url: `/fx.html?instance=${encodeURIComponent(instance)}`,
    fullScreen: true,
    hidePaper: true,
    hideBackdrop: true,
    disablePointerEvents: true,
  });
}
