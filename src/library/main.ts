import OBR, { type Metadata } from "@owlbear-rodeo/sdk";
import "../styles/base.css";
import "../styles/card.css";
import "../styles/modal.css";
import "./library.css";
import { getCard } from "../data/cards";
import { USED } from "../data/cards/builder";
import {
  customCardList,
  customCardsMetadata,
  getCustomData,
  newCustomId,
  setCustomCards,
  toCardDef,
} from "../data/cards/custom";
import { DOMAIN_ORDER } from "../data/domains";
import { onLangChange, renderLangToggle, t, toggleLang } from "../i18n";
import { cardName, cardTypeLabel, domainName } from "../i18n/content";
import type { StringKey } from "../i18n/strings";
import { cardColors, escapeHtml, renderCard } from "../shared/cardView";
import { renderKeepingScroll } from "../shared/dom";
import { LIBRARY_MODAL_ID, MAX_LEVEL, MIN_LEVEL, ROOM_METADATA_LIMIT } from "../shared/constants";
import { previewCustomCards, previewRole, previewStates } from "../shared/preview";
import { metadataBytes, normalizeState, statesFromMetadata, statesMetadata } from "../shared/storage";
import type { CardControl, CardType, CustomCardData, CustomKind, DomainId, PlayerCardState } from "../shared/types";

/**
 * Criação de cartas (só o mestre).
 *
 * - Carta de domínio: entra no catálogo da escolha de cartas (de todos ou de um jogador) e/ou é
 *   enviada direto para a mão (ou reserva, se a mão estiver cheia) dos jogadores.
 * - Pergaminho: sem domínio, fora do limite da mão; pode ser de uso único (volta para a reserva).
 * - Item: só nome e descrição; vai para a área "Itens" do jogador.
 *
 * Tudo fica guardado na biblioteca do mestre (metadata da sala, ver data/cards/custom.ts) até
 * ser enviado — e continua lá depois, para poder ser enviado de novo ou editado.
 */

const LIVE = OBR.isAvailable;
const app = document.getElementById("app")!;

const CARD_TYPES: CardType[] = ["Feitiço", "Talento", "Grimório"];
const AMOUNTS = ["1", "2", "3", "4", "5", "var"] as const;
const MAX_COST = 5;

type Amount = (typeof AMOUNTS)[number];

interface Draft {
  kind: CustomKind;
  name: string;
  text: string;
  domain: DomainId;
  cardType: CardType;
  level: number;
  cost: number;
  /** Pergaminho: domínio do efeito visual. */
  effect: DomainId;
  hopeOn: boolean;
  hopeAmount: Amount;
  stressOn: boolean;
  stressAmount: Amount;
  usedBox: boolean;
  singleUse: boolean;
  /** "" = fora do catálogo, "all" ou id de jogador. */
  catalog: string;
  /** Ao salvar: "" = só guardar, "all" ou id de jogador. */
  sendTo: string;
}

type Filter = "all" | CustomKind;

interface LibraryView {
  role: "GM" | "PLAYER";
  states: PlayerCardState[];
  online: Set<string>;
  metadata: Metadata;
  draft: Draft;
  editingId?: string;
  filter: Filter;
  /** Destino escolhido em cada linha da biblioteca. */
  rowTargets: Map<string, string>;
  confirmDelete?: string;
  message?: { text: string; error?: boolean };
  busy: boolean;
}

let view: LibraryView;

const kindLabel = (kind: CustomKind) => t(`kind.${kind}` as StringKey);

function emptyDraft(kind: CustomKind = "domain"): Draft {
  return {
    kind,
    name: "",
    text: "",
    domain: "arcano",
    cardType: "Feitiço",
    level: 1,
    cost: kind === "scroll" ? 0 : 1,
    effect: "arcano",
    hopeOn: false,
    hopeAmount: "1",
    stressOn: false,
    stressAmount: "1",
    usedBox: false,
    singleUse: kind === "scroll",
    catalog: "",
    sendTo: "",
  };
}

const toAmount = (amount: number | "var"): Amount =>
  amount === "var" ? "var" : (String(Math.max(1, Math.min(5, amount))) as Amount);
const fromAmount = (amount: Amount): number | "var" => (amount === "var" ? "var" : Number(amount));

