import { useState } from 'react';
import { Lock, Plus, TrendingUp } from 'lucide-react';
import { formatPtNumber } from '../lib/storage';
import type { Channel, MetricEntry, VideoFormat } from '../types';

interface MetricsViewProps {
  metrics: MetricEntry[];
  instagramFollowers: number;
  onAddMetric: (entry: Omit<MetricEntry, 'id' | 'recordedAt'>) => void;
  onUpdateInstagramFollowers: (count: number) => void;
  onToggleGrowing: (id: string) => void;
}

export function MetricsView({
  metrics,
  instagramFollowers,
  onAddMetric,
  onUpdateInstagramFollowers,
  onToggleGrowing,
}: MetricsViewProps) {
  const [filter, setFilter] = useState<'todos' | Channel>('todos');
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [channel, setChannel] = useState<Channel>('youtube');
  const [format, setFormat] = useState<VideoFormat>('short');
  const [checkpoint, setCheckpoint] = useState<'1h' | '24h' | 'consolidado'>('1h');
  const [views, setViews] = useState('');
  const [likes, setLikes] = useState('');
  const [comments, setComments] = useState('');
  const [subs, setSubs] = useState('');
  const [notes, setNotes] = useState('');
  const [igEdit, setIgEdit] = useState(String(instagramFollowers));

  const visible = metrics.filter((m) => (filter === 'todos' ? true : m.channel === filter));
  const totalSubs = metrics.reduce((sum, m) => sum + (m.subscribersGained || 0), 0);
  const maxViews = Math.max(
    1,
    ...visible.map((m) => m.viewsTotal ?? m.views24h ?? m.views1h ?? 0)
  );

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    const viewsNum = views ? Number(views) : null;
    onAddMetric({
      title: title.trim(),
      channel,
      format,
      publishedLabel: checkpoint === '1h' ? 'Medição de 1h' : checkpoint === '24h' ? 'Medição de 24h' : 'Consolidado',
      checkpoint,
      views1h: checkpoint === '1h' ? viewsNum : null,
      views24h: checkpoint === '24h' ? viewsNum : null,
      viewsTotal: viewsNum,
      likes: likes ? Number(likes) : null,
      comments: comments ? Number(comments) : null,
      subscribersGained: subs ? Number(subs) : null,
      growing: (viewsNum || 0) >= 60,
      notes: notes.trim() || 'Acompanhar evolução antes de mexer no título ou capa.',
    });
    setTitle('');
    setViews('');
    setLikes('');
    setComments('');
    setSubs('');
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
            Métricas reais
          </h1>
          <p className="text-base text-[#A6B4AA]">
            Acompanhamento de 1h e 24h após publicar. Nunca edite um vídeo em crescimento.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#FACC15] hover:bg-[#EAB308] text-[#0A0E0B] text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4 shrink-0" />
          <span>{showForm ? 'Fechar' : 'Registrar 1h / 24h'}</span>
        </button>
      </div>

      {/* Top KPI summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-[#26332A] bg-[#121814] p-5 space-y-1">
          <p className="text-sm text-[#A6B4AA]">Inscritos somados (YouTube)</p>
          <p className="text-3xl font-black text-[#86EFAC] tabular-nums">+{totalSubs}</p>
          <p className="text-xs text-[#8FA195]">Tesla (+8) + Grebennikov (+7) e novos</p>
        </div>

        <div className="rounded-2xl border border-[#26332A] bg-[#121814] p-5 space-y-2">
          <p className="text-sm text-[#A6B4AA]">Seguidores Instagram</p>
          <div className="flex items-center gap-3">
            <p className="text-3xl font-black text-[#FACC15] tabular-nums">
              {instagramFollowers.toLocaleString('pt-BR')}
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const parsed = Number(igEdit.replace(/\D/g, ''));
                if (parsed > 0) onUpdateInstagramFollowers(parsed);
              }}
              className="flex items-center gap-1.5 ml-auto"
            >
              <input
                type="number"
                aria-label="Atualizar seguidores do Instagram"
                value={igEdit}
                onChange={(e) => setIgEdit(e.target.value)}
                className="w-24 min-h-[40px] px-2.5 rounded-lg bg-[#0D130F] border border-[#26332A] text-sm text-[#F3F6F1] tabular-nums"
              />
              <button
                type="submit"
                className="min-h-[40px] px-3 rounded-lg bg-[#19221C] border border-[#2D3E32] text-xs font-semibold text-[#F3F6F1] hover:border-[#FACC15] cursor-pointer"
              >
                Atualizar
              </button>
            </form>
          </div>
        </div>

        <div className="rounded-2xl border border-[#16A34A]/40 bg-[#111A14] p-5 space-y-1">
          <div className="flex items-center gap-2 text-[#86EFAC] text-sm font-bold">
            <Lock className="w-4 h-4 shrink-0" />
            <span>Regra de ouro</span>
          </div>
          <p className="text-sm text-[#E2ECE5] leading-relaxed">
            Não editar título, capa ou descrição de vídeo que esteja crescendo. Aguarde a curva estabilizar.
          </p>
        </div>
      </div>

      {/* Add metric form */}
      {showForm && (
        <form
          onSubmit={handleAdd}
          className="rounded-2xl border border-[#26332A] bg-[#121814] p-5 sm:p-6 space-y-4"
        >
          <h2 className="text-lg font-bold text-[#F3F6F1]">Nova leitura (1h ou 24h)</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-[#C5D1C8]">Vídeo</span>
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
              <span className="text-sm font-medium text-[#C5D1C8]">Canal</span>
              <select
                value={channel}
                onChange={(e) => {
                  const next = e.target.value as Channel;
                  setChannel(next);
                  setFormat(next === 'instagram' ? 'reel' : 'short');
                }}
                className="w-full min-h-[48px] px-3 rounded-xl bg-[#0D130F] border border-[#26332A] text-base text-[#F3F6F1]"
              >
                <option value="youtube">YouTube</option>
                <option value="instagram">Instagram</option>
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-[#C5D1C8]">Momento da leitura</span>
              <select
                value={checkpoint}
                onChange={(e) => setCheckpoint(e.target.value as '1h' | '24h' | 'consolidado')}
                className="w-full min-h-[48px] px-3 rounded-xl bg-[#0D130F] border border-[#26332A] text-base text-[#F3F6F1]"
              >
                <option value="1h">1h depois de postar</option>
                <option value="24h">24h depois de postar</option>
                <option value="consolidado">Consolidado</option>
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-[#C5D1C8]">Views</span>
              <input
                type="number"
                min="0"
                required
                value={views}
                onChange={(e) => setViews(e.target.value)}
                placeholder="Ex.: 140"
                className="w-full min-h-[48px] px-4 rounded-xl bg-[#0D130F] border border-[#26332A] text-base text-[#F3F6F1] tabular-nums"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-[#C5D1C8]">Likes</span>
              <input
                type="number"
                min="0"
                value={likes}
                onChange={(e) => setLikes(e.target.value)}
                placeholder="Ex.: 19"
                className="w-full min-h-[48px] px-4 rounded-xl bg-[#0D130F] border border-[#26332A] text-base text-[#F3F6F1] tabular-nums"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-[#C5D1C8]">Comentários</span>
              <input
                type="number"
                min="0"
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                placeholder="Ex.: 4"
                className="w-full min-h-[48px] px-4 rounded-xl bg-[#0D130F] border border-[#26332A] text-base text-[#F3F6F1] tabular-nums"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-[#C5D1C8]">Inscritos / Seguidores ganhos</span>
              <input
                type="number"
                min="0"
                value={subs}
                onChange={(e) => setSubs(e.target.value)}
                placeholder="Ex.: 3"
                className="w-full min-h-[48px] px-4 rounded-xl bg-[#0D130F] border border-[#26332A] text-base text-[#F3F6F1] tabular-nums"
              />
            </label>

            <label className="block space-y-1.5 sm:col-span-2">
              <span className="text-sm font-medium text-[#C5D1C8]">Observação</span>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ex.: Retenção forte no gancho inicial"
                className="w-full min-h-[48px] px-4 rounded-xl bg-[#0D130F] border border-[#26332A] text-base text-[#F3F6F1]"
              />
            </label>
          </div>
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
              Salvar medição
            </button>
          </div>
        </form>
      )}

      {/* Channel filter */}
      <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#121814] border border-[#26332A]">
        {(
          [
            { id: 'todos', label: 'Todos' },
            { id: 'youtube', label: 'YouTube' },
            { id: 'instagram', label: 'Instagram' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`min-h-[40px] px-4 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              filter === tab.id ? 'bg-[#19221C] text-[#FACC15]' : 'text-[#A6B4AA] hover:text-[#F3F6F1]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Lightweight visual comparison bar chart (zero external deps) */}
      <section className="rounded-2xl border border-[#26332A] bg-[#121814] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-[#F3F6F1]">
          <TrendingUp className="w-5 h-5 text-[#FACC15] shrink-0" />
          <h2 className="text-lg font-bold">Comparativo de views</h2>
        </div>

        <div className="space-y-4">
          {visible.map((m) => {
            const val = m.viewsTotal ?? m.views24h ?? m.views1h ?? 0;
            const pct = Math.max(2, Math.round((val / maxViews) * 100));
            return (
              <div key={m.id} className="space-y-1.5">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-sm sm:text-base font-semibold text-[#F3F6F1] truncate">
                    {m.title}
                  </span>
                  <span className="font-mono text-sm font-bold text-[#FACC15] tabular-nums shrink-0">
                    {formatPtNumber(val)} views
                    {m.subscribersGained !== null ? ` · +${m.subscribersGained}` : ''}
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-[#1C271F] overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      m.growing ? 'bg-[#16A34A]' : 'bg-[#78887D]'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Detailed entries */}
      <div className="rounded-2xl border border-[#26332A] bg-[#121814] divide-y divide-[#223026]">
        {visible.map((m) => {
          const viewsDisplay = m.viewsTotal ?? m.views24h ?? m.views1h;
          return (
            <article key={m.id} className="p-5 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-[#F3F6F1]">{m.title}</h3>
                  <p className="text-xs sm:text-sm text-[#8FA195]">
                    {m.channel === 'youtube' ? 'YouTube' : 'Instagram'} · {m.publishedLabel} · {m.recordedAt}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleGrowing(m.id)}
                  className={`inline-flex items-center gap-2 min-h-[40px] px-3.5 rounded-xl border text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                    m.growing
                      ? 'border-[#16A34A]/60 bg-[#16A34A]/15 text-[#86EFAC]'
                      : 'border-[#26332A] bg-[#19221C] text-[#A6B4AA]'
                  }`}
                >
                  <Lock className="w-3.5 h-3.5 shrink-0" />
                  <span>{m.growing ? 'Em crescimento — não editar' : 'Estável'}</span>
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                <div>
                  <p className="text-xs text-[#8FA195]">Views</p>
                  <p className="text-lg font-bold text-[#FACC15] tabular-nums">{formatPtNumber(viewsDisplay)}</p>
                </div>
                <div>
                  <p className="text-xs text-[#8FA195]">Inscritos</p>
                  <p className="text-lg font-bold text-[#86EFAC] tabular-nums">
                    {m.subscribersGained !== null ? `+${m.subscribersGained}` : '—'}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#8FA195]">Likes</p>
                  <p className="text-lg font-bold text-[#F3F6F1] tabular-nums">{formatPtNumber(m.likes)}</p>
                </div>
                <div>
                  <p className="text-xs text-[#8FA195]">Comentários</p>
                  <p className="text-lg font-bold text-[#F3F6F1] tabular-nums">{formatPtNumber(m.comments)}</p>
                </div>
              </div>

              <p className="text-sm text-[#C5D1C8] leading-relaxed">{m.notes}</p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
