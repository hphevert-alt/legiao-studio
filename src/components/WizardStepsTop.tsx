import { AlertTriangle, CheckCircle2, RotateCcw, Sparkles, Wand2 } from 'lucide-react';
import { findFamousNames, sanitizeFamousNames } from '../lib/generator';
import type {
  Channel,
  FlowCreditState,
  IdeaItem,
  SceneItem,
  ShortDuration,
  VideoFormat,
  WizardDraft,
} from '../types';
import { CopyButton } from './CopyButton';
import { FreeVideoToolsSection } from './FreeVideoToolsSection';

const FLOW_RULES = [
  'Personagem nunca olha para a câmera (perfil ou 3/4).',
  'Continuidade total de rosto, roupa, ambiente e objetos.',
  'Último frame da cena vira o primeiro da próxima.',
  'Voz masculina acompanha emoção: ritmo 1.25x com 1 pausa.',
  'Emoção contida nos olhos, sem arregalar.',
  'Câmera com movimento lateral leve (sem zoom brusco).',
  'Inventor/personagem genérico, sem nome de pessoa famosa.',
];

interface Step1Props {
  draft: WizardDraft;
  ideas: IdeaItem[];
  onUpdate: (patch: Partial<WizardDraft>) => void;
  onSelectIdea: (idea: IdeaItem) => void;
}