function draftFromData(data: CustomCardData): Draft {
  const draft = emptyDraft(data.kind);
  const hope = data.controls?.find((c) => c.kind === "spend" && c.resource === "hope");
  const stress = data.controls?.find((c) => c.kind === "spend" && c.resource === "stress");
  return {
    ...draft,
    name: data.name,
    text: data.text,
    domain: data.kind === "domain" ? (data.domain ?? "arcano") : draft.domain,
    effect: data.kind === "scroll" ? (data.domain ?? "arcano") : draft.effect,
    cardType: data.cardType ?? "Feitiço",
    level: data.level ?? 1,
    cost: data.cost ?? 0,
    hopeOn: Boolean(hope),
    hopeAmount: hope?.kind === "spend" ? toAmount(hope.amount) : "1",
    stressOn: Boolean(stress),
    stressAmount: stress?.kind === "spend" ? toAmount(stress.amount) : "1",
    usedBox: Boolean(data.controls?.some((c) => c.kind === "checkbox")),
    singleUse: Boolean(data.singleUse),
    catalog: data.catalog ?? "",
  };
}

function draftToData(draft: Draft, id: string, createdAt: number): CustomCardData {
  const base = { id, kind: draft.kind, name: draft.name.trim(), text: draft.text.trim(), createdAt };
  if (draft.kind === "item") return draft.singleUse ? { ...base, singleUse: true } : base;

  const controls: CardControl[] = [];
  if (draft.usedBox) controls.push(USED);
  if (draft.hopeOn) controls.push({ kind: "spend", resource: "hope", amount: fromAmount(draft.hopeAmount) });
  if (draft.stressOn) controls.push({ kind: "spend", resource: "stress", amount: fromAmount(draft.stressAmount) });

  const shared = { ...base, level: draft.level, cost: draft.cost, controls };
  if (draft.kind === "scroll") return { ...shared, domain: draft.effect, singleUse: draft.singleUse };
  return {
    ...shared,
    domain: draft.domain,
    cardType: draft.cardType,
    ...(draft.catalog ? { catalog: draft.catalog } : {}),
  };
}

// ---------------------------------------------------------------------------
// Jogadores
// ---------------------------------------------------------------------------

/** Jogadores que podem receber cartas: na mesa e que já escolheram cartas. */
function targets(): PlayerCardState[] {
  return LIVE ? view.states.filter((s) => view.online.has(s.playerId)) : view.states;
}

/**
 * Jogadores do catálogo: só os que estão na mesa agora. Se a carta em edição já estava no
 * catálogo de alguém que saiu, essa pessoa continua na lista para não perder a escolha.
 */
function catalogPlayers(current: string): PlayerCardState[] {
  const list = targets();
  const kept = view.states.find((s) => s.playerId === current && !list.includes(s));
  return kept ? [...list, kept] : list;
}

function playerName(playerId: string): string {
  return view.states.find((s) => s.playerId === playerId)?.playerName ?? "?";
}

/** Quem tem a carta (mão, reserva ou itens), entre todos os estados salvos na sala. */
function holders(cardId: string): string[] {
  return view.states
    .filter((s) => [...s.hand, ...s.vault, ...(s.items ?? [])].includes(cardId))
    .map((s) => s.playerName);
}

// ---------------------------------------------------------------------------
// Render
// ---------------------------------------------------------------------------

const opt = (value: string, label: string, selected: boolean, disabled = false) =>
  `<option value="${escapeHtml(value)}" ${selected ? "selected" : ""} ${disabled ? "disabled" : ""}>${escapeHtml(label)}</option>`;

function targetOptions(selected: string, firstLabel: string): string {
  const list = targets();
  return [
    opt("", firstLabel, selected === ""),
    opt("all", t("lib.sendAll"), selected === "all", list.length === 0),
    ...list.map((s) => opt(s.playerId, t("lib.sendTo", { name: s.playerName }), selected === s.playerId)),
  ].join("");
}

function renderAmount(field: "hopeAmount" | "stressAmount", value: Amount, disabled: boolean) {
  return `
    <select data-field="${field}" ${disabled ? "disabled" : ""}>
      ${AMOUNTS.map((a) => opt(a, a === "var" ? t("lib.variable") : a, a === value)).join("")}
    </select>`;
}

