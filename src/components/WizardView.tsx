import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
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
}: WizardViewProps) {
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');

  const step = Math.min(6, Math.max(1, draft.currentStep));
  const progressPct = Math.round((step / 6) * 100);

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
  }

  function handleApplyDefaultCover() {
    const cover = generateDefaultCover(draft.theme || 'Mistério em estudo', draft.channel, draft.format);
    onUpdateDraft({ cover });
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

  return (
    <div className="space-y-6">
      {/* Wizard header + progress bar */}
      <section className="rounded-2xl border border-[#26332A] bg-[#121814] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1
              className="text-xl sm:text-2xl font-black text-[#F3F6F1]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Criar vídeo passo a passo
            </h1>
            <p className="text-xs sm:text-sm text-[#A6B4AA] mt-0.5 tabular-nums">
              Passo {step} de 6 · {progressPct}% concluído · Rascunho salvo no navegador
            </p>
          </div>
          <span className="text-xs font-medium text-[#86EFAC]">
            Tema: <strong className="text-[#F3F6F1]">{draft.theme || '—'}</strong>
          </span>
        </div>

        {/* Continuous progress track */}
        <div className="w-full h-2 rounded-full bg-[#1C271F] overflow-hidden">
          <div
            className="h-full bg-[#FACC15] transition-all duration-200"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Clickable step rail */}
        <div className="grid grid-cols-6 gap-1.5">
          {STEPS.map((st) => {
            const active = st.num === step;
            const done = st.num < step;
            return (
              <button
                key={st.num}
                type="button"
                onClick={() => goToStep(st.num)}
                className={`min-h-[44px] px-1.5 py-2 rounded-xl text-center transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#FACC15] text-[#0A0E0B] font-bold'
                    : done
                      ? 'bg-[#16A34A]/20 text-[#86EFAC] font-semibold'
                      : 'bg-[#0D130F] text-[#8FA195] hover:text-[#F3F6F1]'
                }`}
              >
                <span className="block text-xs font-black tabular-nums leading-none">{st.num}</span>
                <span className="block text-[11px] mt-1 truncate">{st.short}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active step panel */}
      <div className="min-h-[360px]">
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
            onScheduleFromWizard={onScheduleFromWizard}
            onGoToMetrics={onGoToMetrics}
          />
        )}
      </div>

      {/* Step navigation footer */}
      <div className="pt-4 border-t border-[#26332A] flex items-center justify-between gap-4">
        <button
          type="button"
          disabled={step === 1}
          onClick={() => goToStep(step - 1)}
          className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-xl border border-[#26332A] bg-[#121814] text-[#F3F6F1] text-base font-semibold disabled:opacity-40 cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5 shrink-0" />
          <span>Voltar</span>
        </button>

        {step < 6 ? (
          <button
            type="button"
            onClick={() => {
              // Auto-generate friendly defaults when advancing into empty steps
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
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-xl bg-[#FACC15] hover:bg-[#EAB308] text-[#0A0E0B] text-base font-bold cursor-pointer"
          >
            <span>Próximo: {STEPS[step]?.short}</span>
            <ChevronRight className="w-5 h-5 shrink-0" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onGoToMetrics}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-base font-bold cursor-pointer"
          >
            <span>Ver métricas</span>
            <ChevronRight className="w-5 h-5 shrink-0" />
          </button>
        )}
      </div>
    </div>
  );
}
