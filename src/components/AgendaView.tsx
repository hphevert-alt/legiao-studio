import { useState } from 'react';
import { CalendarPlus, CheckSquare, ShieldAlert, Square, Trash2 } from 'lucide-react';
import { PROTECTED_DATE } from '../data/seed';
import { formatPtDate } from '../lib/storage';
import type { AffiliateStats, Channel, ScheduleSlot, VideoFormat } from '../types';
import { AffiliatesSection } from './AffiliatesSection';
import { InstagramStrategySection } from './InstagramStrategySection';

interface AgendaViewProps {
  schedule: ScheduleSlot[];
  dailyStoriesDone: Record<string, boolean>;
  affiliateStats?: AffiliateStats;
  onToggleDailyStory: (isoDate: string) => void;
  onAddSlot: (slot: Omit<ScheduleSlot, 'id'>) => void;
  onUpdateStatus: (id: string, status: ScheduleSlot['status']) => void;
  onDeleteSlot: (id: string) => void;
}

const STATUS_LABELS: Record<ScheduleSlot['status'], string> = {
  planejado: 'Planejado',
  agendado: 'Agendado',
  em_edicao_muse: 'No Muse (fora)',
  aprovado: 'Aprovado',
  postado: 'Postado',
};

// Always ensure the full week from Sun 27/12 (published) through Sun 03/01 shows daily Stories
const CORE_WEEK_DATES = [
  '2026-12-27',
  '2026-12-28',
  '2026-12-29',
  '2026-12-30',
  '2026-12-31',
  '2027-01-01',
  '2027-01-02',
  '2027-01-03',
  '2027-01-04',
];

function getDayOfWeek(iso: string): number {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return 0;
  return new Date(y, m - 1, d).getDay();
}

function getDailyStorySpec(iso: string): { isPostDay: boolean; text: string } {
  const day = getDayOfWeek(iso);
  // Mon (1), Wed (3), Fri (5) = Reel post days → Shopee allowed in Stories
  if (day === 1 || day === 3 || day === 5) {
    return {
      isPostDay: true,
      text: 'Enquete/pergunta · bastidor · recorte do reel · Story produto Shopee após reel 18h (autorizado sem aprovação prévia, avisar depois) · foto real + preço/estoque do dia · aviso afiliado · CTA: TOCA NO LINK',
    };
  }
  if (day === 6 || day === 0) {
    return {
      isPostDay: false,
      text: 'Fim de semana · enquete/pergunta · bastidor · bolso do dia (produto bolso/família opcional 2–3x/sem, sem forçar em post político)',
    };
  }
  return {
    isPostDay: false,
    text: 'Enquete/pergunta · bastidor · bolso do dia (produto bolso/família opcional 2–3x/sem, sem forçar em post político)',
  };
}

