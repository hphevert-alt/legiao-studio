import { useEffect, useState } from 'react';
import { BarChart3, CalendarDays, Compass, Film, Home, RotateCcw, Send, X } from 'lucide-react';
import { AgendaView } from './components/AgendaView';
import { HomeView } from './components/HomeView';
import { MetricsView } from './components/MetricsView';
import { MuseBridgeModal } from './components/MuseBridgeModal';
import { RadarView } from './components/RadarView';
import { WizardView } from './components/WizardView';
import { generateDefaultCover } from './lib/generator';
import { loadState, resetState, saveState } from './lib/storage';
import type {
  AffiliateStats,
  AppState,
  CoverChecklist,
  IdeaItem,
  MetricEntry,
  ScheduleSlot,
  TabId,
  WizardDraft,
} from './types';
import { DEFAULT_COVER_CHECKLIST } from './components/CoverStandardSection';

const NAV_ITEMS: { id: TabId; label: string; icon: typeof Home }[] = [
  { id: 'inicio', label: 'Início', icon: Home },
  { id: 'criar', label: 'Criar', icon: Film },
  { id: 'radar', label: 'Radar', icon: Compass },
  { id: 'agenda', label: 'Agenda', icon: CalendarDays },
  { id: 'metricas', label: 'Métricas', icon: BarChart3 },
];

