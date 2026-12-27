import { useState } from 'react';
import { BookOpen, Check, ChevronLeft, ChevronRight, Send } from 'lucide-react';
import {
  generateDefaultCover,
  generateLocalPublish,
  generateLocalScenes,
  generateLocalScript,
} from '../lib/generator';
import type {
  FlowCreditState,
  IdeaItem,
  PublishData,
  SceneItem,
  ScheduleSlot,
  ScriptData,
  WizardDraft,
} from '../types';
import { Step1Theme, Step2Script, Step3Scenes } from './WizardStepsTop';
import { Step4Cover, Step5Publish, Step6ScheduleAndMetrics } from './WizardStepsBottom';

interface WizardViewProps {
  draft: WizardDraft;
  ideas: IdeaItem[];
  flowCredits: FlowCreditState;
  onUpdateDraft: (patch: Partial<WizardDraft>) => void;
  onSelectIdea: (idea: IdeaItem) => void;
  onToggleSceneGenerated: (sceneId: string) => void;
  onResetFlowCreditsToday: () => void;
  onScheduleFromWizard: (slot: Omit<ScheduleSlot, 'id'>) => void;
  onGoToMetrics: () => void;
  onOpenMuse: () => void;
  onChoiceSaved: (message: string) => void;
}

const STEPS = [
  { num: 1, short: 'Tema' },
  { num: 2, short: 'Roteiro' },
  { num: 3, short: 'Flow' },
  { num: 4, short: 'Capa' },
  { num: 5, short: 'Publicar' },
  { num: 6, short: 'Agenda' },
];

