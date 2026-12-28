export type SavedToolStatus = 'Testado' | 'Não usar';

export interface SavedTool {
  id: string;
  nome: string;
  url: string;
  categoria: string;
  limite: string;
  status: SavedToolStatus;
  observacao: string;
  updatedAt: string;
}

export const SAVED_TOOLS_STORAGE_KEY = 'legiao-ferramentas-salvas-v1';

const INITIAL_SAVED_TOOLS: SavedTool[] = [
  {
    id: 'saved-google-flow',
    nome: 'Google Flow',
    url: 'https://labs.google/flow',
    categoria: 'Vídeo IA',
    limite: '~50 créditos/dia (conferir no dia)',
    status: 'Testado',
    observacao: 'Ferramenta principal; já logada; testada e aprovada em 27/12/2026.',
    updatedAt: '2026-12-27T00:00:00.000Z',
  },
  {
    id: 'saved-adobe-firefly',
    nome: 'Adobe Firefly',
    url: 'https://firefly.adobe.com',
    categoria: 'Vídeo IA',
    limite: 'Gerações diárias limitadas (conferir no dia)',
    status: 'Testado',
    observacao:
      "Testado e aprovado em 27/12/2026: vídeo de 8s em 720p grátis, sem marca d'água visível; saiu horizontal, conferir/recortar para Reels/Shorts.",
    updatedAt: '2026-12-27T00:00:00.000Z',
  },
];

export function isValidHttpUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function normalizeSafeUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  return isValidHttpUrl(trimmed) ? trimmed : '';
}

function sanitizeTool(raw: unknown): SavedTool | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  const nome = typeof obj.nome === 'string' ? obj.nome.trim() : '';
  const url = typeof obj.url === 'string' ? obj.url.trim() : '';
  if (!nome || !isValidHttpUrl(url)) return null;

  const status: SavedToolStatus = obj.status === 'Não usar' ? 'Não usar' : 'Testado';

  return {
    id:
      typeof obj.id === 'string' && obj.id.trim()
        ? obj.id
        : `saved-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    nome,
    url,
    categoria: typeof obj.categoria === 'string' ? obj.categoria.trim() : '',
    limite: typeof obj.limite === 'string' ? obj.limite.trim() : '',
    status,
    observacao: typeof obj.observacao === 'string' ? obj.observacao.trim() : '',
    updatedAt:
      typeof obj.updatedAt === 'string' && obj.updatedAt.trim()
        ? obj.updatedAt
        : new Date().toISOString(),
  };
}

/**
 * Loads saved tools from localStorage.
 * Pre-seeds Google Flow and Adobe Firefly ONLY when the key has never been saved (null).
 * If the user edited or deleted items (including deleting all -> "[]"), respects that exact state.
 */
export function loadSavedTools(): SavedTool[] {
  if (typeof window === 'undefined') {
    return INITIAL_SAVED_TOOLS;
  }
  try {
    const raw = window.localStorage.getItem(SAVED_TOOLS_STORAGE_KEY);
    if (raw === null) {
      window.localStorage.setItem(SAVED_TOOLS_STORAGE_KEY, JSON.stringify(INITIAL_SAVED_TOOLS));
      return INITIAL_SAVED_TOOLS;
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return INITIAL_SAVED_TOOLS;
    }
    return parsed
      .map(sanitizeTool)
      .filter((item): item is SavedTool => item !== null);
  } catch {
    return INITIAL_SAVED_TOOLS;
  }
}

export function saveSavedTools(tools: SavedTool[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SAVED_TOOLS_STORAGE_KEY, JSON.stringify(tools));
  } catch {
    // Storage quota or restricted browser context — fail silently without crashing UI.
  }
}