function renderForm(): string {
  const d = view.draft;
  const editing = Boolean(view.editingId);
  const kindTabs = (["domain", "scroll", "item"] as CustomKind[])
    .map(
      (k) => `
        <button class="kind-tab ${d.kind === k ? "is-active" : ""}" data-action="kind" data-kind="${k}"
                ${editing && d.kind !== k ? "disabled" : ""}>${kindLabel(k)}</button>`,
    )
    .join("");

  const levels = Array.from({ length: MAX_LEVEL - MIN_LEVEL + 1 }, (_, i) => MIN_LEVEL + i);
  const costs = Array.from({ length: MAX_COST + 1 }, (_, i) => i);
  const domainSelect = (field: "domain" | "effect", value: DomainId) => `
    <select data-field="${field}">
      ${DOMAIN_ORDER.map((dm) => opt(dm, domainName(dm), dm === value)).join("")}
    </select>`;

  const levelCost =
    d.kind === "item"
      ? ""
      : `
        <div class="field-row">
          <label class="field">
            <span>${t("lib.level")}</span>
            <select data-field="level">${levels.map((n) => opt(String(n), String(n), n === d.level)).join("")}</select>
          </label>
          <label class="field" title="${escapeHtml(t("lib.costHint"))}">
            <span>${t("lib.cost")}</span>
            <select data-field="cost">${costs.map((n) => opt(String(n), `◆ ${n}`, n === d.cost)).join("")}</select>
          </label>
        </div>`;

  const domainFields =
    d.kind === "domain"
      ? `
        <div class="field-row">
          <label class="field"><span>${t("lib.domain")}</span>${domainSelect("domain", d.domain)}</label>
          <label class="field">
            <span>${t("lib.type")}</span>
            <select data-field="cardType">${CARD_TYPES.map((ct) => opt(ct, cardTypeLabel(ct), ct === d.cardType)).join("")}</select>
          </label>
        </div>`
      : d.kind === "scroll"
        ? `<label class="field"><span>${t("lib.effect")}</span>${domainSelect("effect", d.effect)}</label>`
        : "";

  const controls =
    d.kind === "item"
      ? ""
      : `
        <fieldset class="field controls">
          <legend>${t("lib.controls")}</legend>
          <label class="check check--hope">
            <input type="checkbox" data-field="hopeOn" ${d.hopeOn ? "checked" : ""} /> ✦ ${t("lib.ctlHope")}
            ${renderAmount("hopeAmount", d.hopeAmount, !d.hopeOn)}
          </label>
          <label class="check check--stress">
            <input type="checkbox" data-field="stressOn" ${d.stressOn ? "checked" : ""} /> ◆ ${t("lib.ctlStress")}
            ${renderAmount("stressAmount", d.stressAmount, !d.stressOn)}
          </label>
          <label class="check">
            <input type="checkbox" data-field="usedBox" ${d.usedBox ? "checked" : ""} /> ${t("lib.ctlUsed")}
          </label>
          <small class="muted">${t("lib.controlsHint")}</small>
        </fieldset>`;

  const singleUse =
    d.kind !== "domain"
      ? `
        <label class="check check--block">
          <input type="checkbox" data-field="singleUse" ${d.singleUse ? "checked" : ""} />
          <span><strong>${t("lib.singleUse")}</strong><small class="muted">${t(d.kind === "item" ? "lib.singleUseItemHint" : "lib.singleUseHint")}</small></span>
        </label>`
      : "";

  const catalog =
    d.kind === "domain"
      ? `
        <label class="field">
          <span>${t("lib.catalog")}</span>
          <select data-field="catalog">
            ${opt("", t("lib.catalogNone"), d.catalog === "")}
            ${opt("all", t("lib.catalogAll"), d.catalog === "all")}
            ${catalogPlayers(d.catalog).map((s) => opt(s.playerId, t("lib.catalogPlayer", { name: s.playerName }), d.catalog === s.playerId)).join("")}
          </select>
          <small class="muted">${t("lib.catalogHint")}</small>
        </label>`
      : "";

  return `
    <div class="editor__form">
      <div class="kind-tabs">${kindTabs}</div>
      ${editing ? `<p class="editing">${t("lib.editing", { name: escapeHtml(getCustomData(view.editingId!)?.name ?? "") })}</p>` : ""}
      <label class="field">
        <span>${t("lib.name")}</span>
        <input type="text" data-field="name" maxlength="60" value="${escapeHtml(d.name)}" placeholder="${escapeHtml(t("lib.namePlaceholder"))}" />
      </label>
      ${domainFields}
      ${levelCost}
      <label class="field">
        <span>${t("lib.text")}</span>
        <textarea data-field="text" rows="6" maxlength="1200">${escapeHtml(d.text)}</textarea>
        <small class="muted">${t("lib.textHint")}</small>
      </label>
      ${controls}
      ${singleUse}
      ${catalog}
      <label class="field">
        <span>${t("lib.onSave")}</span>
        <select data-field="sendTo">${targetOptions(d.sendTo, t("lib.keep"))}</select>
        <small class="muted">${t("lib.targetsHint")}</small>
      </label>
      <div class="editor__actions">
        ${editing ? `<button data-action="cancel-edit">${t("lib.cancelEdit")}</button>` : ""}
        <button class="primary" data-action="save" ${view.busy ? "disabled" : ""}>${editing ? t("lib.save") : t("lib.create")}</button>
      </div>
    </div>`;
}

