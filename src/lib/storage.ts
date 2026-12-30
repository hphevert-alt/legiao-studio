import { createInitialState, CURRENT_SEED_VERSION, getTodayISO } from '../data/seed';
import type { AppState } from '../types';

const STORAGE_KEY = 'legiao_studio_state_v1';

export function loadState(): AppState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<AppState>;
    const fallback = createInitialState();

    const today = getTodayISO();
    const flowCredits =
      parsed.flowCredits && parsed.flowCredits.date === today
        ? parsed.flowCredits
        : {
            date: today,
            dailyLimit: parsed.flowCredits?.dailyLimit || 50,
            usedToday: 0,
          };

    const needsSeedMigration = (parsed.seedVersion ?? 1) < CURRENT_SEED_VERSION;

    const mergedChecklist = {
      ...(fallback.draft.cover.checklist || {
        legibleOnMobile: false,
        noSpellingErrors: false,
        blueElectricRays: true,
        profileNoEyeContact: true,
        signatureVisible: true,
        firstVideoFrame: false,
      }),
      ...(parsed.draft?.cover?.checklist || {}),
    };

    const mergedDraft = needsSeedMigration
      ? {
          ...fallback.draft,
          cover: {
            ...fallback.draft.cover,
            checklist: mergedChecklist,
          },
        }
      : parsed.draft
        ? {
            ...fallback.draft,
            ...parsed.draft,
            cover: {
              ...fallback.draft.cover,
              ...(parsed.draft.cover || {}),
              checklist: mergedChecklist,
            },
            scheduledDate: parsed.draft.scheduledDate || fallback.draft.scheduledDate,
            scheduledTime: parsed.draft.scheduledTime || fallback.draft.scheduledTime,
          }
        : fallback.draft;

    const migratedState: AppState = {
      seedVersion: CURRENT_SEED_VERSION,
      ideas: needsSeedMigration
        ? fallback.ideas
        : Array.isArray(parsed.ideas) && parsed.ideas.length > 0
          ? parsed.ideas
          : fallback.ideas,
      schedule: needsSeedMigration
        ? fallback.schedule
        : Array.isArray(parsed.schedule)
          ? parsed.schedule
          : fallback.schedule,
      metrics: needsSeedMigration
        ? fallback.metrics
        : Array.isArray(parsed.metrics)
          ? parsed.metrics
          : fallback.metrics,
      instagramFollowers: needsSeedMigration
        ? fallback.instagramFollowers
        : typeof parsed.instagramFollowers === 'number'
          ? parsed.instagramFollowers
          : fallback.instagramFollowers,
      instagramFollowing: needsSeedMigration
        ? fallback.instagramFollowing
        : typeof parsed.instagramFollowing === 'number'
          ? parsed.instagramFollowing
          : fallback.instagramFollowing,
      instagramPostsCount: needsSeedMigration
        ? fallback.instagramPostsCount
        : typeof parsed.instagramPostsCount === 'number'
          ? parsed.instagramPostsCount
          : fallback.instagramPostsCount,
      youtubeChannelStats: needsSeedMigration
        ? fallback.youtubeChannelStats
        : parsed.youtubeChannelStats || fallback.youtubeChannelStats,
      flowCredits,
      draft: mergedDraft,
      dailyStoriesDone:
        parsed.dailyStoriesDone && typeof parsed.dailyStoriesDone === 'object'
          ? parsed.dailyStoriesDone
          : {},
      affiliateStats:
        parsed.affiliateStats && typeof parsed.affiliateStats === 'object'
          ? {
              showcaseCount:
                typeof parsed.affiliateStats.showcaseCount === 'number'
                  ? parsed.affiliateStats.showcaseCount
                  : 32,
              clicks: typeof parsed.affiliateStats.clicks === 'number' ? parsed.affiliateStats.clicks : 0,
              sales: typeof parsed.affiliateStats.sales === 'number' ? parsed.affiliateStats.sales : 0,
              commission:
                typeof parsed.affiliateStats.commission === 'number' ? parsed.affiliateStats.commission : 0,
              lastProduct:
                typeof parsed.affiliateStats.lastProduct === 'string'
                  ? parsed.affiliateStats.lastProduct
                  : '',
            }
          : {
              showcaseCount: 32,
              clicks: 0,
              sales: 0,
              commission: 0,
              lastProduct: '',
            },
      lastSavedAt: new Date().toISOString(),
    };

    if (needsSeedMigration) {
      saveState(migratedState);
    }

    return migratedState;
  } catch {
    return createInitialState();
  }
}

export function saveState(state: AppState): void {
  try {
    const payload: AppState = {
      ...state,
      lastSavedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function resetState(): AppState {
  const initial = createInitialState();
  saveState(initial);
  return initial;
}

export function formatPtNumber(value: number | null): string {
  if (value === null || Number.isNaN(value)) return '—';
  if (value >= 1000) {
    const k = value / 1000;
    return `${k.toFixed(1).replace('.', ',')} mil`;
  }
  return value.toLocaleString('pt-BR');
}

export function formatPtDate(isoDate: string): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return isoDate;
  const date = new Date(y, m - 1, d);
  const weekdays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  return `${weekdays[date.getDay()]} ${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}/${y}`;
}