export default function App() {
  const [state, setState] = useState<AppState>(() => loadState());
  const [activeTab, setActiveTab] = useState<TabId>('inicio');
  const [confirmReset, setConfirmReset] = useState(false);
  const [museOpen, setMuseOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  useEffect(() => {
    saveState(state);
  }, [state]);

  function notifyChoiceSaved(message: string) {
    setToastMsg(message);
  }

  useEffect(() => {
    if (!toastMsg) return;
    const timer = window.setTimeout(() => setToastMsg(''), 7000);
    return () => window.clearTimeout(timer);
  }, [toastMsg]);

  function navigate(tab: TabId) {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleUpdateDraft(patch: Partial<WizardDraft>) {
    setState((prev) => ({
      ...prev,
      draft: {
        ...prev.draft,
        ...patch,
        updatedAt: new Date().toISOString(),
      },
    }));
  }

  function handleToggleCoverChecklist(key: keyof CoverChecklist) {
    setState((prev) => {
      const current = prev.draft.cover.checklist || DEFAULT_COVER_CHECKLIST;
      return {
        ...prev,
        draft: {
          ...prev.draft,
          cover: {
            ...prev.draft.cover,
            checklist: { ...current, [key]: !current[key] },
          },
          updatedAt: new Date().toISOString(),
        },
      };
    });
  }

  function handleStartWizardWithIdea(idea: IdeaItem) {
    const cover = generateDefaultCover(idea.title, idea.channel, idea.defaultFormat);
    setState((prev) => ({
      ...prev,
      draft: {
        ...prev.draft,
        currentStep: 1,
        selectedIdeaId: idea.id,
        theme: idea.title,
        channel: idea.channel,
        category: idea.category,
        format: idea.defaultFormat,
        script: null,
        scenes: [],
        cover,
        publish: null,
        updatedAt: new Date().toISOString(),
      },
    }));
    navigate('criar');
    notifyChoiceSaved(`"${idea.title}" carregado no passo a passo.`);
  }

  function handleSelectIdeaInWizard(idea: IdeaItem) {
    const cover = generateDefaultCover(idea.title, idea.channel, idea.defaultFormat);
    handleUpdateDraft({
      selectedIdeaId: idea.id,
      theme: idea.title,
      channel: idea.channel,
      category: idea.category,
      format: idea.defaultFormat,
      script: null,
      scenes: [],
      cover,
      publish: null,
    });
    notifyChoiceSaved(`Tema "${idea.title}" salvo neste aparelho.`);
  }

  function handleToggleSceneGenerated(sceneId: string) {
    setState((prev) => {
      const target = prev.draft.scenes.find((s) => s.id === sceneId);
      if (!target) return prev;
      const nextGenerated = !target.generatedInFlow;
      const delta = nextGenerated ? target.creditsCost : -target.creditsCost;

      return {
        ...prev,
        flowCredits: {
          ...prev.flowCredits,
          usedToday: Math.max(0, prev.flowCredits.usedToday + delta),
        },
        draft: {
          ...prev.draft,
          scenes: prev.draft.scenes.map((s) =>
            s.id === sceneId ? { ...s, generatedInFlow: nextGenerated } : s
          ),
          updatedAt: new Date().toISOString(),
        },
      };
    });
  }

  function handleResetFlowCreditsToday() {
    setState((prev) => ({
      ...prev,
      flowCredits: { ...prev.flowCredits, usedToday: 0 },
    }));
  }

  function handleAddIdea(idea: Omit<IdeaItem, 'id' | 'rank'>) {
    setState((prev) => {
      const maxRank = prev.ideas.reduce((max, i) => Math.max(max, i.rank), 0);
      const nextItem: IdeaItem = {
        ...idea,
        id: `idea-${Date.now()}`,
        rank: maxRank + 1,
      };
      return { ...prev, ideas: [...prev.ideas, nextItem] };
    });
  }

  function handleMoveIdea(id: string, direction: 'up' | 'down') {
    setState((prev) => {
      const sorted = [...prev.ideas].sort((a, b) => a.rank - b.rank);
      const idx = sorted.findIndex((i) => i.id === id);
      if (idx === -1) return prev;
      const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (swapIdx < 0 || swapIdx >= sorted.length) return prev;
      const copy = [...sorted];
      const temp = copy[idx];
      copy[idx] = copy[swapIdx];
      copy[swapIdx] = temp;
      return {
        ...prev,
        ideas: copy.map((item, i) => ({ ...item, rank: i + 1 })),
      };
    });
  }

  function handleDeleteIdea(id: string) {
    setState((prev) => {
      const filtered = prev.ideas
        .filter((i) => i.id !== id)
        .sort((a, b) => a.rank - b.rank)
        .map((item, i) => ({ ...item, rank: i + 1 }));
      return { ...prev, ideas: filtered };
    });
  }

  function handleAddSlot(slot: Omit<ScheduleSlot, 'id'>) {
    setState((prev) => ({
      ...prev,
      schedule: [...prev.schedule, { ...slot, id: `sched-${Date.now()}` }],
    }));
    notifyChoiceSaved(`"${slot.title}" agendado para ${slot.date} às ${slot.time}.`);
  }

  function handleUpdateSlotStatus(id: string, status: ScheduleSlot['status']) {
    setState((prev) => ({
      ...prev,
      schedule: prev.schedule.map((s) => (s.id === id ? { ...s, status } : s)),
    }));
  }

  function handleDeleteSlot(id: string) {
    setState((prev) => ({
      ...prev,
      schedule: prev.schedule.filter((s) => s.id !== id),
    }));
  }

  function handleToggleDailyStory(isoDate: string) {
    setState((prev) => {
      const current = prev.dailyStoriesDone || {};
      const nextDone = !current[isoDate];
      return {
        ...prev,
        dailyStoriesDone: { ...current, [isoDate]: nextDone },
      };
    });
  }

  function handleAddMetric(entry: Omit<MetricEntry, 'id' | 'recordedAt'>) {
    const today = new Date().toISOString().slice(0, 10);
    setState((prev) => ({
      ...prev,
      metrics: [
        { ...entry, id: `metric-${Date.now()}`, recordedAt: today },
        ...prev.metrics,
      ],
    }));
  }

  function handleUpdateInstagramFollowers(count: number) {
    setState((prev) => ({ ...prev, instagramFollowers: count }));
  }

  function handleUpdateAffiliateStats(patch: Partial<AffiliateStats>) {
    setState((prev) => ({
      ...prev,
      affiliateStats: {
        showcaseCount: 32,
        clicks: 0,
        sales: 0,
        commission: 0,
        lastProduct: '',
        ...(prev.affiliateStats || {}),
        ...patch,
      },
    }));
  }

  function handleToggleGrowing(id: string) {
    setState((prev) => ({
      ...prev,
      metrics: prev.metrics.map((m) => (m.id === id ? { ...m, growing: !m.growing } : m)),
    }));
  }

  function handleFullReset() {
    setState(resetState());
    setConfirmReset(false);
    navigate('inicio');
  }

  return (
    <div className="studio-canvas min-h-[100dvh] flex flex-col text-[#F5F8F4] overflow-x-clip">
      {/* Strict 3-zone Glass Top Bar Contract */}
      <header className="glass-nav sticky top-0 z-30 h-14 md:h-16 border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element wordmark */}
          <button
            type="button"
            onClick={() => navigate('inicio')}
            className="text-lg sm:text-xl font-black tracking-tight text-[#FACC15] whitespace-nowrap shrink-0 cursor-pointer"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Legião Studio
          </button>

          {/* Zone 2: 5 clean single-line text nav links (desktop) */}
          <nav className="hidden md:flex items-center gap-7">
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`py-1.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                    active
                      ? 'text-[#FACC15] border-[#FACC15]'
                      : 'text-[#A6B8AC] border-transparent hover:text-[#F5F8F4]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <button
            type="button"
            onClick={() => navigate('criar')}
            className="btn-green-glow min-h-[40px] px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer"
          >
            Novo vídeo
          </button>
        </div>
      </header>

      {/* Main viewport */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-24 md:pb-14">
        {activeTab === 'inicio' && (
          <HomeView
            state={state}
            onStartWizardWithIdea={handleStartWizardWithIdea}
            onContinueDraft={() => navigate('criar')}
            onNavigate={navigate}
            onOpenMuse={() => setMuseOpen(true)}
            onToggleCoverChecklist={handleToggleCoverChecklist}
          />
        )}

        {activeTab === 'criar' && (
          <WizardView
            draft={state.draft}
            ideas={state.ideas}
            flowCredits={state.flowCredits}
            onUpdateDraft={handleUpdateDraft}
            onSelectIdea={handleSelectIdeaInWizard}
            onToggleSceneGenerated={handleToggleSceneGenerated}
            onResetFlowCreditsToday={handleResetFlowCreditsToday}
            onScheduleFromWizard={handleAddSlot}
            onGoToMetrics={() => navigate('metricas')}
            onOpenMuse={() => setMuseOpen(true)}
            onChoiceSaved={notifyChoiceSaved}
          />
        )}

        {activeTab === 'radar' && (
          <RadarView
            ideas={state.ideas}
            onProduce={handleStartWizardWithIdea}
            onAddIdea={handleAddIdea}
            onMoveIdea={handleMoveIdea}
            onDeleteIdea={handleDeleteIdea}
          />
        )}

        {activeTab === 'agenda' && (
          <AgendaView
            schedule={state.schedule}
            dailyStoriesDone={state.dailyStoriesDone || {}}
            affiliateStats={state.affiliateStats}
            onToggleDailyStory={handleToggleDailyStory}
            onAddSlot={handleAddSlot}
            onUpdateStatus={handleUpdateSlotStatus}
            onDeleteSlot={handleDeleteSlot}
          />
        )}

        {activeTab === 'metricas' && (
          <MetricsView
            metrics={state.metrics}
            instagramFollowers={state.instagramFollowers}
            instagramFollowing={state.instagramFollowing ?? 1039}
            instagramPostsCount={state.instagramPostsCount ?? 354}
            youtubeChannelStats={
              state.youtubeChannelStats || {
                subscribers: 31,
                videosCount: 14,
                updatedAt: 'Base de 30/12/2026 ~09:46',
              }
            }
            affiliateStats={
              state.affiliateStats || {
                showcaseCount: 32,
                clicks: 0,
                sales: 0,
                commission: 0,
                lastProduct: '',
              }
            }
            onAddMetric={handleAddMetric}
            onUpdateInstagramFollowers={handleUpdateInstagramFollowers}
            onUpdateAffiliateStats={handleUpdateAffiliateStats}
            onToggleGrowing={handleToggleGrowing}
          />
        )}
      </main>

      {/* Quiet footer with exact copyright notice */}
      <footer className="border-t border-white/[0.08] bg-[#060907]/85 pb-20 md:pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#8FA195]">
          <p className="text-center sm:text-left">
            Copyright 2026 Hevert Pereira, todos os direitos reservados.
          </p>

          <div className="flex items-center gap-3">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-lg text-[#8FA195] hover:text-[#FACC15] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                <span>Restaurar dados iniciais</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-[#FACC15]">Confirmar?</span>
                <button
                  type="button"
                  onClick={handleFullReset}
                  className="min-h-[36px] px-3 rounded-lg bg-[#FACC15] text-[#08100A] font-bold cursor-pointer"
                >
                  Sim
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="min-h-[36px] px-3 rounded-lg border border-white/15 text-[#C6D4CA] cursor-pointer"
                >
                  Não
                </button>
              </div>
            )}
          </div>
        </div>
      </footer>

      {/* Saved-choice toast with direct Enviar para o Muse bridge */}
      {toastMsg && !museOpen && (
        <div className="fixed bottom-20 md:bottom-6 left-4 right-4 md:left-auto md:right-6 md:max-w-md z-40 glass-card-strong rounded-2xl p-4 flex items-center justify-between gap-3 animate-fade-up">
          <div className="min-w-0 space-y-0.5">
            <p className="text-sm font-bold text-[#F5F8F4] truncate">{toastMsg}</p>
            <p className="text-xs text-[#B7C7BC] leading-snug">
              Toque em Enviar para o Muse para ele produzir.
            </p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                setToastMsg('');
                setMuseOpen(true);
              }}
              className="btn-primary-glow min-h-[40px] px-3 rounded-xl inline-flex items-center gap-1.5 text-xs font-black whitespace-nowrap cursor-pointer"
            >
              <Send className="w-3.5 h-3.5 shrink-0" />
              <span>Enviar</span>
            </button>
            <button
              type="button"
              aria-label="Dispensar aviso"
              onClick={() => setToastMsg('')}
              className="min-h-[40px] min-w-[36px] flex items-center justify-center rounded-xl text-[#8FA195] hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Global Muse Bridge Modal */}
      <MuseBridgeModal open={museOpen} state={state} onClose={() => setMuseOpen(false)} />

      {/* Mobile fixed glass bottom navigation bar (h-16 = 64px; combined with h-14 top bar = 120px < 15% cap) */}
      <nav
        aria-label="Navegação principal"
        className="glass-nav md:hidden fixed bottom-0 left-0 right-0 z-40 h-16 pb-safe border-t border-white/[0.1] grid grid-cols-5 items-center"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item.id)}
              className={`relative h-full min-h-[44px] flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                active ? 'text-[#FACC15]' : 'text-[#8EA194] hover:text-[#F5F8F4]'
              }`}
            >
              {active && (
                <span
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-[3px] rounded-b-full bg-[#FACC15]"
                  aria-hidden="true"
                />
              )}
              <Icon className="w-5 h-5 shrink-0" strokeWidth={active ? 2.5 : 1.9} />
              <span className="text-[11px] font-semibold leading-none whitespace-nowrap">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
