import {
  ArrowRight,
  CalendarDays,
  Cpu,
  Film,
  Send,
  ShieldAlert,
  SlidersHorizontal,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { COVER_ASSETS, PROTECTED_DATE } from '../data/seed';
import { formatPtDate } from '../lib/storage';
import type { AppState, CoverChecklist, IdeaItem, TabId } from '../types';
import { AffiliatesSection } from './AffiliatesSection';
import { CoverStandardSection, DEFAULT_COVER_CHECKLIST } from './CoverStandardSection';
import { FreeVideoToolsSection } from './FreeVideoToolsSection';
import { InstagramStrategySection } from './InstagramStrategySection';
import { InstallAppButton } from './InstallAppButton';
import { MiniBarChart } from './MiniBarChart';
import { SavedToolsSection } from './SavedToolsSection';
import { SingleNarratorSection } from './SingleNarratorSection';

interface HomeViewProps {
  state: AppState;
  onStartWizardWithIdea: (idea: IdeaItem) => void;
  onContinueDraft: () => void;
  onNavigate: (tab: TabId) => void;
  onOpenMuse: () => void;
  onToggleCoverChecklist: (key: keyof CoverChecklist) => void;
}

export function HomeView({
  state,
  onStartWizardWithIdea,
  onContinueDraft,
  onNavigate,
  onOpenMuse,
  onToggleCoverChecklist,
}: HomeViewProps) {
  const nextIdea =
    [...state.ideas]
      .sort((a, b) => a.rank - b.rank)
      .find((item) => item.status !== 'postado' && item.channel === 'youtube') || state.ideas[0];

  const featuredTesla =
    state.ideas.find((i) => i.id === 'idea-tesla-2') || nextIdea;

  const protectedSlot = state.schedule.find((s) => s.date === PROTECTED_DATE);
  const creditsRemaining = Math.max(0, state.flowCredits.dailyLimit - state.flowCredits.usedToday);
  const creditsPct = Math.min(100, Math.round((state.flowCredits.usedToday / state.flowCredits.dailyLimit) * 100));

  const ringRadius = 26;
  const ringCirc = 2 * Math.PI * ringRadius;
  const ringOffset = ringCirc - (creditsPct / 100) * ringCirc;

  const teslaMetric = state.metrics.find((m) => m.id === 'metric-tesla');
  const grebMetric = state.metrics.find((m) => m.id === 'metric-grebennikov');
  const dobraMetric = state.metrics.find((m) => m.id === 'metric-dobra');
  const topUpcoming = state.schedule
    .filter((s) => s.status !== 'postado')
    .sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`))
    .slice(0, 4);

  return (
    <div className="space-y-8 animate-fade-up">
      {/* HERO: Legião Oficial Seal + Next Production + Featured Tesla parte 2 Cover */}
      <section className="glass-card-strong relative overflow-hidden rounded-3xl">
        {/* Subtle top Brasil green-yellow hairline */}
        <div
          className="h-1 w-full"
          style={{
            background: 'linear-gradient(90deg, #16A34A 0%, #22C55E 42%, #FACC15 72%, #EAB308 100%)',
          }}
        />

        <div className="grid lg:grid-cols-12 items-stretch gap-6 p-6 sm:p-8 lg:p-10">
          {/* Left Copy Column */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-7">
            <div className="space-y-4">
              {/* Official Brand Seal inside Hero + discreet PWA Install button */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2.5">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-[#16A34A] to-[#0E5E2B] border border-[#FACC15]/40 text-[#FACC15] shadow-md">
                    <Zap className="w-4.5 h-4.5 fill-[#FACC15]" />
                  </span>
                  <div className="leading-tight">
                    <p className="text-sm font-black tracking-wide text-[#FACC15]">Legião Oficial</p>
                    <p className="text-xs text-[#A6B8AC]">Hevert Pereira · Estúdio custo zero</p>
                  </div>
                </div>
                <InstallAppButton />
              </div>

              <div className="space-y-2.5">
                <h1
                  className="text-3xl sm:text-4xl lg:text-[2.95rem] font-black leading-[1.06] text-[#F5F8F4]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {state.draft.theme || featuredTesla?.title || 'Tesla parte 2'}
                </h1>
                <p className="text-base sm:text-lg text-[#C6D4CA] leading-relaxed max-w-[56ch]">
                  Produção em andamento no{' '}
                  <span className="font-bold text-[#FACC15] tabular-nums">
                    passo {state.draft.currentStep} de 6
                  </span>{' '}
                  · {state.draft.channel === 'youtube' ? 'YouTube' : 'Instagram'} ·{' '}
                  {state.draft.format === 'long'
                    ? 'Vídeo Longo 16:9 (8–10 min)'
                    : state.draft.format === 'reel'
                      ? 'Reel vertical 9:16'
                      : `Short vertical ${state.draft.shortDuration}`}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={onContinueDraft}
                  className="btn-primary-glow inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 py-3 rounded-2xl text-base font-black whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Film className="w-5 h-5 shrink-0" />
                  <span>Continuar passo a passo</span>
                </button>

                {featuredTesla && (
                  <button
                    type="button"
                    onClick={() => onStartWizardWithIdea(featuredTesla)}
                    className="inline-flex items-center justify-center gap-2 min-h-[52px] px-5 py-3 rounded-2xl border border-[#344A3C] bg-[#131D16]/80 hover:border-[#FACC15]/60 hover:bg-[#19261D] text-[#F5F8F4] text-base font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Começar {featuredTesla.title}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={onOpenMuse}
                className="btn-green-glow w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 py-3 rounded-2xl text-base font-bold whitespace-nowrap cursor-pointer"
              >
                <Send className="w-5 h-5 shrink-0" />
                <span>Enviar para o Muse</span>
              </button>

              <p className="text-xs sm:text-sm text-[#B7C7BC] leading-relaxed">
                Suas escolhas ficam salvas neste aparelho. Toque em <strong className="text-[#FACC15]">Enviar para o Muse</strong> para ele produzir.
              </p>
            </div>
          </div>

          {/* Right Dramatic Featured Cover: Tesla parte 2 with CSS Gradients + Electric Rays */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <button
              type="button"
              onClick={() => featuredTesla && onStartWizardWithIdea(featuredTesla)}
              className="group relative w-full max-w-[340px] aspect-[4/5] sm:aspect-[9/12] lg:aspect-[4/4.6] rounded-3xl overflow-hidden border border-[#FACC15]/35 shadow-[0_28px_60px_-20px_rgba(0,0,0,0.95)] text-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] transition-transform duration-200 hover:-translate-y-0.5"
              style={{
                background:
                  'radial-gradient(circle at 50% 28%, rgba(250, 204, 21, 0.28) 0%, rgba(22, 163, 74, 0.22) 34%, rgba(7, 14, 9, 0.96) 76%), linear-gradient(165deg, #0b1c11 0%, #09120c 48%, #040605 100%)',
              }}
            >
              {/* Generated cinema photograph blended underneath */}
              <img
                src={COVER_ASSETS.tesla.src}
                alt="Capa de destaque Tesla parte 2"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover opacity-55 mix-blend-luminosity group-hover:scale-[1.03] transition-transform duration-500"
              />

              {/* Layered dark emerald & gold scrims */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 50% 22%, rgba(250,204,21,0.22) 0%, transparent 52%), linear-gradient(180deg, rgba(6,12,8,0.35) 0%, rgba(6,12,8,0.12) 38%, rgba(4,8,6,0.88) 76%, rgba(4,6,5,0.98) 100%)',
                }}
              />

              {/* Custom SVG Electric BLUE Lightning Rays (never yellow or green!) */}
              <svg
                viewBox="0 0 320 360"
                className="absolute inset-0 w-full h-full pointer-events-none electric-arc"
                aria-hidden="true"
              >
                <defs>
                  <filter id="blueArcGlow" x="-45%" y="-45%" width="190%" height="190%">
                    <feGaussianBlur stdDeviation="3.4" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <linearGradient id="blueBoltGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#E0F2FE" />
                    <stop offset="52%" stopColor="#38BDF8" />
                    <stop offset="100%" stopColor="#0284C7" />
                  </linearGradient>
                </defs>
                {/* Left blue electric arc */}
                <path
                  d="M14 218 L58 238 L44 252 L96 270 L78 282 L122 296"
                  fill="none"
                  stroke="url(#blueBoltGrad)"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  filter="url(#blueArcGlow)"
                />
                {/* Right blue electric arc */}
                <path
                  d="M306 218 L262 240 L276 254 L224 272 L242 282 L198 298"
                  fill="none"
                  stroke="url(#blueBoltGrad)"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  filter="url(#blueArcGlow)"
                />
                {/* Secondary upper blue coil spark */}
                <path
                  d="M160 88 L142 60 L158 46 L146 18"
                  fill="none"
                  stroke="#7DD3FC"
                  strokeWidth="1.8"
                  strokeOpacity="0.9"
                  filter="url(#blueArcGlow)"
                />
                <path
                  d="M162 88 L188 106 L176 116 L216 140"
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="1.9"
                  strokeOpacity="0.9"
                  filter="url(#blueArcGlow)"
                />
                {/* Blue coil center halo */}
                <circle cx="160" cy="90" r="14" fill="rgba(56,189,248,0.34)" filter="url(#blueArcGlow)" />
                <circle cx="160" cy="90" r="4.5" fill="#E0F2FE" />
              </svg>

              {/* Featured Cover Content — Official Standard */}
              <div className="relative z-10 h-full flex flex-col justify-between p-5">
                <div className="flex items-center justify-between text-[11px] font-bold tracking-wide">
                  <span className="text-[#BAE6FD]" style={{ textShadow: '0 2px 6px rgba(0,0,0,0.9)' }}>
                    DESTAQUE
                  </span>
                  <span className="px-2 py-0.5 rounded bg-black/75 border border-[#38BDF8]/70 text-[#FACC15] font-black italic">
                    PARTE 2
                  </span>
                </div>

                <div className="space-y-1">
                  <p
                    className="text-2xl sm:text-[1.8rem] font-black italic uppercase leading-[0.95] tracking-tighter silver-3d-text tesla-stroke"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    OS ARQUIVOS
                  </p>
                  <p
                    className="text-2xl sm:text-[1.9rem] font-black italic uppercase leading-[0.95] tracking-tighter yellow-3d-text tesla-stroke"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    QUE SUMIRAM!
                  </p>
                  <p
                    className="pt-1.5 text-xs font-semibold text-[#E8EFEA]"
                    style={{ textShadow: '0 2px 6px rgba(0,0,0,0.95)' }}
                  >
                    Tesla parte 2 · Depois de 1943
                  </p>
                  <p
                    className="pt-2.5 mt-2 border-t border-white/15 font-mono text-xs font-bold text-[#E0F2FE]"
                    style={{ textShadow: '0 2px 6px rgba(0,0,0,0.95)' }}
                  >
                    ◎ hevert_pereira
                  </p>
                </div>
              </div>

              <div
                className="absolute bottom-0 left-0 right-0 h-1.5"
                style={{ background: 'linear-gradient(90deg, #0284C7, #38BDF8, #0284C7)' }}
              />
            </button>
          </div>
        </div>
      </section>

      {/* Monday 28/12 published recap banner */}
      {protectedSlot && (
        <section className="glass-card rounded-2xl border border-[#FACC15]/35 bg-[#16190E]/70 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-[#FACC15] font-bold text-base">
              <ShieldAlert className="w-5 h-5 shrink-0" />
              <span>Segunda 28/12/2026 · Publicado</span>
            </div>
            <p className="text-sm sm:text-base text-[#E6ECE4] leading-relaxed">
              3 Shorts de <strong className="text-white">Cuba</strong> publicados no YouTube + estreia{' '}
              <strong className="text-white">Brasil Tem Saída</strong> às{' '}
              <span className="font-mono font-bold text-[#FACC15] tabular-nums">18:00</span> no Instagram.
              Na terça <strong className="text-white">29/12</strong>: Tesla parte 2{' '}
              <span className="font-mono font-bold text-[#86EFAC]">12:30</span> e Grebennikov parte 2{' '}
              <span className="font-mono font-bold text-[#86EFAC]">17:30</span> agendados.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('agenda')}
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-xl border border-[#FACC15]/45 bg-[#FACC15]/10 hover:bg-[#FACC15]/20 text-[#FACC15] text-sm font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            <CalendarDays className="w-4 h-4 shrink-0" />
            <span>Ver agenda</span>
          </button>
        </section>
      )}

      {/* Permanent Official Cover Standard section */}
      <CoverStandardSection
        checklist={state.draft.cover.checklist || DEFAULT_COVER_CHECKLIST}
        onToggleChecklist={onToggleCoverChecklist}
      />

      {/* Permanent Single Narrator rule section */}
      <SingleNarratorSection />

      {/* Permanent Instagram & Daily Stories section */}
      <InstagramStrategySection />

      {/* Permanent Affiliates: constant sales section */}
      <AffiliatesSection stats={state.affiliateStats} />

      {/* Permanent Free Video Tools section */}
      <FreeVideoToolsSection />

      {/* Permanent Editable Saved Tools section (localStorage) */}
      <SavedToolsSection />

      {/* 4-column Glass KPI Cards with real 29/12/2026 ~09:45 metrics */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#A6B8AC]">
          <span>
            YouTube Legião Oficial:{' '}
            <strong className="text-[#F5F8F4] tabular-nums">
              {state.youtubeChannelStats?.subscribers ?? 31} inscritos
            </strong>{' '}
            ·{' '}
            <strong className="text-[#F5F8F4] tabular-nums">
              {state.youtubeChannelStats?.videosCount ?? 9} vídeos
            </strong>
          </span>
          <span className="tabular-nums">
            Data-base: {state.youtubeChannelStats?.updatedAt ?? '29/12/2026 ~09:45'}
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            type="button"
            onClick={() => onNavigate('metricas')}
            className="glass-card text-left rounded-2xl p-5 flex flex-col justify-between gap-4 hover:border-[#FACC15]/40 transition-colors cursor-pointer"
          >
            <div className="space-y-1">
              <p className="text-xs sm:text-sm font-medium text-[#A6B8AC]">Tesla (Parte 1)</p>
              <p className="text-2xl sm:text-3xl font-black text-[#FACC15] tabular-nums leading-none">
                {(teslaMetric?.viewsTotal ?? 1283).toLocaleString('pt-BR')}
              </p>
            </div>
            <div className="space-y-1.5">
              <MiniBarChart values={[28, 44, 62, 78, 94, 100]} tone="yellow" />
              <p className="text-xs font-medium text-[#86EFAC] tabular-nums">
                {teslaMetric?.likes ?? 57} curtidas · {teslaMetric?.comments ?? 4} comentários
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('metricas')}
            className="glass-card text-left rounded-2xl p-5 flex flex-col justify-between gap-4 hover:border-[#22C55E]/40 transition-colors cursor-pointer"
          >
            <div className="space-y-1">
              <p className="text-xs sm:text-sm font-medium text-[#A6B8AC]">Grebennikov (Parte 1)</p>
              <p className="text-2xl sm:text-3xl font-black text-[#F5F8F4] tabular-nums leading-none">
                {(grebMetric?.viewsTotal ?? 1292).toLocaleString('pt-BR')}
              </p>
            </div>
            <div className="space-y-1.5">
              <MiniBarChart values={[24, 42, 60, 74, 90, 100]} tone="green" />
              <p className="text-xs font-medium text-[#86EFAC] tabular-nums">
                {grebMetric?.likes ?? 39} curtidas · {grebMetric?.comments ?? 1} comentário
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('metricas')}
            className="glass-card text-left rounded-2xl p-5 flex flex-col justify-between gap-4 hover:border-[#22C55E]/40 transition-colors cursor-pointer"
          >
            <div className="space-y-1">
              <p className="text-xs sm:text-sm font-medium text-[#A6B8AC]">Dobra (27/12)</p>
              <p className="text-2xl sm:text-3xl font-black text-[#F5F8F4] tabular-nums leading-none">
                {(dobraMetric?.viewsTotal ?? 643).toLocaleString('pt-BR')}
              </p>
            </div>
            <div className="space-y-1.5">
              <MiniBarChart values={[14, 24, 38, 52, 64, 72]} tone="yellow" />
              <p className="text-xs font-medium text-[#86EFAC] tabular-nums">
                {dobraMetric?.likes ?? 36} curtidas · {dobraMetric?.comments ?? 4} comentários
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('metricas')}
            className="glass-card text-left rounded-2xl p-5 flex flex-col justify-between gap-4 hover:border-[#22C55E]/40 transition-colors cursor-pointer"
          >
            <div className="space-y-1">
              <p className="text-xs sm:text-sm font-medium text-[#A6B8AC]">Instagram @hevert_pereira</p>
              <p className="text-2xl sm:text-3xl font-black text-[#22C55E] tabular-nums leading-none">
                {state.instagramFollowers.toLocaleString('pt-BR')}
              </p>
            </div>
            <div className="space-y-1.5">
              <MiniBarChart values={[68, 74, 80, 86, 94, 100]} tone="green" />
              <p className="text-xs text-[#A6B8AC] tabular-nums">
                seguidores · {state.instagramPostsCount ?? 352} posts
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* Studio Operations + Flow Credits Ring + Upcoming Agenda */}
      <section className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 glass-card rounded-3xl p-6 sm:p-7 space-y-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <Cpu className="w-5 h-5 text-[#22C55E] shrink-0" />
              <h2 className="text-xl font-bold text-[#F5F8F4]">Operação custo zero</h2>
            </div>

            {/* Radial Flow Credit Ring */}
            <div className="flex items-center gap-3 shrink-0">
              <div className="relative w-16 h-16 flex items-center justify-center">
                <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64" aria-hidden="true">
                  <circle cx="32" cy="32" r={ringRadius} fill="none" stroke="rgba(176,214,187,0.14)" strokeWidth="5.5" />
                  <circle
                    cx="32"
                    cy="32"
                    r={ringRadius}
                    fill="none"
                    stroke="#FACC15"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                    strokeDasharray={ringCirc}
                    strokeDashoffset={ringOffset}
                    className="transition-all duration-300"
                  />
                </svg>
                <span className="absolute text-xs font-black font-mono text-[#FACC15] tabular-nums">
                  {creditsRemaining}
                </span>
              </div>
              <div className="text-right leading-tight">
                <p className="text-xs font-bold text-[#F5F8F4] tabular-nums">
                  {creditsRemaining}/{state.flowCredits.dailyLimit}
                </p>
                <p className="text-[11px] text-[#95A89B]">Flow livre</p>
              </div>
            </div>
          </div>

          <div className="divide-y divide-white/[0.08]">
            <div className="py-3.5 first:pt-0 flex items-start gap-3.5">
              <span className="text-sm font-black font-mono text-[#FACC15] tabular-nums pt-0.5">95%</span>
              <div>
                <p className="text-base font-bold text-[#F5F8F4]">IA monta o pacote quase inteiro</p>
                <p className="text-sm text-[#A6B8AC] mt-0.5 leading-relaxed">
                  Gancho de 2s, roteiro, prompts com continuidade, capa Tesla, SEO e 7 idiomas prontos.
                </p>
              </div>
            </div>
            <div className="py-3.5 flex items-start gap-3.5">
              <Zap className="w-4 h-4 text-[#22C55E] shrink-0 mt-1" />
              <div>
                <p className="text-base font-bold text-[#F5F8F4]">Hevert aprova e gera no Google Flow</p>
                <p className="text-sm text-[#A6B8AC] mt-0.5 leading-relaxed">
                  Você valida cada cena e gera os clipes dentro da cota gratuita diária (~50 créditos/dia).
                </p>
              </div>
            </div>
            <div className="py-3.5 last:pb-0 flex items-start gap-3.5">
              <SlidersHorizontal className="w-4 h-4 text-[#FACC15] shrink-0 mt-1" />
              <div>
                <p className="text-base font-bold text-[#F5F8F4]">Muse é o editor fora do app</p>
                <p className="text-sm text-[#A6B8AC] mt-0.5 leading-relaxed">
                  Áudio masculino pt-BR, ritmo 1.25x com 1 pausa e corte final acontecem lá no Muse.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 glass-card rounded-3xl p-6 sm:p-7 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <TrendingUp className="w-5 h-5 text-[#FACC15] shrink-0" />
              <h2 className="text-xl font-bold text-[#F5F8F4]">Próximas publicações</h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('agenda')}
              className="text-sm font-bold text-[#FACC15] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Abrir agenda
            </button>
          </div>

          <div className="divide-y divide-white/[0.08]">
            {topUpcoming.map((slot) => (
              <div key={slot.id} className="py-4 first:pt-1 last:pb-1 flex items-center justify-between gap-4">
                <div className="min-w-0 space-y-0.5">
                  <p className="text-base font-bold text-[#F5F8F4] truncate">{slot.title}</p>
                  <p className="text-xs sm:text-sm text-[#A6B8AC] tabular-nums">
                    {formatPtDate(slot.date)} · {slot.time} ·{' '}
                    {slot.channel === 'youtube' ? 'YouTube' : 'Instagram'}
                  </p>
                </div>
                <span
                  className={`text-xs font-bold whitespace-nowrap shrink-0 ${
                    slot.status === 'agendado'
                      ? 'text-[#38BDF8]'
                      : slot.status === 'aprovado'
                        ? 'text-[#86EFAC]'
                        : slot.date === PROTECTED_DATE
                          ? 'text-[#FACC15]'
                          : 'text-[#A6B8AC]'
                  }`}
                >
                  {slot.status === 'agendado'
                    ? 'Agendado'
                    : slot.status === 'aprovado'
                      ? 'Aprovado'
                      : slot.status === 'em_edicao_muse'
                        ? 'No Muse'
                        : 'Planejado'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
