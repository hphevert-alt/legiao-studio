import { ArrowRight, CalendarDays, Film, ShieldAlert, TrendingUp, Wrench } from 'lucide-react';
import { PROTECTED_DATE } from '../data/seed';
import { formatPtDate, formatPtNumber } from '../lib/storage';
import type { AppState, IdeaItem, TabId } from '../types';

interface HomeViewProps {
  state: AppState;
  onStartWizardWithIdea: (idea: IdeaItem) => void;
  onContinueDraft: () => void;
  onNavigate: (tab: TabId) => void;
}

export function HomeView({
  state,
  onStartWizardWithIdea,
  onContinueDraft,
  onNavigate,
}: HomeViewProps) {
  const nextIdea =
    [...state.ideas]
      .sort((a, b) => a.rank - b.rank)
      .find((item) => item.status !== 'postado' && item.channel === 'youtube') || state.ideas[0];

  const protectedSlot = state.schedule.find((s) => s.date === PROTECTED_DATE);
  const creditsRemaining = Math.max(0, state.flowCredits.dailyLimit - state.flowCredits.usedToday);
  const creditsPct = Math.min(100, Math.round((state.flowCredits.usedToday / state.flowCredits.dailyLimit) * 100));

  const teslaMetric = state.metrics.find((m) => m.id === 'metric-tesla');
  const grebMetric = state.metrics.find((m) => m.id === 'metric-grebennikov');
  const dobraMetric = state.metrics.find((m) => m.id === 'metric-dobra');
  const topUpcoming = state.schedule
    .filter((s) => s.status !== 'postado')
    .sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`))
    .slice(0, 4);

  return (
    <div className="space-y-8">
      {/* Hero: Próxima Produção */}
      <section className="relative overflow-hidden rounded-2xl border border-[#26332A] bg-[#121814]">
        <div className="grid lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <p className="text-sm font-medium text-[#FACC15]">
                Próxima produção · Estúdio custo zero
              </p>
              <h1
                className="text-3xl sm:text-4xl lg:text-[2.6rem] font-black leading-[1.08] text-[#F3F6F1]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {state.draft.theme || nextIdea?.title || 'Tesla parte 2'}
              </h1>
              <p className="text-base text-[#C5D1C8] leading-relaxed max-w-[60ch]">
                Rascunho parado no passo <span className="font-semibold text-[#FACC15] tabular-nums">{state.draft.currentStep} de 6</span> ·{' '}
                {state.draft.channel === 'youtube' ? 'YouTube' : 'Instagram'} ·{' '}
                {state.draft.format === 'long'
                  ? 'Vídeo Longo 16:9'
                  : state.draft.format === 'reel'
                    ? 'Reel 9:16'
                    : `Short ${state.draft.shortDuration}`}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={onContinueDraft}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-[#FACC15] hover:bg-[#EAB308] text-[#0A0E0B] text-base font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Film className="w-5 h-5 shrink-0" />
                <span>Continuar passo a passo</span>
              </button>

              {nextIdea && (
                <button
                  type="button"
                  onClick={() => onStartWizardWithIdea(nextIdea)}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl border border-[#2D3E32] bg-[#19221C] hover:border-[#22C55E] text-[#F3F6F1] text-base font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Nova fila: {nextIdea.title}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[210px] lg:min-h-full bg-[#0A0E0B]">
            <img
              src="/src/assets/images/hero_studio_cinema_1798406708524.jpg"
              alt="Estúdio cinematográfico escuro com bobina de latão e iluminação verde e dourada"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(18,24,20,0.88) 0%, rgba(18,24,20,0.18) 45%, rgba(10,14,11,0.55) 100%)',
              }}
            />
            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#FACC15]">Fluxo Legião Oficial</p>
                <p className="text-sm font-semibold text-white">IA faz ~95% · Hevert aprova</p>
              </div>
              <p className="text-sm font-mono font-bold text-[#86EFAC] tabular-nums">
                {creditsRemaining}/{state.flowCredits.dailyLimit} Flow
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Protected premiere notice for Monday 28/12/2026 */}
      {protectedSlot && (
        <section className="rounded-2xl border border-[#EAB308]/40 bg-[#171A10] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-[#FACC15] font-bold text-base">
              <ShieldAlert className="w-5 h-5 shrink-0" />
              <span>Segunda 28/12/2026 protegida</span>
            </div>
            <p className="text-sm sm:text-base text-[#E5E7DC] leading-relaxed">
              Dia reservado exclusivamente para a estreia de <strong className="text-white">Brasil Tem Saída</strong> às{' '}
              <span className="font-mono tabular-nums font-semibold">18:00</span> no Instagram. Shorts do YouTube começam na{' '}
              <strong className="text-white">terça 29/12/2026</strong> (2 a 3 por dia, seg–sex).
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('agenda')}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border border-[#FACC15]/50 text-[#FACC15] hover:bg-[#FACC15]/10 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            <CalendarDays className="w-4 h-4 shrink-0" />
            <span>Ver agenda</span>
          </button>
        </section>
      )}

      {/* 4-column key strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-[#26332A] bg-[#121814] p-5 space-y-2">
          <p className="text-sm text-[#A6B4AA]">Tesla (YT Short)</p>
          <p className="text-2xl sm:text-3xl font-black text-[#FACC15] tabular-nums">
            {formatPtNumber(teslaMetric?.viewsTotal ?? 1200)}
          </p>
          <p className="text-xs text-[#86EFAC] tabular-nums">
            +{teslaMetric?.subscribersGained ?? 8} inscritos · crescendo
          </p>
        </div>

        <div className="rounded-2xl border border-[#26332A] bg-[#121814] p-5 space-y-2">
          <p className="text-sm text-[#A6B4AA]">Grebennikov (YT)</p>
          <p className="text-2xl sm:text-3xl font-black text-[#F3F6F1] tabular-nums">
            {formatPtNumber(grebMetric?.viewsTotal ?? 1100)}
          </p>
          <p className="text-xs text-[#86EFAC] tabular-nums">
            +{grebMetric?.subscribersGained ?? 7} inscritos · crescendo
          </p>
        </div>

        <div className="rounded-2xl border border-[#26332A] bg-[#121814] p-5 space-y-2">
          <p className="text-sm text-[#A6B4AA]">Dobra (1h)</p>
          <p className="text-2xl sm:text-3xl font-black text-[#F3F6F1] tabular-nums">
            {formatPtNumber(dobraMetric?.views1h ?? 71)}
          </p>
          <p className="text-xs text-[#A6B4AA]">views na 1ª hora</p>
        </div>

        <div className="rounded-2xl border border-[#26332A] bg-[#121814] p-5 space-y-2">
          <p className="text-sm text-[#A6B4AA]">Instagram</p>
          <p className="text-2xl sm:text-3xl font-black text-[#22C55E] tabular-nums">
            {state.instagramFollowers.toLocaleString('pt-BR')}
          </p>
          <p className="text-xs text-[#A6B4AA]">seguidores reais</p>
        </div>
      </section>

      {/* Split: Como funciona o estúdio custo zero + Créditos Flow + Próximos slots */}
      <section className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 rounded-2xl border border-[#26332A] bg-[#121814] p-6 space-y-5">
          <div className="flex items-center gap-2 text-[#F3F6F1]">
            <Wrench className="w-5 h-5 text-[#22C55E] shrink-0" />
            <h2 className="text-xl font-bold">Operação custo zero</h2>
          </div>

          <div className="divide-y divide-[#223026]">
            <div className="py-3 first:pt-0">
              <p className="text-base font-semibold text-[#F3F6F1]">IA faz cerca de 95% do trabalho</p>
              <p className="text-sm text-[#A6B4AA] mt-1 leading-relaxed">
                Roteiro, gancho 2s, prompts prontos com continuidade, capa Tesla, título SEO e traduções em 7 idiomas.
              </p>
            </div>
            <div className="py-3">
              <p className="text-base font-semibold text-[#F3F6F1]">Hevert aprova e gera cenas no Flow</p>
              <p className="text-sm text-[#A6B4AA] mt-1 leading-relaxed">
                Você revisa cada passo, copia os prompts e gera os clipes nos créditos gratuitos diários do Google Flow (~50/dia).
              </p>
            </div>
            <div className="py-3 last:pb-0">
              <p className="text-base font-semibold text-[#F3F6F1]">Editor de áudio e vídeo é o Muse (fora do app)</p>
              <p className="text-sm text-[#A6B4AA] mt-1 leading-relaxed">
                O app organiza tudo antes e depois do Muse. Áudio, cortes finais e ritmo 1.25x ficam lá fora.
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-[#26332A] space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#C5D1C8] font-medium">Créditos Flow hoje</span>
              <span className="font-mono font-bold text-[#FACC15] tabular-nums">
                {state.flowCredits.usedToday} / {state.flowCredits.dailyLimit} usados
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-[#1C271F] overflow-hidden">
              <div
                className="h-full bg-[#16A34A] transition-all duration-200"
                style={{ width: `${creditsPct}%` }}
              />
            </div>
            <p className="text-xs text-[#8A998E]">
              Restam <strong className="text-[#F3F6F1] tabular-nums">{creditsRemaining}</strong> créditos gratuitos estimados para hoje.
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-2xl border border-[#26332A] bg-[#121814] p-6 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-[#F3F6F1]">
              <TrendingUp className="w-5 h-5 text-[#FACC15] shrink-0" />
              <h2 className="text-xl font-bold">Próximas publicações</h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('agenda')}
              className="text-sm font-semibold text-[#FACC15] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Abrir agenda
            </button>
          </div>

          <div className="divide-y divide-[#223026]">
            {topUpcoming.map((slot) => (
              <div key={slot.id} className="py-3.5 first:pt-1 last:pb-1 flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-base font-semibold text-[#F3F6F1] truncate">{slot.title}</p>
                  <p className="text-sm text-[#A6B4AA] mt-0.5 tabular-nums">
                    {formatPtDate(slot.date)} · {slot.time} ·{' '}
                    {slot.channel === 'youtube' ? 'YouTube' : 'Instagram'}
                  </p>
                </div>
                <span className="text-xs font-medium text-[#86EFAC] whitespace-nowrap shrink-0 pt-1">
                  {slot.date === PROTECTED_DATE
                    ? 'Protegida'
                    : slot.status === 'aprovado'
                      ? 'Aprovado'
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
