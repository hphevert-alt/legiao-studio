import { useState } from 'react';
import { BarChart3, Lock, Plus, TrendingUp } from 'lucide-react';
import { formatPtNumber } from '../lib/storage';
import type { AffiliateStats, Channel, MetricEntry, VideoFormat, YoutubeChannelStats } from '../types';
import { AffiliatesSection } from './AffiliatesSection';
import { MiniBarChart } from './MiniBarChart';

interface MetricsViewProps {
  metrics: MetricEntry[];
  instagramFollowers: number;
  instagramFollowing?: number;
  instagramPostsCount?: number;
  youtubeChannelStats?: YoutubeChannelStats;
  affiliateStats: AffiliateStats;
  onAddMetric: (entry: Omit<MetricEntry, 'id' | 'recordedAt'>) => void;
  onUpdateInstagramFollowers: (count: number) => void;
  onUpdateAffiliateStats: (patch: Partial<AffiliateStats>) => void;
  onToggleGrowing: (id: string) => void;
}

export function MetricsView({
  metrics,
  instagramFollowers,
  instagramFollowing = 1039,
  instagramPostsCount = 356,
  youtubeChannelStats = {
    subscribers: 31,
    videosCount: 16,
    updatedAt: 'Base de 31/12/2026 manhã',
  },
  affiliateStats,
  onAddMetric,
  onUpdateInstagramFollowers,
  onUpdateAffiliateStats,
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
  const [affClicks, setAffClicks] = useState(String(affiliateStats.clicks));
  const [affSales, setAffSales] = useState(String(affiliateStats.sales));
  const [affComm, setAffComm] = useState(String(affiliateStats.commission));
  const [affLastProd, setAffLastProd] = useState(affiliateStats.lastProduct);
  const [affSavedMsg, setAffSavedMsg] = useState('');

  const visible = metrics.filter((m) => (filter === 'todos' ? true : m.channel === filter));
  const totalViews = metrics.reduce((sum, m) => sum + (m.viewsTotal ?? m.views24h ?? m.views1h ?? 0), 0);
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
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1
            className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#F5F8F4]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Métricas reais
          </h1>
          <p className="text-base text-[#A6B8AC]">
            <strong className="text-[#F5F8F4]">{youtubeChannelStats.updatedAt}</strong> · Nunca edite vídeo em crescimento.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="btn-primary-glow inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-2xl text-sm font-black whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4 shrink-0" />
          <span>{showForm ? 'Fechar' : 'Registrar 1h / 24h'}</span>
        </button>
      </div>

      {/* Permanent Affiliates section + live tracker */}
      <div className="space-y-4">
        <AffiliatesSection stats={affiliateStats} compact />
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onUpdateAffiliateStats({
              clicks: Math.max(0, Number(affClicks) || 0),
              sales: Math.max(0, Number(affSales) || 0),
              commission: Math.max(0, Number(affComm.replace(',', '.')) || 0),
              lastProduct: affLastProd.trim(),
            });
            setAffSavedMsg('Métricas de afiliados salvas neste aparelho.');
            window.setTimeout(() => setAffSavedMsg(''), 2800);
          }}
          className="glass-card rounded-2xl p-5 space-y-3"
        >
          <p className="text-sm font-bold text-[#F5F8F4]">Atualizar métricas Shopee / Achadinhos</p>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
            <label className="block space-y-1">
              <span className="text-xs text-[#A6B8AC]">Cliques</span>
              <input
                type="number"
                min="0"
                value={affClicks}
                onChange={(e) => setAffClicks(e.target.value)}
                className="w-full min-h-[44px] px-3 rounded-xl bg-[#0A100C]/90 border border-white/12 text-sm text-[#F5F8F4] tabular-nums"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs text-[#A6B8AC]">Vendas</span>
              <input
                type="number"
                min="0"
                value={affSales}
                onChange={(e) => setAffSales(e.target.value)}
                className="w-full min-h-[44px] px-3 rounded-xl bg-[#0A100C]/90 border border-white/12 text-sm text-[#F5F8F4] tabular-nums"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs text-[#A6B8AC]">Comissão (R$)</span>
              <input
                type="number"
                min="0"
                step="0.01"
                value={affComm}
                onChange={(e) => setAffComm(e.target.value)}
                className="w-full min-h-[44px] px-3 rounded-xl bg-[#0A100C]/90 border border-white/12 text-sm text-[#F5F8F4] tabular-nums"
              />
            </label>
            <label className="block space-y-1 col-span-2 lg:col-span-1">
              <span className="text-xs text-[#A6B8AC]">Último produto girado</span>
              <input
                type="text"
                value={affLastProd}
                onChange={(e) => setAffLastProd(e.target.value)}
                placeholder="Ex.: Organizador cozinha"
                className="w-full min-h-[44px] px-3 rounded-xl bg-[#0A100C]/90 border border-white/12 text-sm text-[#F5F8F4]"
              />
            </label>
            <div className="flex items-end col-span-2 lg:col-span-1">
              <button
                type="submit"
                className="btn-green-glow w-full min-h-[44px] px-4 rounded-xl text-sm font-bold cursor-pointer"
              >
                Salvar afiliados
              </button>
            </div>
          </div>
          {affSavedMsg && <p className="text-xs font-semibold text-[#86EFAC]">{affSavedMsg}</p>}
        </form>
      </div>

      {/* Top KPI summary with real 31/12/2026 manhã channel stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card rounded-2xl p-5 flex flex-col justify-between gap-3">
          <div>
            <p className="text-sm text-[#A6B8AC]">Soma visível pública (YT)</p>
            <p className="text-3xl font-black text-[#FACC15] tabular-nums mt-1">
              ~3,7 mil
            </p>
            <p className="text-xs text-[#A6B8AC] mt-1 tabular-nums">
              {metrics.length} leituras listadas ({totalViews.toLocaleString('pt-BR')} YT+IG) · sem retenção/CTR novos
            </p>
          </div>
          <MiniBarChart values={[24, 51, 82, 118, 311, 686, 1300, 1400]} tone="yellow" height={28} />
        </div>

        <div className="glass-card rounded-2xl p-5 flex flex-col justify-between gap-3">
          <div>
            <p className="text-sm text-[#A6B8AC]">YouTube · @LegiãoOficial_Hevert</p>
            <p className="text-3xl font-black text-[#86EFAC] tabular-nums mt-1">
              {youtubeChannelStats.subscribers} inscritos
            </p>
            <p className="text-xs text-[#A6B8AC] mt-1 tabular-nums">
              {youtubeChannelStats.videosCount} vídeos publicados
            </p>
          </div>
          <MiniBarChart values={[12, 16, 20, 24, 28, youtubeChannelStats.subscribers]} tone="green" height={28} />
        </div>

        <div className="glass-card rounded-2xl p-5 space-y-2">
          <p className="text-sm text-[#A6B8AC]">Instagram @hevert_pereira</p>
          <p className="text-3xl font-black text-[#F5F8F4] tabular-nums">
            {instagramFollowers.toLocaleString('pt-BR')}
          </p>
          <p className="text-xs text-[#A6B8AC] tabular-nums">
            seguidores · {instagramFollowing.toLocaleString('pt-BR')} seguindo · {instagramPostsCount} posts
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const parsed = Number(igEdit.replace(/\D/g, ''));
              if (parsed > 0) onUpdateInstagramFollowers(parsed);
            }}
            className="flex items-center gap-2 pt-1"
          >
            <input
              type="number"
              aria-label="Atualizar seguidores do Instagram"
              value={igEdit}
              onChange={(e) => setIgEdit(e.target.value)}
              className="w-full min-h-[40px] px-2.5 rounded-lg bg-[#0A100C]/90 border border-white/12 text-sm text-[#F5F8F4] tabular-nums"
            />
            <button
              type="submit"
              className="min-h-[40px] px-3 rounded-lg bg-[#16A34A]/20 border border-[#22C55E]/40 text-xs font-bold text-[#86EFAC] hover:bg-[#16A34A]/30 shrink-0 cursor-pointer"
            >
              Salvar
            </button>
          </form>
        </div>

        <div className="glass-card rounded-2xl border border-[#22C55E]/35 p-5 space-y-2">
          <div className="flex items-center gap-2 text-[#86EFAC] text-sm font-bold">
            <Lock className="w-4 h-4 shrink-0" />
            <span>Leitura estratégica</span>
          </div>
          <p className="text-sm text-[#E2ECE5] leading-relaxed">
            <strong className="text-[#FACC15]">Cuba rende no Instagram (118–311 views)</strong> e quase nada no YouTube (1–7). Grebennikov 1,4 mil, Tesla 1,3 mil, dobra 686 e Santos Dumont 24 subindo.
          </p>
        </div>
      </div>

      {/* Add metric form */}
      {showForm && (
        <form
          onSubmit={handleAdd}
          className="glass-card-strong rounded-3xl p-5 sm:p-6 space-y-4 animate-step-in"
        >
          <h2 className="text-lg font-bold text-[#F5F8F4]">Nova leitura (1h ou 24h)</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-[#C6D4CA]">Vídeo</span>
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
              <span className="text-sm font-medium text-[#C6D4CA]">Canal</span>
              <select
                value={channel}
                onChange={(e) => {
                  const next = e.target.value as Channel;
                  setChannel(next);
                  setFormat(next === 'instagram' ? 'reel' : 'short');
                }}
                className="w-full min-h-[48px] px-3 rounded-xl bg-[#0A100C]/90 border border-white/12 text-base text-[#F5F8F4]"
              >
                <option value="youtube">YouTube</option>
                <option value="instagram">Instagram</option>
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-[#C6D4CA]">Momento da leitura</span>
              <select
                value={checkpoint}
                onChange={(e) => setCheckpoint(e.target.value as '1h' | '24h' | 'consolidado')}
                className="w-full min-h-[48px] px-3 rounded-xl bg-[#0A100C]/90 border border-white/12 text-base text-[#F5F8F4]"
              >
                <option value="1h">1h depois de postar</option>
                <option value="24h">24h depois de postar</option>
                <option value="consolidado">Consolidado</option>
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-[#C6D4CA]">Views</span>
              <input
                type="number"
                min="0"
                required
                value={views}
                onChange={(e) => setViews(e.target.value)}
                placeholder="Ex.: 140"
                className="w-full min-h-[48px] px-4 rounded-xl bg-[#0A100C]/90 border border-white/12 text-base text-[#F5F8F4] tabular-nums"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-[#C6D4CA]">Likes</span>
              <input
                type="number"
                min="0"
                value={likes}
                onChange={(e) => setLikes(e.target.value)}
                placeholder="Ex.: 19"
                className="w-full min-h-[48px] px-4 rounded-xl bg-[#0A100C]/90 border border-white/12 text-base text-[#F5F8F4] tabular-nums"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-[#C6D4CA]">Comentários</span>
              <input
                type="number"
                min="0"
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                placeholder="Ex.: 4"
                className="w-full min-h-[48px] px-4 rounded-xl bg-[#0A100C]/90 border border-white/12 text-base text-[#F5F8F4] tabular-nums"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-[#C6D4CA]">Inscritos / Seguidores ganhos</span>
              <input
                type="number"
                min="0"
                value={subs}
                onChange={(e) => setSubs(e.target.value)}
                placeholder="Ex.: 3"
                className="w-full min-h-[48px] px-4 rounded-xl bg-[#0A100C]/90 border border-white/12 text-base text-[#F5F8F4] tabular-nums"
              />
            </label>

            <label className="block space-y-1.5 sm:col-span-2">
              <span className="text-sm font-medium text-[#C6D4CA]">Observação</span>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ex.: Retenção forte no gancho inicial"
                className="w-full min-h-[48px] px-4 rounded-xl bg-[#0A100C]/90 border border-white/12 text-base text-[#F5F8F4]"
              />
            </label>
          </div>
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
              Salvar medição
            </button>
          </div>
        </form>
      )}

      {/* Channel filter */}
      <div className="glass-card inline-flex items-center gap-1 p-1.5 rounded-2xl">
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
            className={`min-h-[40px] px-4 rounded-xl text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
              filter === tab.id ? 'bg-[#FACC15] text-[#08100A]' : 'text-[#A6B8AC] hover:text-[#F5F8F4]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Visual comparison bar chart */}
      {visible.length > 0 && (
        <section className="glass-card rounded-3xl p-5 sm:p-6 space-y-5">
          <div className="flex items-center gap-2.5 text-[#F5F8F4]">
            <TrendingUp className="w-5 h-5 text-[#FACC15] shrink-0" />
            <h2 className="text-lg font-bold">Comparativo de desempenho</h2>
          </div>

          <div className="space-y-4">
            {visible.map((m) => {
              const val = m.viewsTotal ?? m.views24h ?? m.views1h ?? 0;
              const pct = Math.max(2, Math.round((val / maxViews) * 100));
              return (
                <div key={m.id} className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-sm sm:text-base font-bold text-[#F5F8F4] truncate">
                      {m.title}
                    </span>
                    <span className="font-mono text-sm font-bold text-[#FACC15] tabular-nums tracking-normal shrink-0">
                      {formatPtNumber(val)}{' '}views
                      {m.likes !== null ? ` · ${m.likes} curt.` : ''}
                      {m.comments !== null ? ` · ${m.comments} com.` : ''}
                    </span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-white/[0.06] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${pct}%`,
                        background: m.growing
                          ? 'linear-gradient(90deg, #16A34A 0%, #22C55E 65%, #FACC15 100%)'
                          : 'rgba(148, 163, 184, 0.45)',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Detailed entries */}
      <div className="glass-card rounded-3xl divide-y divide-white/[0.08] overflow-hidden">
        {visible.length === 0 ? (
          <div className="p-12 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[#16A34A]/15 border border-[#22C55E]/30 flex items-center justify-center text-[#86EFAC]">
              <BarChart3 className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <p className="text-lg font-bold text-[#F5F8F4]">Sem medições neste canal ainda</p>
              <p className="text-sm text-[#A6B8AC]">
                Registre a primeira leitura de 1h ou 24h assim que publicar.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowForm(true)}
              className="btn-primary-glow inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl text-sm font-black cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Registrar agora</span>
            </button>
          </div>
        ) : (
          visible.map((m) => {
            const viewsDisplay = m.viewsTotal ?? m.views24h ?? m.views1h;
            return (
              <article key={m.id} className="p-5 sm:p-6 space-y-3 hover:bg-white/[0.02] transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1">
                    <h3 className="text-lg font-bold text-[#F5F8F4]">{m.title}</h3>
                    <p className="text-xs sm:text-sm text-[#95A89B]">
                      {m.channel === 'youtube' ? 'YouTube' : 'Instagram'} · {m.publishedLabel} · {m.recordedAt}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleGrowing(m.id)}
                    className={`inline-flex items-center gap-2 min-h-[40px] px-3.5 rounded-xl border text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                      m.growing
                        ? 'border-[#22C55E]/45 bg-[#16A34A]/18 text-[#86EFAC]'
                        : 'border-white/12 bg-white/[0.04] text-[#A6B8AC]'
                    }`}
                  >
                    <Lock className="w-3.5 h-3.5 shrink-0" />
                    <span>{m.growing ? 'Em crescimento — não editar' : 'Estável'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-3 pt-1">
                  <div>
                    <p className="text-xs text-[#95A89B]">Views</p>
                    <p className="text-xl font-black text-[#FACC15] tabular-nums">
                      {viewsDisplay !== null ? viewsDisplay.toLocaleString('pt-BR') : '—'}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#95A89B]">Curtidas</p>
                    <p className="text-xl font-bold text-[#F5F8F4] tabular-nums">
                      {m.likes !== null ? m.likes.toLocaleString('pt-BR') : '—'}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#95A89B]">Comentários</p>
                    <p className="text-xl font-bold text-[#F5F8F4] tabular-nums">
                      {m.comments !== null ? m.comments.toLocaleString('pt-BR') : '—'}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-[#C6D4CA] leading-relaxed">{m.notes}</p>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}
