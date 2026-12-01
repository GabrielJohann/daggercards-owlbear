import type { DomainId } from "../../../shared/types";
import { slugify } from "../builder";

/** Tradução de uma carta para o inglês (o original em português continua nos arquivos do domínio). */
export interface CardTranslation {
  name: string;
  text: string;
}

/**
 * Declara as traduções de um domínio.
 * Cada entrada: [nome em português (exatamente como no arquivo do domínio), nome em inglês, texto em inglês].
 * O texto segue a mesma formatação do original: linhas = parágrafos, "- " = item de lista, *Nome:* = destaque.
 */
export function translations(
  domain: DomainId,
  entries: [ptName: string, enName: string, enText: string][],
): Record<string, CardTranslation> {
  return Object.fromEntries(
    entries.map(([pt, name, text]) => [`${domain}-${slugify(pt)}`, { name, text: text.trim() }]),
  );
}