function renderPreviewCard(): string {
  const d = view.draft;
  const data = draftToData({ ...d, name: d.name || t("lib.namePlaceholder") }, view.editingId ?? "x-draft", 0);
  return renderCard(toCardDef(data), { showControls: true, readOnly: true });
}

function renderRow(data: CustomCardData): string {
  const card = getCard(data.id);
  if (!card) return "";
  const colors = cardColors(card);
  const meta: string[] = [kindLabel(data.kind)];
  if (data.kind === "domain") meta.push(domainName(card.domain));
  if (data.kind !== "item") meta.push(t("lib.levelShort", { n: card.level }));
  if (card.singleUse) meta.push(t("kind.singleUse"));
  const catalog =
    data.catalog === "all"
      ? t("lib.inCatalogAll")
      : data.catalog
        ? t("lib.inCatalogPlayer", { name: playerName(data.catalog) })
        : "";
  const held = holders(data.id);
  const target = view.rowTargets.get(data.id) ?? "";
  const confirming = view.confirmDelete === data.id;

  return `
    <li class="lib-row ${view.editingId === data.id ? "is-editing" : ""}" style="--domain:${colors.color}">
      <div class="lib-row__info">
        <strong>${escapeHtml(cardName(card))}</strong>
        <span class="muted">${escapeHtml(meta.join(" · "))}</span>
        ${catalog ? `<span class="lib-row__badge">${escapeHtml(catalog)}</span>` : ""}
        <span class="muted lib-row__held">${held.length ? escapeHtml(t("lib.heldBy", { list: held.join(", ") })) : t("lib.heldByNone")}</span>
      </div>
      <div class="lib-row__actions">
        <select data-row-target="${escapeHtml(data.id)}">${targetOptions(target, t("lib.chooseTarget"))}</select>
        <button class="primary" data-action="send" data-card-id="${escapeHtml(data.id)}" ${target && !view.busy ? "" : "disabled"}>${t("lib.send")}</button>
        <button data-action="edit" data-card-id="${escapeHtml(data.id)}">${t("lib.edit")}</button>
        <button class="${confirming ? "danger" : ""}" data-action="delete" data-card-id="${escapeHtml(data.id)}"
                title="${escapeHtml(t("lib.deleteTitle"))}" ${view.busy ? "disabled" : ""}>
          ${confirming ? t("lib.confirmDelete") : t("lib.delete")}
        </button>
      </div>
    </li>`;
}

function renderLibrary(): string {
  const all = [...customCardList()].sort((a, b) => b.createdAt - a.createdAt);
  const shown = view.filter === "all" ? all : all.filter((c) => c.kind === view.filter);
  const filters = (["all", "domain", "scroll", "item"] as Filter[])
    .map((f) => {
      const count = f === "all" ? all.length : all.filter((c) => c.kind === f).length;
      const label = f === "all" ? t("lib.filterAll") : kindLabel(f);
      return `<button class="filter ${view.filter === f ? "is-active" : ""}" data-action="filter" data-filter="${f}">${label} <span class="muted">${count}</span></button>`;
    })
    .join("");
  return `
    <h2>${t("lib.library")}</h2>
    <div class="filters">${filters}</div>
    ${shown.length ? `<ul class="lib-list">${shown.map(renderRow).join("")}</ul>` : `<p class="muted empty">${t("lib.empty")}</p>`}`;
}