export function AgendaView({
  schedule,
  dailyStoriesDone,
  affiliateStats,
  onToggleDailyStory,
  onAddSlot,
  onUpdateStatus,
  onDeleteSlot,
}: AgendaViewProps) {
  const [showForm, setShowForm] = useState(false);
  const [date, setDate] = useState('2027-01-04');
  const [time, setTime] = useState('12:30');
  const [channel, setChannel] = useState<Channel>('youtube');
  const [format, setFormat] = useState<VideoFormat>('short');
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Merge core 7-day week (incl. Saturday & Sunday) with any scheduled dates, strictly sorted
  const allDatesSet = new Set<string>(CORE_WEEK_DATES);
  for (const item of schedule) {
    allDatesSet.add(item.date);
  }
  const allDates = Array.from(allDatesSet).sort();

  const grouped = new Map<string, ScheduleSlot[]>();
  for (const iso of allDates) {
    grouped.set(iso, []);
  }
  const sorted = [...schedule].sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`));
  for (const item of sorted) {
    const arr = grouped.get(item.date) || [];
    arr.push(item);
    grouped.set(item.date, arr);
  }

  function isSaturday(iso: string): boolean {
    return getDayOfWeek(iso) === 6;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg('');
    if (!title.trim()) {
      setErrorMsg('Digite o título do vídeo.');
      return;
    }
    // Never duplicate an Instagram Reel on the same date
    if (channel === 'instagram' && format === 'reel') {
      const hasReel = (grouped.get(date) || []).some(
        (s) => s.channel === 'instagram' && s.format === 'reel'
      );
      if (hasReel) {
        setErrorMsg(
          'Já existe um Reel do Instagram agendado nesta data. Regra fixa: não duplicar Reel no mesmo dia.'
        );
        return;
      }
    }
    onAddSlot({
      date,
      time,
      channel,
      format,
      title: title.trim(),
      status: 'planejado',
      notes: notes.trim() || undefined,
    });
    setTitle('');
    setNotes('');
    setShowForm(false);
  }

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1
            className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#F5F8F4]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Agenda de publicação
          </h1>
          <p className="text-base text-[#A6B8AC]">
            Shorts diários no YouTube · Reels seg/qua/sex às 18:00 · Stories todo dia.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="btn-primary-glow inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-2xl text-sm font-black whitespace-nowrap shrink-0 cursor-pointer"
        >
          <CalendarPlus className="w-4 h-4 shrink-0" />
          <span>{showForm ? 'Fechar' : 'Agendar vídeo'}</span>
        </button>
      </div>

      {/* Permanent Instagram + Daily Stories section */}
      <InstagramStrategySection compact />

      {/* Permanent Affiliates section */}
      <AffiliatesSection stats={affiliateStats} compact />

      {/* Rules banner */}
      <div className="glass-card rounded-2xl border border-[#FACC15]/35 bg-[#16190E]/70 p-5 space-y-2">
        <div className="flex items-center gap-2 text-[#FACC15] font-bold text-base">
          <ShieldAlert className="w-5 h-5 shrink-0" />
          <span>Regras de cadência</span>
        </div>
        <p className="text-sm sm:text-base text-[#E6ECE4] leading-relaxed">
          Quarta <strong className="text-white">30/12</strong>: <strong className="text-[#86EFAC]">tudo postado</strong> (Santos Dumont 12h30 YT, Cuba manhã IG, biometria Bolsa/BPC 18h IG, longo Hutchison 19h30 YT).
          Quinta <strong className="text-white">31/12</strong>: <strong className="text-white">12h30</strong> Short deserto YT, <strong className="text-white">17h45</strong> story apoio IG, <strong className="text-white">18h00</strong> reel ministros IG.
          Sex <strong className="text-white">01/01</strong> feriado e sáb/dom <strong className="text-white">02–03/01</strong>: rotina encerrada em silêncio / sem publicação de rotina.
          Seg <strong className="text-white">04/01</strong>: Shopee teste de marcação <strong className="text-white">12h30</strong> + longo Muse no celular <strong className="text-white">19h30</strong>.
        </p>
      </div>

      {/* Add slot form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="glass-card-strong rounded-3xl p-5 sm:p-6 space-y-4 animate-step-in"
        >
          <h2 className="text-lg font-bold text-[#F5F8F4]">Novo horário na agenda</h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-[#C6D4CA]">Data</span>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => {
                  setDate(e.target.value);
                  setErrorMsg('');
                }}
                className="w-full min-h-[48px] px-3 rounded-xl bg-[#0A100C]/90 border border-white/12 text-base text-[#F5F8F4] focus:outline-none focus:border-[#FACC15]"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-[#C6D4CA]">Horário</span>
              <input
                type="time"
                required
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full min-h-[48px] px-3 rounded-xl bg-[#0A100C]/90 border border-white/12 text-base text-[#F5F8F4] focus:outline-none focus:border-[#FACC15]"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-[#C6D4CA]">Canal</span>
              <select
                value={channel}
                onChange={(e) => {
                  const next = e.target.value as Channel;
                  setChannel(next);
                  setFormat(next === 'instagram' ? 'reel' : 'short');
                  if (next === 'instagram') setTime('18:00');
                  setErrorMsg('');
                }}
                className="w-full min-h-[48px] px-3 rounded-xl bg-[#0A100C]/90 border border-white/12 text-base text-[#F5F8F4] focus:outline-none focus:border-[#FACC15]"
              >
                <option value="youtube">YouTube</option>
                <option value="instagram">Instagram</option>
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-[#C6D4CA]">Formato</span>
              <select
                value={format}
                onChange={(e) => setFormat(e.target.value as VideoFormat)}
                className="w-full min-h-[48px] px-3 rounded-xl bg-[#0A100C]/90 border border-white/12 text-base text-[#F5F8F4] focus:outline-none focus:border-[#FACC15]"
              >
                <option value="short">Short 9:16</option>
                <option value="reel">Reel 9:16</option>
                <option value="long">Longo 16:9</option>
              </select>
            </label>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-[#C6D4CA]">Título</span>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex.: Leonardo da Vinci e o voo"
                className="w-full min-h-[48px] px-4 rounded-xl bg-[#0A100C]/90 border border-white/12 text-base text-[#F5F8F4] focus:outline-none focus:border-[#FACC15]"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-[#C6D4CA]">Observação (opcional)</span>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ex.: Medir 1h e 24h depois"
                className="w-full min-h-[48px] px-4 rounded-xl bg-[#0A100C]/90 border border-white/12 text-base text-[#F5F8F4] focus:outline-none focus:border-[#FACC15]"
              />
            </label>
          </div>

          {channel === 'youtube' && isSaturday(date) && (
            <p className="text-sm text-[#FACC15]">
              Aviso: sábado teve baixo alcance no YouTube (4 views em 1h). No fim de semana, mantenha o Story diário no Instagram.
            </p>
          )}

          {errorMsg && <p className="text-sm font-semibold text-red-400">{errorMsg}</p>}

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="min-h-[44px] px-5 rounded-xl border border-white/12 text-[#C6D4CA] text-sm font-semibold cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn-green-glow min-h-[44px] px-6 rounded-xl text-sm font-bold cursor-pointer"
            >
              Confirmar horário
            </button>
          </div>
        </form>
      )}

      {/* Daily agenda groups — every day incl. Sat & Sun displays exactly ONE Daily Story row */}
      <div className="space-y-5">
        {Array.from(grouped.entries()).map(([iso, items]) => {
          const isProtected = iso === PROTECTED_DATE;
          const ytCount = items.filter((i) => i.channel === 'youtube').length;
          const storySpec = getDailyStorySpec(iso);
          const storyDone = Boolean(dailyStoriesDone[iso]);
          const dayNum = getDayOfWeek(iso);
          const isWeekend = dayNum === 6 || dayNum === 0;

          const isHoliday = iso === '2027-01-01';
          const isQuietWeekend = iso === '2027-01-02' || iso === '2027-01-03';
          const hideGenericStory = iso === '2026-12-31' || isHoliday || isQuietWeekend;

          return (
            <section
              key={iso}
              className={`rounded-3xl overflow-hidden ${
                isProtected ? 'glass-card-strong' : 'glass-card'
              }`}
            >
              <header className="px-5 sm:px-6 py-4 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-lg font-bold text-[#F5F8F4] tabular-nums">{formatPtDate(iso)}</h2>
                  {isProtected && (
                    <span className="text-xs font-bold text-[#FACC15]">Estreia Instagram + 3 Shorts Cuba</span>
                  )}
                  {isHoliday && (
                    <span className="text-xs font-semibold text-[#A6B8AC]">
                      Feriado · rotina encerrada em silêncio / sem pacote novo
                    </span>
                  )}
                  {isQuietWeekend && (
                    <span className="text-xs font-semibold text-[#A6B8AC]">
                      Sem publicação de rotina
                    </span>
                  )}
                  {isWeekend && !isQuietWeekend && (
                    <span className="text-xs font-semibold text-[#86EFAC]">
                      {items.length > 0 ? 'Fim de semana · Publicados + Story' : 'Fim de semana · Só Stories'}
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-[#A6B8AC] tabular-nums">
                  {items.length} {items.length === 1 ? 'item' : 'itens'}
                  {hideGenericStory ? '' : ' + 1 Story diário'}
                  {ytCount > 0 ? ` · ${ytCount} vídeo(s) YT` : ''}
                </p>
              </header>

              <div className="divide-y divide-white/[0.08]">
                {/* Scheduled Videos (Shorts / Reels / Long) — never duplicated */}
                {items.map((slot) => (
                  <div
                    key={slot.id}
                    className="p-5 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors"
                  >
                    <div className="flex items-start gap-4 min-w-0">
                      <span className="font-mono text-base font-black text-[#FACC15] tabular-nums w-14 shrink-0 pt-0.5">
                        {slot.time}
                      </span>
                      <div className="min-w-0 space-y-1">
                        <p className="text-base sm:text-lg font-bold text-[#F5F8F4]">{slot.title}</p>
                        <p className="text-xs sm:text-sm text-[#95A89B]">
                          {slot.channel === 'youtube' ? 'YouTube' : 'Instagram'} ·{' '}
                          {slot.format === 'long' ? 'Longo 16:9' : slot.format === 'reel' ? 'Reel 9:16' : 'Short 9:16'}
                        </p>
                        {slot.notes && <p className="text-sm text-[#C6D4CA] leading-relaxed">{slot.notes}</p>}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                      <select
                        aria-label={`Status de ${slot.title}`}
                        value={slot.status}
                        onChange={(e) => onUpdateStatus(slot.id, e.target.value as ScheduleSlot['status'])}
                        className="min-h-[44px] px-3 rounded-xl bg-[#0A100C]/90 border border-white/12 text-sm font-semibold text-[#F5F8F4] focus:outline-none focus:border-[#FACC15] cursor-pointer"
                      >
                        {(Object.keys(STATUS_LABELS) as ScheduleSlot['status'][]).map((st) => (
                          <option key={st} value={st}>
                            {STATUS_LABELS[st]}
                          </option>
                        ))}
                      </select>

                      {!slot.protectedNote && (
                        <button
                          type="button"
                          aria-label={`Remover ${slot.title}`}
                          onClick={() => onDeleteSlot(slot.id)}
                          className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-white/12 bg-white/[0.03] text-[#A6B8AC] hover:text-red-400 hover:border-red-500/40 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}

                {/* Quiet holiday / weekend message when no generic story applies */}
                {hideGenericStory && items.length === 0 && (
                  <div className="p-4 sm:px-6 bg-[#0B1510]/40 text-xs sm:text-sm text-[#95A89B]">
                    {isHoliday
                      ? 'Feriado (01/01/2027): rotina encerrada em silêncio — nenhum pacote novo agendado.'
                      : 'Sem publicação de rotina neste dia.'}
                  </div>
                )}

                {/* Permanent Daily Instagram Story row — suppressed on 31/12 (explicit 17h45 slot) and 01–03/01 */}
                {!hideGenericStory && (
                  <div className="p-4 sm:px-6 bg-[#0B1510]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-start gap-4 min-w-0">
                      <span className="font-mono text-xs font-bold text-[#86EFAC] w-14 shrink-0 pt-1">
                        STORY
                      </span>
                      <div className="min-w-0 space-y-0.5">
                        <p className="text-sm sm:text-base font-bold text-[#E6F4EB]">
                          Story diário · Instagram (engajamento)
                        </p>
                        <p className="text-xs sm:text-sm text-[#A6B8AC] leading-snug">
                          {storySpec.text}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleDailyStory(iso)}
                      className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl border text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 self-end sm:self-center transition-colors cursor-pointer ${
                        storyDone
                          ? 'border-[#22C55E] bg-[#16A34A]/25 text-[#86EFAC]'
                          : 'border-white/14 bg-white/[0.04] text-[#C6D4CA] hover:border-[#22C55E]/60'
                      }`}
                    >
                      {storyDone ? (
                        <CheckSquare className="w-4 h-4 shrink-0" />
                      ) : (
                        <Square className="w-4 h-4 shrink-0" />
                      )}
                      <span>{storyDone ? 'Story postado' : 'Marcar Story feito'}</span>
                    </button>
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