export function WizardView({
  draft,
  ideas,
  flowCredits,
  onUpdateDraft,
  onSelectIdea,
  onToggleSceneGenerated,
  onResetFlowCreditsToday,
  onScheduleFromWizard,
  onGoToMetrics,
  onOpenMuse,
  onChoiceSaved,
}: WizardViewProps) {
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');
  const [readingMode, setReadingMode] = useState(false);

  const step = Math.min(6, Math.max(1, draft.currentStep));
  const progressPct = Math.round(((step - 1) / 5) * 100);

  function goToStep(next: number) {
    setAiError('');
    onUpdateDraft({ currentStep: Math.min(6, Math.max(1, next)) });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleGenerateLocalScript() {
    setAiError('');
    const script = generateLocalScript(
      draft.theme || 'Mistério em estudo',
      draft.channel,
      draft.format,
      draft.shortDuration
    );
    onUpdateDraft({ script });
    onChoiceSaved('Roteiro pronto e salvo neste aparelho.');
  }

  function handleGenerateLocalScenes() {
    setAiError('');
    const result = generateLocalScenes(
      draft.theme || 'Mistério em estudo',
      draft.channel,
      draft.format,
      draft.shortDuration,
      draft.script,
      draft.creditsPerScene
    );
    onUpdateDraft({ characterAnchor: result.characterAnchor, scenes: result.scenes });
    onChoiceSaved('Prompts Google Flow gerados e salvos.');
  }

  function handleApplyDefaultCover() {
    const cover = generateDefaultCover(draft.theme || 'Mistério em estudo', draft.channel, draft.format);
    onUpdateDraft({ cover });
    onChoiceSaved('Texto da capa padrão Tesla aplicado.');
  }

  function handleGenerateLocalPublish() {
    setAiError('');
    const publish = generateLocalPublish(
      draft.theme || 'Mistério em estudo',
      draft.channel,
      draft.format,
      draft.script
    );
    onUpdateDraft({ publish });
    onChoiceSaved('Pacote SEO e traduções salvos.');
  }

  async function callServerAi(task: 'script' | 'scenes' | 'publish') {
    setIsAiLoading(true);
    setAiError('');
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          task,
          theme: draft.theme,
          channel: draft.channel,
          format: draft.format,
          shortDuration: draft.shortDuration,
          currentScript: draft.script
            ? `${draft.script.hook2s}\n${draft.script.bodySections.map((b) => b.narration).join('\n')}\n${draft.script.cherryOnTop}`
            : '',
        }),
      });
      const json = await response.json();
      if (!response.ok || json.error) {
        setAiError(json.error || 'Não foi possível gerar via IA no servidor.');
        return;
      }

      if (task === 'script' && json.data) {
        const d = json.data;
        const script: ScriptData = {
          source: 'ia',
          hook2s: String(d.hook2s || ''),
          bodySections: Array.isArray(d.bodySections)
            ? d.bodySections.map((s: { title?: string; timecode?: string; narration?: string }, idx: number) => ({
                id: `ia-sec-${idx + 1}`,
                title: String(s.title || `Bloco ${idx + 1}`),
                timecode: String(s.timecode || ''),
                narration: String(s.narration || ''),
              }))
            : [],
          cherryOnTop: String(d.cherryOnTop || ''),
          cta: String(d.cta || ''),
          voiceDirection: String(d.voiceDirection || 'Narração masculina pt-BR, 1.25x com 1 pausa.'),
        };
        onUpdateDraft({ script });
      }

      if (task === 'scenes' && json.data) {
        const d = json.data;
        const scenes: SceneItem[] = Array.isArray(d.scenes)
          ? d.scenes.map(
              (
                s: {
                  label?: string;
                  timecode?: string;
                  emotion?: string;
                  pauseCue?: string;
                  voiceLine?: string;
                  flowPrompt?: string;
                },
                idx: number
              ) => ({
                id: `ia-scene-${idx + 1}-${Date.now()}`,
                index: idx + 1,
                label: String(s.label || `Cena ${idx + 1}`),
                timecode: String(s.timecode || ''),
                emotion: String(s.emotion || ''),
                pauseCue: String(s.pauseCue || ''),
                voiceLine: String(s.voiceLine || ''),
                flowPrompt: String(s.flowPrompt || ''),
                creditsCost: draft.creditsPerScene,
                generatedInFlow: false,
              })
            )
          : [];
        onUpdateDraft({
          characterAnchor: String(d.characterAnchor || draft.characterAnchor),
          scenes,
        });
      }

      if (task === 'publish' && json.data) {
        const d = json.data;
        const publish: PublishData = {
          seoTitle: String(d.seoTitle || ''),
          description: String(d.description || ''),
          hashtags: Array.isArray(d.hashtags) ? d.hashtags.map(String) : [],
          pinnedComment: String(d.pinnedComment || ''),
          translations: Array.isArray(d.translations) ? d.translations : [],
          checklist: draft.publish?.checklist || {
            hookStrong: false,
            ctaCorrect: false,
            museEdited: false,
            flowRulesChecked: false,
            coverTeslaReady: false,
            seoAndPinnedReady: false,
            hevertFinalOk: false,
          },
        };
        onUpdateDraft({ publish });
      }
    } catch {
      setAiError(
        'Não foi possível conectar ao servidor de IA. Você pode usar os botões "(grátis)" que funcionam instantaneamente offline.'
      );
    } finally {
      setIsAiLoading(false);
    }
  }

  const showReadingToggle = step === 2 || step === 3 || step === 5;

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Studio Stepper Header (Linear / YouTube Studio style) */}
      <section className="glass-card-strong rounded-3xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1
              className="text-xl sm:text-2xl lg:text-3xl font-black text-[#F5F8F4]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Criar vídeo passo a passo
            </h1>
            <p className="text-xs sm:text-sm text-[#A6B8AC] mt-0.5 tabular-nums">
              Passo {step} de 6 · Tema atual: <strong className="text-[#FACC15]">{draft.theme || '—'}</strong>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start sm:self-center">
            {showReadingToggle && (
              <button
                type="button"
                onClick={() => setReadingMode((v) => !v)}
                className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl border text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  readingMode
                    ? 'border-[#FACC15] bg-[#FACC15]/15 text-[#FACC15]'
                    : 'border-white/14 bg-white/[0.04] text-[#C6D4CA] hover:text-white'
                }`}
              >
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>{readingMode ? 'Leitura ligada' : 'Modo leitura'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenMuse}
              className="btn-green-glow inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4 shrink-0" />
              <span>Enviar para o Muse</span>
            </button>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-[#B7C7BC] leading-snug">
          Suas escolhas ficam salvas neste aparelho. Toque em Enviar para o Muse para ele produzir.
        </p>

        {/* Connected Numbered Stepper: Concluído / Atual / Pendente */}
        <div className="relative pt-1">
          {/* Background connecting track */}
          <div
            className="absolute top-[22px] left-5 right-5 h-[3px] rounded-full bg-white/10"
            aria-hidden="true"
          />
          {/* Active progress line */}
          <div
            className="absolute top-[22px] left-5 h-[3px] rounded-full transition-all duration-300"
            aria-hidden="true"
            style={{
              width: `calc((100% - 2.5rem) * ${progressPct / 100})`,
              background: 'linear-gradient(90deg, #16A34A 0%, #22C55E 55%, #FACC15 100%)',
            }}
          />

          <div className="relative grid grid-cols-6 gap-1">
            {STEPS.map((st) => {
              const isCurrent = st.num === step;
              const isDone = st.num < step;
              return (
                <button
                  key={st.num}
                  type="button"
                  onClick={() => goToStep(st.num)}
                  className="flex flex-col items-center gap-1.5 min-h-[48px] focus-visible:outline-none group cursor-pointer"
                >
                  <span
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-black tabular-nums transition-all duration-200 ${
                      isCurrent
                        ? 'bg-[#FACC15] text-[#08100A] shadow-[0_0_0_4px_rgba(250,204,21,0.2),0_8px_18px_-4px_rgba(250,204,21,0.55)] scale-105'
                        : isDone
                          ? 'bg-[#16A34A] text-white shadow-[0_0_0_3px_rgba(34,197,94,0.18)]'
                          : 'bg-[#0F1712] text-[#8EA194] border border-white/18 group-hover:border-white/40 group-hover:text-[#F5F8F4]'
                    }`}
                  >
                    {isDone ? <Check className="w-4.5 h-4.5 stroke-[2.8]" /> : st.num}
                  </span>
                  <span
                    className={`text-[11px] sm:text-xs font-semibold truncate max-w-full ${
                      isCurrent ? 'text-[#FACC15]' : isDone ? 'text-[#86EFAC]' : 'text-[#8EA194]'
                    }`}
                  >
                    {st.short}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Active step panel with smooth entrance + optional Reading Mode */}
      <div
        key={step}
        className={`min-h-[360px] animate-step-in ${readingMode && showReadingToggle ? 'reading-mode' : ''}`}
      >
        {step === 1 && (
          <Step1Theme
            draft={draft}
            ideas={ideas}
            onUpdate={onUpdateDraft}
            onSelectIdea={onSelectIdea}
          />
        )}

        {step === 2 && (
          <Step2Script
            draft={draft}
            isAiLoading={isAiLoading}
            aiError={aiError}
            onGenerateLocal={handleGenerateLocalScript}
            onGenerateAi={() => callServerAi('script')}
            onUpdate={onUpdateDraft}
          />
        )}

        {step === 3 && (
          <Step3Scenes
            draft={draft}
            flowCredits={flowCredits}
            isAiLoading={isAiLoading}
            aiError={aiError}
            onGenerateLocal={handleGenerateLocalScenes}
            onGenerateAi={() => callServerAi('scenes')}
            onUpdate={onUpdateDraft}
            onToggleSceneGenerated={onToggleSceneGenerated}
            onResetFlowCreditsToday={onResetFlowCreditsToday}
          />
        )}

        {step === 4 && (
          <Step4Cover
            draft={draft}
            onUpdate={onUpdateDraft}
            onApplyDefaultCover={handleApplyDefaultCover}
          />
        )}

        {step === 5 && (
          <Step5Publish
            draft={draft}
            isAiLoading={isAiLoading}
            aiError={aiError}
            onGenerateLocal={handleGenerateLocalPublish}
            onGenerateAi={() => callServerAi('publish')}
            onUpdate={onUpdateDraft}
          />
        )}

        {step === 6 && (
          <Step6ScheduleAndMetrics
            draft={draft}
            onUpdateDraft={onUpdateDraft}
            onScheduleFromWizard={onScheduleFromWizard}
            onGoToMetrics={onGoToMetrics}
          />
        )}
      </div>

      {/* Step-level prominent Muse handoff strip */}
      <div className="glass-card rounded-2xl border border-[#22C55E]/35 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-sm text-[#D7E4DB] leading-relaxed">
          Suas escolhas ficam salvas neste aparelho. Toque em <strong className="text-[#FACC15]">Enviar para o Muse</strong> para ele produzir.
        </p>
        <button
          type="button"
          onClick={onOpenMuse}
          className="btn-green-glow w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-2xl text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Send className="w-4 h-4 shrink-0" />
          <span>Enviar para o Muse</span>
        </button>
      </div>

      {/* Step navigation footer */}
      <div className="pt-5 border-t border-white/[0.1] flex items-center justify-between gap-4">
        <button
          type="button"
          disabled={step === 1}
          onClick={() => goToStep(step - 1)}
          className="inline-flex items-center justify-center gap-2 min-h-[50px] px-5 rounded-2xl border border-white/14 bg-[#101812]/80 text-[#F5F8F4] text-base font-semibold disabled:opacity-35 hover:border-white/30 transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5 shrink-0" />
          <span>Voltar</span>
        </button>

        {step < 6 ? (
          <button
            type="button"
            onClick={() => {
              if (step === 1 && !draft.script) {
                const script = generateLocalScript(
                  draft.theme || 'Tesla parte 2',
                  draft.channel,
                  draft.format,
                  draft.shortDuration
                );
                const cover = generateDefaultCover(
                  draft.theme || 'Tesla parte 2',
                  draft.channel,
                  draft.format
                );
                onUpdateDraft({ currentStep: 2, script, cover });
                window.scrollTo({ top: 0, behavior: 'smooth' });
                return;
              }
              if (step === 2 && draft.scenes.length === 0) {
                const result = generateLocalScenes(
                  draft.theme || 'Tesla parte 2',
                  draft.channel,
                  draft.format,
                  draft.shortDuration,
                  draft.script,
                  draft.creditsPerScene
                );
                onUpdateDraft({
                  currentStep: 3,
                  characterAnchor: result.characterAnchor,
                  scenes: result.scenes,
                });
                window.scrollTo({ top: 0, behavior: 'smooth' });
                return;
              }
              if (step === 4 && !draft.publish) {
                const publish = generateLocalPublish(
                  draft.theme || 'Tesla parte 2',
                  draft.channel,
                  draft.format,
                  draft.script
                );
                onUpdateDraft({ currentStep: 5, publish });
                window.scrollTo({ top: 0, behavior: 'smooth' });
                return;
              }
              goToStep(step + 1);
            }}
            className="btn-primary-glow inline-flex items-center justify-center gap-2 min-h-[50px] px-6 rounded-2xl text-base font-black cursor-pointer"
          >
            <span>Próximo: {STEPS[step]?.short}</span>
            <ChevronRight className="w-5 h-5 shrink-0" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onGoToMetrics}
            className="btn-green-glow inline-flex items-center justify-center gap-2 min-h-[50px] px-6 rounded-2xl text-base font-bold cursor-pointer"
          >
            <span>Ver métricas</span>
            <ChevronRight className="w-5 h-5 shrink-0" />
          </button>
        )}
      </div>
    </div>
  );
}