export function Step1Theme({ draft, ideas, onUpdate, onSelectIdea }: Step1Props) {
  const sortedIdeas = [...ideas].sort((a, b) => a.rank - b.rank);

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h2 className="text-xl sm:text-2xl font-bold text-[#F3F6F1]">1. Escolha o tema e o formato</h2>
        <p className="text-base text-[#A6B4AA]">
          Selecione da fila ranqueada ou digite um assunto novo.
        </p>
      </div>

      {/* Format selector */}
      <div className="space-y-2.5">
        <p className="text-sm font-semibold text-[#C5D1C8]">Formato do vídeo</p>
        <div className="grid sm:grid-cols-3 gap-3">
          {(
            [
              {
                id: 'short' as VideoFormat,
                channel: 'youtube' as Channel,
                title: 'Short vertical (9:16)',
                desc: 'YouTube · 60s ou até 3 min',
              },
              {
                id: 'reel' as VideoFormat,
                channel: 'instagram' as Channel,
                title: 'Reel Instagram (9:16)',
                desc: 'Política, bolso e família · seg/qua/sex 18h',
              },
              {
                id: 'long' as VideoFormat,
                channel: 'youtube' as Channel,
                title: 'Vídeo Longo (16:9)',
                desc: 'YouTube · 8 a 10 min em capítulos',
              },
            ]
          ).map((opt) => {
            const active = draft.format === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() =>
                  onUpdate({
                    format: opt.id,
                    channel: opt.channel,
                    cover: {
                      ...draft.cover,
                      orientation: opt.id === 'long' ? 'horizontal' : 'vertical',
                    },
                  })
                }
                className={`text-left min-h-[76px] p-4 rounded-2xl border transition-colors cursor-pointer ${
                  active
                    ? 'border-[#FACC15] bg-[#1A2116] text-[#F3F6F1]'
                    : 'border-[#26332A] bg-[#121814] text-[#C5D1C8] hover:border-[#3A4F40]'
                }`}
              >
                <p className={`text-base font-bold ${active ? 'text-[#FACC15]' : 'text-[#F3F6F1]'}`}>
                  {opt.title}
                </p>
                <p className="text-xs sm:text-sm text-[#A6B4AA] mt-1">{opt.desc}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Short duration toggle */}
      {draft.format === 'short' && (
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm font-semibold text-[#C5D1C8]">Duração do Short:</span>
          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#121814] border border-[#26332A]">
            {(
              [
                { id: '60s', label: '60 segundos' },
                { id: '3min', label: 'Até 3 minutos' },
              ] as { id: ShortDuration; label: string }[]
            ).map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => onUpdate({ shortDuration: d.id })}
                className={`min-h-[40px] px-4 rounded-lg text-sm font-semibold cursor-pointer ${
                  draft.shortDuration === d.id
                    ? 'bg-[#19221C] text-[#FACC15]'
                    : 'text-[#A6B4AA] hover:text-[#F3F6F1]'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Custom theme input */}
      <div className="grid sm:grid-cols-12 gap-4">
        <label className="sm:col-span-8 block space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-semibold text-[#C5D1C8]">Tema atual (ou digite um novo)</span>
            <span className="text-xs font-mono text-[#8FA195] tabular-nums">
              {draft.theme.length} caracteres
            </span>
          </div>
          <input
            type="text"
            value={draft.theme}
            onChange={(e) => onUpdate({ theme: e.target.value, selectedIdeaId: null })}
            placeholder="Ex.: Leonardo da Vinci e o voo ou novo tema..."
            className="w-full min-h-[52px] px-4 rounded-xl bg-[#0D130F] border border-[#26332A] text-base sm:text-lg font-semibold text-[#F3F6F1] placeholder:text-[#66756A] focus:outline-none focus:border-[#FACC15]"
          />
        </label>

        <label className="sm:col-span-4 block space-y-1.5">
          <span className="text-sm font-semibold text-[#C5D1C8]">Canal</span>
          <select
            value={draft.channel}
            onChange={(e) => {
              const ch = e.target.value as Channel;
              onUpdate({
                channel: ch,
                format: ch === 'instagram' ? 'reel' : draft.format === 'reel' ? 'short' : draft.format,
              });
            }}
            className="w-full min-h-[52px] px-4 rounded-xl bg-[#0D130F] border border-[#26332A] text-base text-[#F3F6F1] focus:outline-none focus:border-[#FACC15]"
          >
            <option value="youtube">YouTube (CTA: inscreva-se)</option>
            <option value="instagram">Instagram (CTA: segue e compartilhe)</option>
          </select>
        </label>
      </div>

      {/* Ranked queue picker */}
      <div className="space-y-3">
        <p className="text-sm font-semibold text-[#C5D1C8]">Fila de ideias ranqueada</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {sortedIdeas.map((idea) => {
            const selected = draft.selectedIdeaId === idea.id || draft.theme === idea.title;
            return (
              <button
                key={idea.id}
                type="button"
                onClick={() => onSelectIdea(idea)}
                className={`text-left p-4 rounded-2xl border transition-colors cursor-pointer space-y-1.5 ${
                  selected
                    ? 'border-[#22C55E] bg-[#142018]'
                    : 'border-[#26332A] bg-[#121814] hover:border-[#3A4F40]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-black text-[#FACC15] tabular-nums">
                    {String(idea.rank).padStart(2, '0')}
                  </span>
                  <span className="text-xs text-[#8FA195]">
                    {idea.channel === 'youtube' ? 'YouTube' : 'Instagram'}
                  </span>
                </div>
                <p className="text-base font-bold text-[#F3F6F1]">{idea.title}</p>
                <p className="text-xs text-[#A6B4AA] line-clamp-2 leading-relaxed">{idea.angle}</p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

interface Step2Props {
  draft: WizardDraft;
  isAiLoading: boolean;
  aiError: string;
  onGenerateLocal: () => void;
  onGenerateAi: () => void;
  onUpdate: (patch: Partial<WizardDraft>) => void;
}

export function Step2Script({
  draft,
  isAiLoading,
  aiError,
  onGenerateLocal,
  onGenerateAi,
  onUpdate,
}: Step2Props) {
  const script = draft.script;
  const hasForbiddenSegue =
    draft.channel === 'youtube' &&
    Boolean(script) &&
    /\b(segue|seguir|me siga|siga)\b/i.test(script?.cta || '');

  const fullScriptText = script
    ? [
        `TEMA: ${draft.theme}`,
        `GANCHO (0–2s): ${script.hook2s}`,
        '',
        ...script.bodySections.map((s) => `[${s.timecode}] ${s.title}\n${s.narration}`),
        '',
        `CEREJA DO BOLO (final): ${script.cherryOnTop}`,
        `CTA: ${script.cta}`,
        '',
        `DIREÇÃO DE VOZ: ${script.voiceDirection}`,
      ].join('\n')
    : '';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-bold text-[#F3F6F1]">2. Roteiro com gancho e cereja do bolo</h2>
          <p className="text-base text-[#A6B4AA]">
            Narração masculina pt-BR ·{' '}
            {draft.channel === 'youtube'
              ? 'CTA YouTube: inscreva-se (nunca seguir)'
              : 'CTA Instagram: segue e compartilhe para mais conteúdos como este'}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onGenerateLocal}
            className="btn-primary-glow inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl text-sm font-black whitespace-nowrap cursor-pointer"
          >
            <Wand2 className="w-4 h-4 shrink-0" />
            <span>Gerar roteiro (grátis)</span>
          </button>

          <button
            type="button"
            disabled={isAiLoading}
            onClick={onGenerateAi}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl border border-[#22C55E]/60 bg-[#142018] hover:bg-[#1A2B20] text-[#86EFAC] text-sm font-semibold whitespace-nowrap disabled:opacity-50 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>{isAiLoading ? 'Gerando...' : 'Refinar com IA'}</span>
          </button>
        </div>
      </div>

      {aiError && (
        <div className="rounded-xl border border-red-500/40 bg-red-950/30 p-4 text-sm text-red-200 leading-relaxed">
          {aiError}
        </div>
      )}

      {!script ? (
        <div className="glass-card rounded-2xl p-8 text-center space-y-4">
          <p className="text-base text-[#C5D1C8]">
            Clique em <strong className="text-[#FACC15]">Gerar roteiro (grátis)</strong> para montar gancho de 2 segundos,{' '}
            {draft.format === 'long' ? 'capítulos de 8 a 10 min' : `blocos de ${draft.shortDuration}`}, cereja do bolo e CTA certo.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs sm:text-sm text-[#8FA195]">
              Origem: {script.source === 'ia' ? 'IA do servidor' : 'Motor local custo zero'} · Editável livremente
            </p>
            <CopyButton text={fullScriptText} label="Copiar roteiro completo" />
          </div>

          <label className="block space-y-1.5">
            <span className="text-sm font-bold text-[#FACC15]">Gancho (primeiros 2 segundos)</span>
            <textarea
              rows={2}
              value={script.hook2s}
              onChange={(e) => onUpdate({ script: { ...script, hook2s: e.target.value } })}
              className="w-full p-4 rounded-xl bg-[#0D130F] border border-[#EAB308]/50 text-base sm:text-lg font-semibold text-[#F3F6F1] focus:outline-none focus:border-[#FACC15]"
            />
          </label>

          <div className="space-y-4">
            <p className="text-sm font-semibold text-[#C5D1C8]">
              {draft.format === 'long' ? 'Capítulos do vídeo longo (8–10 min)' : 'Desenvolvimento'}
            </p>
            {script.bodySections.map((sec, idx) => (
              <div key={sec.id} className="glass-card rounded-2xl p-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[#F3F6F1]">{sec.title}</span>
                  <span className="text-xs font-mono text-[#86EFAC] tabular-nums">{sec.timecode}</span>
                </div>
                <textarea
                  rows={3}
                  value={sec.narration}
                  onChange={(e) => {
                    const next = [...script.bodySections];
                    next[idx] = { ...sec, narration: e.target.value };
                    onUpdate({ script: { ...script, bodySections: next } });
                  }}
                  className="w-full p-3.5 rounded-xl bg-[#0D130F] border border-[#223026] text-base text-[#E5ECE7] leading-relaxed focus:outline-none focus:border-[#FACC15]"
                />
              </div>
            ))}
          </div>

          <label className="block space-y-1.5">
            <span className="text-sm font-bold text-[#86EFAC]">Cereja do bolo (revelação final)</span>
            <textarea
              rows={3}
              value={script.cherryOnTop}
              onChange={(e) => onUpdate({ script: { ...script, cherryOnTop: e.target.value } })}
              className="w-full p-4 rounded-xl bg-[#0D130F] border border-[#16A34A]/50 text-base text-[#F3F6F1] leading-relaxed focus:outline-none focus:border-[#22C55E]"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-sm font-bold text-[#FACC15]">
              CTA final ({draft.channel === 'youtube' ? 'YouTube: inscreva-se' : 'Instagram: segue e compartilhe'})
            </span>
            <textarea
              rows={2}
              value={script.cta}
              onChange={(e) => onUpdate({ script: { ...script, cta: e.target.value } })}
              className={`w-full p-4 rounded-xl bg-[#0D130F] border text-base text-[#F3F6F1] focus:outline-none ${
                hasForbiddenSegue ? 'border-red-500' : 'border-[#26332A] focus:border-[#FACC15]'
              }`}
            />
            {hasForbiddenSegue && (
              <p className="text-sm font-semibold text-red-400">
                Atenção: no YouTube use "inscreva-se" — nunca "seguir" ou "segue".
              </p>
            )}
          </label>

          <div className="rounded-xl border border-[#26332A] bg-[#121814] p-4 space-y-1">
            <p className="text-xs font-semibold text-[#8FA195]">Direção de narração masculina pt-BR (gravar/ajustar no Muse)</p>
            <p className="text-sm text-[#D7E0D9] leading-relaxed">{script.voiceDirection}</p>
          </div>
        </div>
      )}
    </div>
  );
}

interface Step3Props {
  draft: WizardDraft;
  flowCredits: FlowCreditState;
  isAiLoading: boolean;
  aiError: string;
  onGenerateLocal: () => void;
  onGenerateAi: () => void;
  onUpdate: (patch: Partial<WizardDraft>) => void;
  onToggleSceneGenerated: (sceneId: string) => void;
  onResetFlowCreditsToday: () => void;
}

export function Step3Scenes({
  draft,
  flowCredits,
  isAiLoading,
  aiError,
  onGenerateLocal,
  onGenerateAi,
  onUpdate,
  onToggleSceneGenerated,
  onResetFlowCreditsToday,
}: Step3Props) {
  const remaining = Math.max(0, flowCredits.dailyLimit - flowCredits.usedToday);
  const pct = Math.min(100, Math.round((flowCredits.usedToday / flowCredits.dailyLimit) * 100));
  const plannedBatchCost = draft.scenes
    .filter((s) => !s.generatedInFlow)
    .reduce((sum, s) => sum + s.creditsCost, 0);
  const allPromptsText = draft.scenes
    .map((s) => `=== ${s.label} (${s.timecode}) ===\n${s.flowPrompt}`)
    .join('\n\n');

  function fixFamousNamesInScene(scene: SceneItem) {
    const updated = draft.scenes.map((s) =>
      s.id === scene.id ? { ...s, flowPrompt: sanitizeFamousNames(s.flowPrompt) } : s
    );
    onUpdate({ scenes: updated });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-bold text-[#F3F6F1]">3. Cenas e prompts Google Flow</h2>
          <p className="text-base text-[#A6B4AA]">
            Regras de continuidade, olhar fora da lente e zero nomes famosos já embutidas.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onGenerateLocal}
            className="btn-primary-glow inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl text-sm font-black whitespace-nowrap cursor-pointer"
          >
            <Wand2 className="w-4 h-4 shrink-0" />
            <span>Gerar cenas (grátis)</span>
          </button>

          <button
            type="button"
            disabled={isAiLoading}
            onClick={onGenerateAi}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl border border-[#22C55E]/60 bg-[#142018] hover:bg-[#1A2B20] text-[#86EFAC] text-sm font-semibold whitespace-nowrap disabled:opacity-50 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>{isAiLoading ? 'Gerando...' : 'Gerar com IA'}</span>
          </button>
        </div>
      </div>

      {/* Credits meter (~50/day) */}
      <section className="glass-card rounded-2xl p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-[#F3F6F1]">Conta de créditos Google Flow (~50/dia)</p>
            <p className="text-xs sm:text-sm text-[#A6B4AA] mt-0.5 tabular-nums">
              Usados hoje: <strong className="text-[#FACC15]">{flowCredits.usedToday}</strong> / {flowCredits.dailyLimit} · Restam{' '}
              <strong className="text-[#86EFAC]">{remaining}</strong> créditos gratuitos
              {plannedBatchCost > 0 ? ` · Cenas pendentes: ${plannedBatchCost} créditos` : ''}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <label className="flex items-center gap-2 text-xs text-[#C5D1C8]">
              <span>Custo/cena:</span>
              <input
                type="number"
                min={1}
                max={30}
                value={draft.creditsPerScene}
                onChange={(e) => {
                  const val = Math.max(1, Math.min(30, Number(e.target.value) || 10));
                  onUpdate({
                    creditsPerScene: val,
                    scenes: draft.scenes.map((s) => ({ ...s, creditsCost: val })),
                  });
                }}
                className="w-16 min-h-[40px] px-2 rounded-lg bg-[#0D130F] border border-[#26332A] text-sm text-[#F3F6F1] tabular-nums"
              />
            </label>
            <button
              type="button"
              onClick={onResetFlowCreditsToday}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-lg border border-[#26332A] text-xs font-semibold text-[#C5D1C8] hover:text-white cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Zerar dia</span>
            </button>
          </div>
        </div>
        <div className="w-full h-2.5 rounded-full bg-[#1C271F] overflow-hidden">
          <div className="h-full bg-[#16A34A] transition-all duration-200" style={{ width: `${pct}%` }} />
        </div>
      </section>

      {/* Embedded rules reference */}
      <details className="glass-card rounded-2xl p-4" open>
        <summary className="text-sm font-bold text-[#FACC15] cursor-pointer select-none">
          7 regras embutidas automaticamente em cada prompt
        </summary>
        <ul className="mt-3 grid sm:grid-cols-2 gap-2 text-sm text-[#D7E0D9]">
          {FLOW_RULES.map((rule) => (
            <li key={rule} className="leading-snug">
              · {rule}
            </li>
          ))}
        </ul>
      </details>

      {aiError && (
        <div className="rounded-xl border border-red-500/40 bg-red-950/30 p-4 text-sm text-red-200">
          {aiError}
        </div>
      )}

      {draft.scenes.length === 0 ? (
        <div className="glass-card rounded-2xl p-8 text-center text-base text-[#C5D1C8]">
          Clique em <strong className="text-[#FACC15]">Gerar cenas (grátis)</strong> para criar a sequência pronta para copiar e colar no Google Flow.
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm text-[#C5D1C8]">
              Âncora de continuidade definida · {draft.scenes.length} cenas
            </div>
            <CopyButton text={allPromptsText} label="Copiar todos os prompts" />
          </div>

          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-[#8FA195]">
              Âncora visual (mantida igual em todas as cenas)
            </span>
            <textarea
              rows={2}
              value={draft.characterAnchor}
              onChange={(e) => onUpdate({ characterAnchor: e.target.value })}
              className="w-full p-3.5 rounded-xl bg-[#0D130F] border border-[#26332A] text-sm text-[#E5ECE7]"
            />
          </label>

          {draft.scenes.map((scene, idx) => {
            const famousHits = findFamousNames(scene.flowPrompt);
            return (
              <article
                key={scene.id}
                className={`rounded-2xl p-5 space-y-3 ${
                  scene.generatedInFlow
                    ? 'glass-card border border-[#22C55E]/50'
                    : 'glass-card'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold text-[#F3F6F1]">{scene.label}</h3>
                    <p className="text-xs sm:text-sm text-[#8FA195] tabular-nums">
                      {scene.timecode} · {scene.emotion} · {scene.creditsCost} créditos Flow
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleSceneGenerated(scene.id)}
                      className={`inline-flex items-center gap-2 min-h-[44px] px-3.5 rounded-xl border text-xs font-semibold whitespace-nowrap cursor-pointer ${
                        scene.generatedInFlow
                          ? 'bg-[#16A34A] border-[#16A34A] text-white'
                          : 'bg-[#19221C] border-[#2D3E32] text-[#C5D1C8] hover:border-[#22C55E]'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>{scene.generatedInFlow ? 'Gerada no Flow' : 'Marcar gerada'}</span>
                    </button>
                    <CopyButton text={scene.flowPrompt} label="Copiar prompt" variant="primary" />
                  </div>
                </div>

                <p className="text-sm text-[#D7E0D9] leading-relaxed">
                  <strong className="text-[#FACC15]">Fala (1.25x):</strong> {scene.voiceLine}
                </p>
                <p className="text-xs text-[#86EFAC]">Pausa: {scene.pauseCue}</p>

                {famousHits.length > 0 && (
                  <div className="rounded-xl border border-amber-500/50 bg-amber-950/30 p-3 flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs sm:text-sm text-amber-200 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                      <span>Nome famoso detectado no prompt: {famousHits.join(', ')}</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => fixFamousNamesInScene(scene)}
                      className="min-h-[36px] px-3 rounded-lg bg-[#FACC15] text-[#0A0E0B] text-xs font-bold cursor-pointer"
                    >
                      Trocar por genérico
                    </button>
                  </div>
                )}

                <textarea
                  rows={4}
                  value={scene.flowPrompt}
                  onChange={(e) => {
                    const next = [...draft.scenes];
                    next[idx] = { ...scene, flowPrompt: e.target.value };
                    onUpdate({ scenes: next });
                  }}
                  className="w-full p-3.5 rounded-xl bg-[#0A0E0B] border border-[#223026] font-mono text-xs sm:text-sm text-[#E5ECE7] leading-relaxed focus:outline-none focus:border-[#FACC15]"
                />
              </article>
            );
          })}
        </div>
      )}

      {/* Permanent Free Video Tools section */}
      <FreeVideoToolsSection compact />
    </div>
  );
}