function renderFooter(): string {
  const used = metadataBytes(view.metadata);
  const kb = (n: number) => (n / 1024).toFixed(1);
  const msg = view.message
    ? `<span class="lib-msg ${view.message.error ? "is-error" : ""}">${escapeHtml(view.message.text)}</span>`
    : "";
  return `
    <div class="summary">${msg}</div>
    <span class="space ${used > ROOM_METADATA_LIMIT * 0.85 ? "is-full" : ""}">${t("lib.space", { used: kb(used), max: kb(ROOM_METADATA_LIMIT) })}</span>`;
}

function render() {
  if (view.role !== "GM") {
    renderKeepingScroll(app, `
      <div class="modal">
        <header class="modal__header">
          <h1>${t("lib.title")}</h1>
          <button class="icon-btn" data-action="close" title="${t("lib.close")}">✕</button>
        </header>
        <div class="modal__body"><p class="muted">${t("lib.gmOnly")}</p></div>
      </div>`);
    return;
  }

  renderKeepingScroll(app, `
    <div class="modal">
      <header class="modal__header">
        <div>
          <h1>${t("lib.title")}</h1>
          <p class="muted">${t("lib.subtitle")}</p>
        </div>
        <div class="header-actions">${renderLangToggle()}<button class="icon-btn" data-action="close" title="${t("lib.close")}">✕</button></div>
      </header>
      <div class="modal__body lib-body">
        <section class="editor" data-keep-scroll="editor">
          ${renderForm()}
          <div class="editor__preview">
            <span class="muted">${t("lib.preview")}</span>
            <div id="draft-preview">${renderPreviewCard()}</div>
          </div>
        </section>
        <section class="library" id="library" data-keep-scroll="library">${renderLibrary()}</section>
      </div>
      <footer class="modal__footer" id="footer">${renderFooter()}</footer>
    </div>`);
}

/** Atualiza só a biblioteca e o rodapé (não mexe no formulário, que pode estar com o foco). */
function renderSide() {
  const library = document.getElementById("library");
  const footer = document.getElementById("footer");
  if (!library || !footer) return render();
  const top = library.scrollTop;
  library.innerHTML = renderLibrary();
  library.scrollTop = top;
  footer.innerHTML = renderFooter();
}

function renderDraftPreview() {
  const el = document.getElementById("draft-preview");
  if (el) el.innerHTML = renderPreviewCard();
}

function setMessage(text: string, error = false) {
  view.message = { text, error };
  renderSide();
}

// ---------------------------------------------------------------------------
// Gravação
// ---------------------------------------------------------------------------

/**
 * Grava cartas e/ou estados de jogadores numa única alteração da sala, conferindo antes se
 * cabe no limite de tamanho da metadata do Owlbear.
 */
async function write(cards: CustomCardData[] | null, states: PlayerCardState[]): Promise<boolean> {
  const changes: Metadata = {
    ...(cards ? customCardsMetadata(cards) : {}),
    ...statesMetadata(states),
  };
  if (metadataBytes({ ...view.metadata, ...changes }) > ROOM_METADATA_LIMIT) {
    setMessage(t("lib.full"), true);
    return false;
  }

  if (LIVE) {
    try {
      await OBR.room.setMetadata(changes);
    } catch (err) {
      setMessage(t("lib.error", { msg: err instanceof Error ? err.message : String(err) }), true);
      return false;
    }
    await refresh();
  } else {
    // Prévia fora do Owlbear: aplica só em memória.
    if (cards) setCustomCards(cards);
    const byId = new Map(states.map((s) => [s.playerId, normalizeState(s)]));
    view.states = view.states.map((s) => byId.get(s.playerId) ?? s);
    view.metadata = { ...view.metadata, ...changes };
  }
  return true;
}

/** Relê a sala (cartas, estados e tamanho). */
async function refresh() {
  if (!LIVE) return;
  const metadata = await OBR.room.getMetadata();
  view.metadata = metadata;
  view.states = statesFromMetadata(metadata);
}

