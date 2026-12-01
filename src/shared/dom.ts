/**
 * Substitui o conteúdo de `root` mantendo a posição de rolagem das áreas roláveis
 * (marcadas com `data-keep-scroll`). Sem isso, cada clique que redesenha a tela
 * faria a lista voltar para o topo.
 */
export function renderKeepingScroll(root: HTMLElement, html: string) {
  const saved = new Map<string, { top: number; left: number }>();
  root.querySelectorAll<HTMLElement>("[data-keep-scroll]").forEach((el) => {
    saved.set(el.dataset.keepScroll!, { top: el.scrollTop, left: el.scrollLeft });
  });

  root.innerHTML = html;

  root.querySelectorAll<HTMLElement>("[data-keep-scroll]").forEach((el) => {
    const pos = saved.get(el.dataset.keepScroll!);
    if (pos) {
      el.scrollTop = pos.top;
      el.scrollLeft = pos.left;
    }
  });
}
