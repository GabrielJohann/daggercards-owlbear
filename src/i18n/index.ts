import { STRINGS, type StringKey } from "./strings";

/**
 * Idioma da interface e das cartas: português (original) ou inglês.
 *
 * A escolha é de cada pessoa e fica salva no navegador dela (localStorage). Todas as janelas
 * da extensão são do mesmo endereço, então quando uma muda o idioma as outras recebem o
 * evento "storage" e se redesenham.
 */
export type Lang = "pt" | "en";

export const LANGS: Lang[] = ["pt", "en"];
export const LANG_LABEL: Record<Lang, string> = { pt: "Português", en: "English" };

const STORAGE_KEY = "daggercards.lang";

function detect(): Lang {
  return navigator.language?.toLowerCase().startsWith("pt") ? "pt" : "en";
}

export function getLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "pt" || saved === "en") return saved;
  } catch {
    // localStorage indisponível: usa o idioma do navegador
  }
  return detect();
}

const listeners = new Set<(lang: Lang) => void>();

export function setLang(lang: Lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // ignora
  }
  listeners.forEach((fn) => fn(lang));
}

/** Avisa quando o idioma muda (nesta janela ou em outra janela da extensão). */
export function onLangChange(fn: (lang: Lang) => void) {
  listeners.add(fn);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) fn(getLang());
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(fn);
    window.removeEventListener("storage", onStorage);
  };
}

/** Texto da interface no idioma atual. `{nome}` no texto é trocado por params.nome. */
export function t(key: StringKey, params: Record<string, string | number> = {}): string {
  const lang = getLang();
  const raw = STRINGS[lang][key] ?? STRINGS.pt[key] ?? key;
  return raw.replace(/\{(\w+)\}/g, (_, k) => String(params[k] ?? `{${k}}`));
}

/** Botão compacto para trocar de idioma (PT ⇄ EN). Ação: data-action="lang". */
export function renderLangToggle(): string {
  const lang = getLang();
  return `<button class="lang-toggle" data-action="lang" title="${t("lang.switch")}">${lang === "pt" ? "PT" : "EN"} ⇄ ${lang === "pt" ? "EN" : "PT"}</button>`;
}

export function toggleLang() {
  setLang(getLang() === "pt" ? "en" : "pt");
}