/** Acrescenta a carta ao(s) jogador(es): itens na área Itens, o resto na mão (o excedente vai para a reserva). */
async function send(cardId: string, target: string): Promise<boolean> {
  await refresh();
  const card = getCard(cardId);
  const chosen = targets().filter((s) => target === "all" || s.playerId === target);
  if (!card || !chosen.length) {
    setMessage(t("lib.noTargets"), true);
    return false;
  }

  const changed: PlayerCardState[] = [];
  const already: string[] = [];
  for (const s of chosen) {
    if ([...s.hand, ...s.vault, ...(s.items ?? [])].includes(cardId)) {
      already.push(s.playerName);
    } else if (card.kind === "item") {
      changed.push({ ...s, items: [...(s.items ?? []), cardId] });
    } else {
      changed.push({ ...s, hand: [...s.hand, cardId] });
    }
  }

  if (changed.length && !(await write(null, changed))) return false;
  const parts: string[] = [];
  if (changed.length) parts.push(t("lib.sent", { card: cardName(card), list: changed.map((s) => s.playerName).join(", ") }));
  if (already.length) parts.push(t("lib.alreadyHave", { list: already.join(", ") }));
  view.message = { text: parts.join(" "), error: !changed.length };
  return true;
}

async function save() {
  const d = view.draft;
  if (!d.name.trim()) {
    setMessage(t("lib.needName"), true);
    document.querySelector<HTMLInputElement>('[data-field="name"]')?.focus();
    return;
  }
  view.busy = true;
  renderSide();
  try {
    await refresh();
    const existing = view.editingId ? getCustomData(view.editingId) : undefined;
    const data = draftToData(d, existing?.id ?? newCustomId(), existing?.createdAt ?? Date.now());
    const cards = existing
      ? customCardList().map((c) => (c.id === data.id ? data : c))
      : [...customCardList(), data];
    if (!(await write(cards, []))) return;

    view.message = { text: t("lib.saved", { card: data.name }) };
    if (d.sendTo) await send(data.id, d.sendTo);
    view.editingId = undefined;
    view.draft = { ...emptyDraft(d.kind), domain: d.domain, effect: d.effect, level: d.level };
  } finally {
    view.busy = false;
    render();
  }
}

/** Exclui da biblioteca e tira a carta de todos os jogadores (mão, reserva, itens). */
async function remove(cardId: string) {
  view.busy = true;
  renderSide();
  try {
    await refresh();
    const data = getCustomData(cardId);
    const cards = customCardList().filter((c) => c.id !== cardId);
    const strip = (ids: string[] = []) => ids.filter((id) => id !== cardId);
    const changed = view.states
      .filter((s) => [...s.hand, ...s.vault, ...(s.items ?? [])].includes(cardId))
      .map((s) => {
        const { [cardId]: _, ...used } = s.used;
        return { ...s, hand: strip(s.hand), vault: strip(s.vault), items: strip(s.items), used };
      });
    // Primeiro a carta sai dos jogadores, junto com a biblioteca (uma única alteração).
    if (!(await write(cards, changed))) return;
    if (view.editingId === cardId) {
      view.editingId = undefined;
      view.draft = emptyDraft(view.draft.kind);
    }
    view.confirmDelete = undefined;
    view.message = { text: t("lib.deleted", { card: data?.name ?? "" }) };
  } finally {
    view.busy = false;
    render();
  }
}

// ---------------------------------------------------------------------------
// Eventos
// ---------------------------------------------------------------------------

/** Campos que mudam a estrutura do formulário (redesenha tudo); o resto atualiza só a prévia. */
const STRUCTURAL = new Set(["hopeOn", "stressOn"]);

function readField(el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) {
  const field = el.dataset.field as keyof Draft;
  const d = view.draft as unknown as Record<string, unknown>;
  if (el instanceof HTMLInputElement && el.type === "checkbox") d[field] = el.checked;
  else if (field === "level" || field === "cost") d[field] = Number(el.value);
  else d[field] = el.value;
}

app.addEventListener("input", (event) => {
  const el = event.target as HTMLInputElement | HTMLTextAreaElement;
  if (!el.dataset?.field || el instanceof HTMLSelectElement) return;
  if (el instanceof HTMLInputElement && el.type === "checkbox") return;
  readField(el);
  renderDraftPreview();
});

