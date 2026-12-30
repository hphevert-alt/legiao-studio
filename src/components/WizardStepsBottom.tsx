import { useState } from 'react';
import { CalendarCheck2, CheckSquare, Download, Sparkles, Square, Wand2 } from 'lucide-react';
import { COVER_ASSETS } from '../data/seed';
import { exportCoverAsPng } from '../lib/coverExport';
import { checkYoutubeForbiddenSegue } from '../lib/generator';
import type {
  ApprovalChecklist,
  CoverBgKey,
  CoverChecklist,
  ScheduleSlot,
  WizardDraft,
} from '../types';
import { CopyButton } from './CopyButton';
import { CoverPreview } from './CoverPreview';
import { CoverStandardSection, DEFAULT_COVER_CHECKLIST } from './CoverStandardSection';

interface Step4Props {
  draft: WizardDraft;
  onUpdate: (patch: Partial<WizardDraft>) => void;
  onApplyDefaultCover: () => void;
}

export function Step4Cover({ draft, onUpdate, onApplyDefaultCover }: Step4Props) {
  const [downloading, setDownloading] = useState(false);
  const cover = draft.cover;

  const coverCopyText = [
    cover.line1White.toUpperCase(),
    cover.line2Yellow.toUpperCase(),
    cover.subtitle,
    cover.showAccentBadge && cover.accentLabel ? `Selo: ${cover.accentLabel}` : '',
    cover.signature || '◎ hevert_pereira',
  ]
    .filter(Boolean)
    .join('\n');

  const coverChecklist = cover.checklist || DEFAULT_COVER_CHECKLIST;

  function toggleCoverChecklist(key: keyof CoverChecklist) {
    onUpdate({
      cover: {
        ...cover,
        checklist: { ...coverChecklist, [key]: !coverChecklist[key] },
      },
    });
  }

  async function handleDownload() {
    setDownloading(true);
    try {
      await exportCoverAsPng(cover);
    } finally {
      setDownloading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-bold text-[#F3F6F1]">4. Capa no padrão oficial</h2>
          <p className="text-base text-[#A6B4AA]">
            Itálico condensado 3D amarelo e branco-prata, contorno preto forte, raios AZUIS e ◎ hevert_pereira.
          </p>
        </div>

        <button
          type="button"
          onClick={onApplyDefaultCover}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl border border-[#26332A] bg-[#19221C] hover:border-[#FACC15] text-sm font-semibold text-[#F3F6F1] whitespace-nowrap cursor-pointer"
        >
          <Wand2 className="w-4 h-4 shrink-0" />
          <span>Aplicar padrão do tema</span>
        </button>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-4">
          <CoverPreview cover={cover} />
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              disabled={downloading}
              onClick={handleDownload}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-xl bg-[#FACC15] hover:bg-[#EAB308] text-[#0A0E0B] text-sm font-bold whitespace-nowrap cursor-pointer"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>{downloading ? 'Gerando PNG...' : 'Baixar capa PNG'}</span>
            </button>
            <CopyButton text={coverCopyText} label="Copiar texto" />
          </div>
        </div>

        <div className="lg:col-span-7 space-y-5 glass-card rounded-2xl p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm font-semibold text-[#C5D1C8]">Orientação:</span>
            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#0D130F] border border-[#26332A]">
              {(
                [
                  { id: 'vertical', label: 'Vertical 9:16' },
                  { id: 'horizontal', label: 'Horizontal 16:9' },
                ] as const
              ).map((o) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => onUpdate({ cover: { ...cover, orientation: o.id } })}
                  className={`min-h-[40px] px-4 rounded-lg text-sm font-semibold cursor-pointer ${
                    cover.orientation === o.id
                      ? 'bg-[#19221C] text-[#FACC15]'
                      : 'text-[#A6B4AA] hover:text-[#F3F6F1]'
                  }`}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>

          <label className="block space-y-1.5">
            <span className="text-sm font-semibold text-white">Linha 1 (branco gigante)</span>
            <input
              type="text"
              value={cover.line1White}
              onChange={(e) => onUpdate({ cover: { ...cover, line1White: e.target.value } })}
              className="w-full min-h-[50px] px-4 rounded-xl bg-[#0D130F] border border-[#26332A] text-base font-bold uppercase text-white focus:outline-none focus:border-[#FACC15]"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-sm font-semibold text-[#FACC15]">Linha 2 (amarelo destaque)</span>
            <input
              type="text"
              value={cover.line2Yellow}
              onChange={(e) => onUpdate({ cover: { ...cover, line2Yellow: e.target.value } })}
              className="w-full min-h-[50px] px-4 rounded-xl bg-[#0D130F] border border-[#26332A] text-base font-bold uppercase text-[#FACC15] focus:outline-none focus:border-[#FACC15]"
            />
          </label>

          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="text-sm font-semibold text-[#C5D1C8]">Subtítulo curto</span>
              <input
                type="text"
                value={cover.subtitle}
                onChange={(e) => onUpdate({ cover: { ...cover, subtitle: e.target.value } })}
                className="w-full min-h-[48px] px-4 rounded-xl bg-[#0D130F] border border-[#26332A] text-base text-[#F3F6F1] focus:outline-none focus:border-[#FACC15]"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-sm font-semibold text-[#C5D1C8]">Assinatura</span>
              <input
                type="text"
                value={cover.signature}
                onChange={(e) => onUpdate({ cover: { ...cover, signature: e.target.value } })}
                className="w-full min-h-[48px] px-4 rounded-xl bg-[#0D130F] border border-[#26332A] font-mono text-base text-[#FACC15] focus:outline-none focus:border-[#FACC15]"
              />
            </label>
          </div>

          <div className="space-y-2 pt-1 border-t border-white/[0.08]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-semibold text-[#C5D1C8]">Selo do tema (opcional)</span>
              <button
                type="button"
                onClick={() => onUpdate({ cover: { ...cover, showAccentBadge: !cover.showAccentBadge } })}
                className={`min-h-[36px] px-3 rounded-lg border text-xs font-bold cursor-pointer ${
                  cover.showAccentBadge
                    ? 'border-[#38BDF8] bg-[#0C202C] text-[#7DD3FC]'
                    : 'border-white/14 bg-white/[0.03] text-[#A6B4AA]'
                }`}
              >
                {cover.showAccentBadge ? 'Visível na capa' : 'Oculto'}
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                value={cover.accentLabel}
                onChange={(e) =>
                  onUpdate({
                    cover: {
                      ...cover,
                      accentLabel: e.target.value,
                      showAccentBadge: Boolean(e.target.value.trim()),
                    },
                  })
                }
                placeholder="Ex.: PARTE 2 ou ☢"
                className="flex-1 min-w-[140px] min-h-[44px] px-3 rounded-xl bg-[#0D130F] border border-[#26332A] text-sm font-bold text-[#FACC15]"
              />
              {['PARTE 2', '☢', 'INÉDITO'].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() =>
                    onUpdate({
                      cover: { ...cover, accentLabel: preset, showAccentBadge: true },
                    })
                  }
                  className="min-h-[44px] px-3 rounded-xl border border-[#38BDF8]/35 bg-[#08131A] text-xs font-black text-[#FACC15] hover:border-[#38BDF8] cursor-pointer"
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-sm font-semibold text-[#C5D1C8]">Fundo cinematográfico</span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {(Object.keys(COVER_ASSETS) as CoverBgKey[]).map((key) => {
                const active = cover.bgKey === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => onUpdate({ cover: { ...cover, bgKey: key } })}
                    className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs sm:text-sm font-semibold text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-[#38BDF8] bg-[#0B1E28] text-[#7DD3FC]'
                        : 'border-[#26332A] bg-[#0D130F] text-[#C5D1C8] hover:border-[#3A4F40]'
                    }`}
                  >
                    {COVER_ASSETS[key].label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Permanent Official Cover Standard section inside Step 4 */}
      <CoverStandardSection
        checklist={coverChecklist}
        onToggleChecklist={toggleCoverChecklist}
      />
    </div>
  );
}

interface Step5Props {
  draft: WizardDraft;
  isAiLoading: boolean;
  aiError: string;
  onGenerateLocal: () => void;
  onGenerateAi: () => void;
  onUpdate: (patch: Partial<WizardDraft>) => void;
}

const CHECKLIST_LABELS: { key: keyof ApprovalChecklist; label: string }[] = [
  { key: 'hookStrong', label: 'Gancho forte nos primeiros 2 segundos aprovado' },
  { key: 'ctaCorrect', label: 'CTA certo (YouTube: inscreva-se / Instagram: segue e compartilhe)' },
  { key: 'museEdited', label: 'Áudio e edição final prontos no Muse (fora do app)' },
  { key: 'flowRulesChecked', label: 'Cenas Flow sem olhar para câmera e sem nome famoso' },
  { key: 'coverTeslaReady', label: 'Capa oficial (3D itálico, raios AZUIS, perfil) + ◎ hevert_pereira' },
  { key: 'seoAndPinnedReady', label: 'Título SEO, hashtags, descrição e comentário fixado revisados' },
  { key: 'hevertFinalOk', label: 'Aprovação final de Hevert Pereira antes de postar' },
];

export function Step5Publish({
  draft,
  isAiLoading,
  aiError,
  onGenerateLocal,
  onGenerateAi,
  onUpdate,
}: Step5Props) {
  const pub = draft.publish;
  const [langCode, setLangCode] = useState('EN');

  const activeTranslation = pub?.translations.find((t) => t.code === langCode) || pub?.translations[0];
  const checkedCount = pub ? Object.values(pub.checklist).filter(Boolean).length : 0;
  const youtubeDescWarning =
    draft.channel === 'youtube' && Boolean(pub) && checkYoutubeForbiddenSegue(pub?.description || '');

  function toggleChecklist(key: keyof ApprovalChecklist) {
    if (!pub) return;
    onUpdate({
      publish: {
        ...pub,
        checklist: { ...pub.checklist, [key]: !pub.checklist[key] },
      },
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-bold text-[#F3F6F1]">5. Publicar, SEO e 7 idiomas</h2>
          <p className="text-base text-[#A6B4AA]">
            Título SEO, descrição, hashtags, comentário fixado, traduções e checklist de Hevert.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onGenerateLocal}
            className="btn-primary-glow inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl text-sm font-black whitespace-nowrap cursor-pointer"
          >
            <Wand2 className="w-4 h-4 shrink-0" />
            <span>Gerar pacote (grátis)</span>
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

      {aiError && (
        <div className="rounded-xl border border-red-500/40 bg-red-950/30 p-4 text-sm text-red-200">
          {aiError}
        </div>
      )}

      {!pub ? (
        <div className="glass-card rounded-2xl p-8 text-center text-base text-[#C5D1C8]">
          Clique em <strong className="text-[#FACC15]">Gerar pacote (grátis)</strong> para montar SEO completo e traduções em 7 idiomas.
        </div>
      ) : (
        <div className="space-y-6">
          {/* SEO Title & Description */}
          <div className="glass-card rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-sm font-bold text-[#FACC15]">Título SEO</label>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-[#8FA195] tabular-nums">
                    {pub.seoTitle.length} caracteres
                  </span>
                  <CopyButton text={pub.seoTitle} label="Copiar" variant="quiet" />
                </div>
              </div>
              <input
                type="text"
                value={pub.seoTitle}
                onChange={(e) => onUpdate({ publish: { ...pub, seoTitle: e.target.value } })}
                className="w-full min-h-[50px] px-4 rounded-xl bg-[#0D130F] border border-[#26332A] text-base font-semibold text-[#F3F6F1] focus:outline-none focus:border-[#FACC15]"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-sm font-bold text-[#C5D1C8]">Descrição</label>
                <CopyButton text={pub.description} label="Copiar" variant="quiet" />
              </div>
              <textarea
                rows={5}
                value={pub.description}
                onChange={(e) => onUpdate({ publish: { ...pub, description: e.target.value } })}
                className={`w-full p-4 rounded-xl bg-[#0D130F] border text-base text-[#E5ECE7] leading-relaxed focus:outline-none ${
                  youtubeDescWarning ? 'border-red-500' : 'border-[#26332A] focus:border-[#FACC15]'
                }`}
              />
              {youtubeDescWarning && (
                <p className="text-sm font-semibold text-red-400">
                  Atenção: descrição do YouTube contém "seguir/segue". Prefira "inscreva-se".
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-sm font-bold text-[#C5D1C8]">Hashtags</label>
                <CopyButton text={pub.hashtags.join(' ')} label="Copiar hashtags" variant="quiet" />
              </div>
              <input
                type="text"
                value={pub.hashtags.join(' ')}
                onChange={(e) =>
                  onUpdate({
                    publish: {
                      ...pub,
                      hashtags: e.target.value.split(/\s+/).filter(Boolean),
                    },
                  })
                }
                className="w-full min-h-[48px] px-4 rounded-xl bg-[#0D130F] border border-[#26332A] text-base text-[#86EFAC] focus:outline-none focus:border-[#22C55E]"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-sm font-bold text-[#C5D1C8]">Comentário fixado</label>
                <CopyButton text={pub.pinnedComment} label="Copiar" variant="quiet" />
              </div>
              <textarea
                rows={2}
                value={pub.pinnedComment}
                onChange={(e) => onUpdate({ publish: { ...pub, pinnedComment: e.target.value } })}
                className="w-full p-4 rounded-xl bg-[#0D130F] border border-[#26332A] text-base text-[#F3F6F1] focus:outline-none focus:border-[#FACC15]"
              />
            </div>
          </div>

          {/* 7 Languages panel */}
          <section className="glass-card rounded-2xl p-5 sm:p-6 space-y-4">
            <h3 className="text-lg font-bold text-[#F3F6F1]">Traduções em 7 idiomas</h3>
            <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-[#0D130F] border border-[#26332A]">
              {pub.translations.map((tr) => (
                <button
                  key={tr.code}
                  type="button"
                  onClick={() => setLangCode(tr.code)}
                  className={`min-h-[40px] px-3 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer ${
                    langCode === tr.code
                      ? 'bg-[#19221C] text-[#FACC15]'
                      : 'text-[#A6B4AA] hover:text-[#F3F6F1]'
                  }`}
                >
                  {tr.code} · {tr.language}
                </button>
              ))}
            </div>

            {activeTranslation && (
              <div className="space-y-3 pt-1">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs text-[#8FA195]">{activeTranslation.language} · Título</p>
                    <p className="text-base sm:text-lg font-bold text-[#F3F6F1] mt-0.5">
                      {activeTranslation.title}
                    </p>
                  </div>
                  <CopyButton
                    text={`${activeTranslation.title}\n\n${activeTranslation.description}`}
                    label="Copiar"
                    variant="primary"
                  />
                </div>
                <p className="text-sm sm:text-base text-[#C5D1C8] leading-relaxed">
                  {activeTranslation.description}
                </p>
              </div>
            )}
          </section>

          {/* Hevert approval checklist */}
          <section className="rounded-2xl border border-[#16A34A]/40 bg-[#101A13] p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-lg font-bold text-[#F3F6F1]">Checklist de aprovação de Hevert</h3>
              <span className="font-mono text-sm font-bold text-[#86EFAC] tabular-nums">
                {checkedCount} / {CHECKLIST_LABELS.length}
              </span>
            </div>

            <div className="divide-y divide-[#1E2E23]">
              {CHECKLIST_LABELS.map((item) => {
                const checked = pub.checklist[item.key];
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => toggleChecklist(item.key)}
                    className="w-full min-h-[50px] py-3 flex items-center gap-3 text-left cursor-pointer hover:text-white transition-colors"
                  >
                    {checked ? (
                      <CheckSquare className="w-5 h-5 text-[#22C55E] shrink-0" />
                    ) : (
                      <Square className="w-5 h-5 text-[#78887D] shrink-0" />
                    )}
                    <span className={`text-sm sm:text-base ${checked ? 'text-[#86EFAC] font-semibold' : 'text-[#D7E0D9]'}`}>
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

interface Step6Props {
  draft: WizardDraft;
  onUpdateDraft: (patch: Partial<WizardDraft>) => void;
  onScheduleFromWizard: (slot: Omit<ScheduleSlot, 'id'>) => void;
  onGoToMetrics: () => void;
}

export function Step6ScheduleAndMetrics({
  draft,
  onUpdateDraft,
  onScheduleFromWizard,
  onGoToMetrics,
}: Step6Props) {
  const defaultDate = '2026-12-30';
  const defaultTime = draft.channel === 'instagram' ? '18:00' : '12:30';
  const date = draft.scheduledDate || defaultDate;
  const time = draft.scheduledTime || defaultTime;
  const [savedMsg, setSavedMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const checklistReady = draft.publish
    ? Object.values(draft.publish.checklist).filter(Boolean).length
    : 0;

  function handleSaveSchedule(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg('');
    setSavedMsg('');

    onUpdateDraft({ scheduledDate: date, scheduledTime: time });
    onScheduleFromWizard({
      date,
      time,
      channel: draft.channel,
      format: draft.format,
      title: draft.theme || draft.publish?.seoTitle || 'Novo vídeo',
      status: checklistReady >= 7 ? 'aprovado' : 'planejado',
      notes: 'Agendado pelo passo a passo. Medir views/likes/comentários/inscritos 1h e 24h depois.',
    });
    setSavedMsg(`Salvo na agenda para ${date} às ${time}.`);
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h2 className="text-xl sm:text-2xl font-bold text-[#F3F6F1]">6. Agenda e medição pós-postagem</h2>
        <p className="text-base text-[#A6B4AA]">
          Coloque na fila certa e acompanhe 1h e 24h depois — sem editar vídeo em crescimento.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        <form
          onSubmit={handleSaveSchedule}
          className="lg:col-span-7 glass-card rounded-2xl p-5 sm:p-6 space-y-5"
        >
          <h3 className="text-lg font-bold text-[#F3F6F1]">Agendar "{draft.theme}"</h3>

          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="text-sm font-semibold text-[#C5D1C8]">Data de publicação</span>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => {
                  onUpdateDraft({ scheduledDate: e.target.value });
                  setErrorMsg('');
                  setSavedMsg('');
                }}
                className="w-full min-h-[48px] px-4 rounded-xl bg-[#0D130F] border border-[#26332A] text-base text-[#F3F6F1]"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-sm font-semibold text-[#C5D1C8]">Horário</span>
              <input
                type="time"
                required
                value={time}
                onChange={(e) => {
                  onUpdateDraft({ scheduledTime: e.target.value });
                  setSavedMsg('');
                }}
                className="w-full min-h-[48px] px-4 rounded-xl bg-[#0D130F] border border-[#26332A] text-base text-[#F3F6F1]"
              />
            </label>
          </div>

          <p className="text-sm text-[#A6B4AA] leading-relaxed">
            Agenda de hoje (qua <strong className="text-white">30/12</strong>):{' '}
            <strong className="text-white">09:30</strong> IG Reel+story Cuba (aguardando aprovação) ·{' '}
            <strong className="text-white">12:30</strong> YT Short (deserto pronto ou Santos Dumont) ·{' '}
            <strong className="text-white">15:30</strong> IG Cuba (a confirmar) ·{' '}
            <strong className="text-white">18:00</strong> IG Reel Brasil Tem Saída + story Shopee ·{' '}
            <strong className="text-[#38BDF8]">19:30</strong> YT Longo 16:9 John Hutchison 9:42 (<strong className="text-[#38BDF8]">Agendado</strong>) ·{' '}
            <strong className="text-white">20:30</strong> IG Cuba (a confirmar).
          </p>

          {errorMsg && <p className="text-sm font-semibold text-red-400">{errorMsg}</p>}
          {savedMsg && <p className="text-sm font-semibold text-[#86EFAC]">{savedMsg}</p>}

          <button
            type="submit"
            className="btn-green-glow w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-xl text-base font-bold cursor-pointer"
          >
            <CalendarCheck2 className="w-5 h-5 shrink-0" />
            <span>Salvar na agenda</span>
          </button>
        </form>

        <div className="lg:col-span-5 glass-card rounded-2xl p-5 sm:p-6 space-y-4">
          <h3 className="text-lg font-bold text-[#F3F6F1]">Depois de publicar</h3>
          <ul className="space-y-3 text-sm sm:text-base text-[#D7E0D9] leading-relaxed">
            <li>1. Finalize o corte e a narração masculina pt-BR no <strong>Muse</strong> (fora do app).</li>
            <li>2. Registre <strong>views, likes, comentários e inscritos</strong> após <strong>1 hora</strong>.</li>
            <li>3. Faça a segunda leitura após <strong>24 horas</strong>.</li>
            <li>4. <strong>Não edite título, capa ou descrição</strong> de vídeo em crescimento.</li>
          </ul>
          <button
            type="button"
            onClick={onGoToMetrics}
            className="btn-primary-glow w-full min-h-[48px] px-5 rounded-xl text-sm font-black cursor-pointer"
          >
            Ir para Métricas (1h / 24h)
          </button>
        </div>
      </div>
    </div>
  );
}
