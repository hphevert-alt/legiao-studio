import { useState } from 'react';
import { CalendarPlus, ShieldAlert, Trash2 } from 'lucide-react';
import { PROTECTED_DATE } from '../data/seed';
import { formatPtDate } from '../lib/storage';
import type { Channel, ScheduleSlot, VideoFormat } from '../types';

interface AgendaViewProps {
  schedule: ScheduleSlot[];
  onAddSlot: (slot: Omit<ScheduleSlot, 'id'>) => void;
  onUpdateStatus: (id: string, status: ScheduleSlot['status']) => void;
  onDeleteSlot: (id: string) => void;
}

const STATUS_LABELS: Record<ScheduleSlot['status'], string> = {
  planejado: 'Planejado',
  em_edicao_muse: 'No Muse (fora)',
  aprovado: 'Aprovado',
  postado: 'Postado',
};

export function AgendaView({
  schedule,
  onAddSlot,
  onUpdateStatus,
  onDeleteSlot,
}: AgendaViewProps) {
  const [showForm, setShowForm] = useState(false);
  const [date, setDate] = useState('2026-12-29');
  const [time, setTime] = useState('11:30');
  const [channel, setChannel] = useState<Channel>('youtube');
  const [format, setFormat] = useState<VideoFormat>('short');
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const grouped = new Map<string, ScheduleSlot[]>();
  const sorted = [...schedule].sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`));
  for (const item of sorted) {
    const arr = grouped.get(item.date) || [];
    arr.push(item);
    grouped.set(item.date, arr);
  }

  function isSaturday(iso: string): boolean {
    const [y, m, d] = iso.split('-').map(Number);
    if (!y || !m || !d) return false;
    return new Date(y, m - 1, d).getDay() === 6;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg('');
    if (!title.trim()) {
      setErrorMsg('Digite o título do vídeo.');
      return;
    }
    if (date === PROTECTED_DATE && channel === 'youtube') {
      setErrorMsg(
        'Segunda 28/12/2026 está protegida somente para a estreia "Brasil Tem Saída" às 18h no Instagram. Agende Shorts a partir de terça 29/12/2026.'
      );
      return;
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
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1
            className="text-2xl sm:text-3xl font-black text-[#F3F6F1]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Agenda de publicação
          </h1>
          <p className="text-base text-[#A6B4AA]">
            Shorts 2–3/dia (seg–sex, a partir de 29/12) · Instagram seg, qua e sex às 18h.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#FACC15] hover:bg-[#EAB308] text-[#0A0E0B] text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer"
        >
          <CalendarPlus className="w-4 h-4 shrink-0" />
          <span>{showForm ? 'Fechar' : 'Agendar vídeo'}</span>
        </button>
      </div>

      {/* Rules banner */}
      <div className="rounded-2xl border border-[#EAB308]/35 bg-[#171A10] p-5 space-y-2">
        <div className="flex items-center gap-2 text-[#FACC15] font-bold text-base">
          <ShieldAlert className="w-5 h-5 shrink-0" />
          <span>Regras de cadência</span>
        </div>
        <p className="text-sm sm:text-base text-[#E5E7DC] leading-relaxed">
          Segunda <strong className="text-white">28/12/2026</strong> é exclusiva da estreia{' '}
          <strong className="text-white">Brasil Tem Saída (18h, Instagram)</strong>. YouTube Shorts entram de terça{' '}
          <strong className="text-white">29/12</strong> em diante (segunda a sexta). Evitar sábado — no teste anterior,
          IA chinesa no sábado fez apenas 4 views em 1h.
        </p>
      </div>

      {/* Add slot form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[#26332A] bg-[#121814] p-5 sm:p-6 space-y-4"
        >
          <h2 className="text-lg font-bold text-[#F3F6F1]">Novo horário na agenda</h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-[#C5D1C8]">Data</span>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => {
                  setDate(e.target.value);
                  setErrorMsg('');
                }}
                className="w-full min-h-[48px] px-3 rounded-xl bg-[#0D130F] border border-[#26332A] text-base text-[#F3F6F1] focus:outline-none focus:border-[#FACC15]"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-[#C5D1C8]">Horário</span>
              <input
                type="time"
                required
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full min-h-[48px] px-3 rounded-xl bg-[#0D130F] border border-[#26332A] text-base text-[#F3F6F1] focus:outline-none focus:border-[#FACC15]"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-[#C5D1C8]">Canal</span>
              <select
                value={channel}
                onChange={(e) => {
                  const next = e.target.value as Channel;
                  setChannel(next);
                  setFormat(next === 'instagram' ? 'reel' : 'short');
                  if (next === 'instagram') setTime('18:00');
                  setErrorMsg('');
                }}
                className="w-full min-h-[48px] px-3 rounded-xl bg-[#0D130F] border border-[#26332A] text-base text-[#F3F6F1] focus:outline-none focus:border-[#FACC15]"
              >
                <option value="youtube">YouTube</option>
                <option value="instagram">Instagram</option>
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-[#C5D1C8]">Formato</span>
              <select
                value={format}
                onChange={(e) => setFormat(e.target.value as VideoFormat)}
                className="w-full min-h-[48px] px-3 rounded-xl bg-[#0D130F] border border-[#26332A] text-base text-[#F3F6F1] focus:outline-none focus:border-[#FACC15]"
              >
                <option value="short">Short 9:16</option>
                <option value="reel">Reel 9:16</option>
                <option value="long">Longo 16:9</option>
              </select>
            </label>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-[#C5D1C8]">Título</span>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex.: Tesla parte 2"
                className="w-full min-h-[48px] px-4 rounded-xl bg-[#0D130F] border border-[#26332A] text-base text-[#F3F6F1] focus:outline-none focus:border-[#FACC15]"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-[#C5D1C8]">Observação (opcional)</span>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ex.: Medir 1h e 24h depois"
                className="w-full min-h-[48px] px-4 rounded-xl bg-[#0D130F] border border-[#26332A] text-base text-[#F3F6F1] focus:outline-none focus:border-[#FACC15]"
              />
            </label>
          </div>

          {channel === 'youtube' && isSaturday(date) && (
            <p className="text-sm text-[#FACC15]">
              Aviso: sábado teve baixo alcance (4 views em 1h). Considere mover para segunda a sexta.
            </p>
          )}

          {errorMsg && <p className="text-sm font-semibold text-red-400">{errorMsg}</p>}

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="min-h-[44px] px-5 rounded-xl border border-[#26332A] text-[#C5D1C8] text-sm font-semibold cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="min-h-[44px] px-6 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-bold cursor-pointer"
            >
              Confirmar horário
            </button>
          </div>
        </form>
      )}

      {/* Daily agenda groups */}
      <div className="space-y-5">
        {Array.from(grouped.entries()).map(([iso, items]) => {
          const isProtected = iso === PROTECTED_DATE;
          const ytCount = items.filter((i) => i.channel === 'youtube').length;

          return (
            <section
              key={iso}
              className={`rounded-2xl border overflow-hidden ${
                isProtected ? 'border-[#EAB308]/50 bg-[#151810]' : 'border-[#26332A] bg-[#121814]'
              }`}
            >
              <header className="px-5 py-4 border-b border-[#223026] flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <h2 className="text-lg font-bold text-[#F3F6F1] tabular-nums">{formatPtDate(iso)}</h2>
                  {isProtected && (
                    <span className="text-xs font-semibold text-[#FACC15]">Data protegida · Estreia Instagram</span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-[#A6B4AA] tabular-nums">
                  {items.length} {items.length === 1 ? 'publicação' : 'publicações'}
                  {!isProtected && ytCount > 0 ? ` · ${ytCount} Short(s) YT` : ''}
                </p>
              </header>

              <div className="divide-y divide-[#223026]">
                {items.map((slot) => (
                  <div
                    key={slot.id}
                    className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-start gap-4 min-w-0">
                      <span className="font-mono text-base font-bold text-[#FACC15] tabular-nums w-14 shrink-0 pt-0.5">
                        {slot.time}
                      </span>
                      <div className="min-w-0 space-y-1">
                        <p className="text-base sm:text-lg font-bold text-[#F3F6F1]">{slot.title}</p>
                        <p className="text-xs sm:text-sm text-[#A6B4AA]">
                          {slot.channel === 'youtube' ? 'YouTube' : 'Instagram'} ·{' '}
                          {slot.format === 'long' ? 'Longo 16:9' : slot.format === 'reel' ? 'Reel 9:16' : 'Short 9:16'}
                        </p>
                        {slot.notes && <p className="text-sm text-[#C5D1C8] leading-relaxed">{slot.notes}</p>}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                      <select
                        aria-label={`Status de ${slot.title}`}
                        value={slot.status}
                        onChange={(e) => onUpdateStatus(slot.id, e.target.value as ScheduleSlot['status'])}
                        className="min-h-[44px] px-3 rounded-xl bg-[#0D130F] border border-[#26332A] text-sm font-semibold text-[#F3F6F1] focus:outline-none focus:border-[#FACC15] cursor-pointer"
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
                          className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-[#26332A] text-[#A6B4AA] hover:text-red-400 hover:border-red-500/40 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