app.addEventListener("change", (event) => {
  const el = event.target as HTMLInputElement | HTMLSelectElement;
  if (el.dataset?.rowTarget) {
    view.rowTargets.set(el.dataset.rowTarget, el.value);
    renderSide();
    return;
  }
  if (!el.dataset?.field) return;
  readField(el);
  if (STRUCTURAL.has(el.dataset.field)) render();
  else renderDraftPreview();
});

app.addEventListener("click", (event) => {
  const target = (event.target as HTMLElement).closest<HTMLElement>("[data-action]");
  if (!target || target instanceof HTMLSelectElement) return;
  const cardId = target.dataset.cardId;

  // Qualquer outro clique cancela a confirmação de exclusão pendente.
  if (target.dataset.action !== "delete" && view.confirmDelete) {
    view.confirmDelete = undefined;
    renderSide();
  }

  switch (target.dataset.action) {
    case "close":
      if (LIVE) OBR.modal.close(LIBRARY_MODAL_ID);
      break;
    case "lang":
      toggleLang();
      break;
    case "kind": {
      const kind = target.dataset.kind as CustomKind;
      if (kind === view.draft.kind || view.editingId) break;
      // Mantém o que já foi digitado ao trocar de tipo.
      const d = view.draft;
      view.draft = { ...emptyDraft(kind), name: d.name, text: d.text, level: d.level, sendTo: d.sendTo };
      render();
      break;
    }
    case "save":
      save();
      break;
    case "cancel-edit":
      view.editingId = undefined;
      view.draft = emptyDraft(view.draft.kind);
      render();
      break;
    case "filter":
      view.filter = target.dataset.filter as Filter;
      renderSide();
      break;
    case "edit": {
      const data = cardId ? getCustomData(cardId) : undefined;
      if (!data) break;
      view.editingId = data.id;
      view.draft = draftFromData(data);
      view.message = undefined;
      render();
      document.querySelector<HTMLInputElement>('[data-field="name"]')?.focus();
      break;
    }
    case "send": {
      const to = cardId ? view.rowTargets.get(cardId) : "";
      if (!cardId || !to) break;
      view.busy = true;
      renderSide();
      send(cardId, to).finally(() => {
        view.busy = false;
        view.rowTargets.delete(cardId);
        renderSide();
      });
      break;
    }
    case "delete":
      if (!cardId) break;
      if (view.confirmDelete === cardId) remove(cardId);
      else {
        view.confirmDelete = cardId;
        renderSide();
      }
      break;
  }
});

// ---------------------------------------------------------------------------
// Inicialização
// ---------------------------------------------------------------------------

/** O formulário está com o foco num campo de texto? (aí só a lateral é redesenhada) */
function typing() {
  const el = document.activeElement;
  return el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement;
}

async function initLive() {
  const [role, metadata, players] = await Promise.all([
    OBR.player.getRole(),
    OBR.room.getMetadata(),
    OBR.party.getPlayers(),
  ]);
  view = {
    role,
    states: statesFromMetadata(metadata),
    online: new Set(players.map((p) => p.id)),
    metadata,
    draft: emptyDraft(),
    filter: "all",
    rowTargets: new Map(),
    busy: false,
  };
  render();

  OBR.room.onMetadataChange((metadata) => {
    view.metadata = metadata;
    view.states = statesFromMetadata(metadata);
    // A carta em edição foi excluída em outra janela.
    if (view.editingId && !getCustomData(view.editingId)) view.editingId = undefined;
    if (typing()) renderSide();
    else render();
  });
  OBR.party.onChange((players) => {
    view.online = new Set(players.map((p) => p.id));
    if (typing()) renderSide();
    else render();
  });
  OBR.player.onChange((player) => {
    if (player.role !== view.role) {
      view.role = player.role;
      render();
    }
  });
}

function initPreview() {
  const states = previewStates();
  view = {
    // Fora do Owlbear a tela abre como mestre (use ?role=player para ver o bloqueio).
    role: new URLSearchParams(location.search).get("role") ? previewRole() : "GM",
    states,
    online: new Set(states.map((s) => s.playerId)),
    metadata: { ...customCardsMetadata(previewCustomCards()), ...statesMetadata(states) },
    draft: emptyDraft(),
    filter: "all",
    rowTargets: new Map(),
    busy: false,
  };
  render();
}

if (LIVE) OBR.onReady(initLive);
else initPreview();

onLangChange(() => view && render());
