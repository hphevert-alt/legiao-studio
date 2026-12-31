import { useState } from 'react';
import { ArrowDown, ArrowUp, Compass, Film, Plus, Trash2 } from 'lucide-react';
import type { Channel, IdeaItem, VideoFormat } from '../types';

interface RadarViewProps {
  ideas: IdeaItem[];
  onProduce: (idea: IdeaItem) => void;
  onAddIdea: (idea: Omit<IdeaItem, 'id' | 'rank'>) => void;
  onMoveIdea: (id: string, direction: 'up' | 'down') => void;
  onDeleteIdea: (id: string) => void;
}

export function RadarView({
  ideas,
  onProduce,
  onAddIdea,
  onMoveIdea,
  onDeleteIdea,
}: RadarViewProps) {
  const [filter, setFilter] = useState<'todos' | Channel>('todos');
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [channel, setChannel] = useState<Channel>('youtube');
  const [category, setCategory] = useState('Mistérios & Ciência');
  const [format, setFormat] = useState<VideoFormat>('short');
  const [angle, setAngle] = useState('');

  const sorted = [...ideas].sort((a, b) => a.rank - b.rank);
  const visible = sorted.filter((i) => (filter === 'todos' ? true : i.channel === filter));
  const activeIdeas = visible.filter((i) => i.status !== 'postado');
  const publishedIdeas = visible.filter((i) => i.status === 'postado');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    onAddIdea({
      title: title.trim(),
      channel,
      category: category.trim() || (channel === 'youtube' ? 'Mistérios & Ciência' : 'Política, Bolso & Família'),
      defaultFormat: format,
      angle: angle.trim() || 'Ângulo documental direto com gancho de 2s e revelação final.',
      status: 'fila',
      coverKey: channel === 'instagram' ? 'brasil' : 'tesla',
    });
    setTitle('');
    setAngle('');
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
            Radar de ideias
          </h1>
          <p className="text-base text-[#A6B8AC]">
            Fila ranqueada para YouTube e Instagram. Toque em Produzir para abrir o wizard.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="btn-primary-glow inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-2xl text-sm font-black whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4 shrink-0" />
          <span>{showForm ? 'Fechar formulário' : 'Nova ideia'}</span>
        </button>
      </div>

      {/* Signals data-base 31/12/2026 */}
      <section className="glass-card rounded-2xl border border-[#22C55E]/30 p-4 sm:p-5 space-y-1.5">
        <p className="text-xs sm:text-sm font-bold text-[#FACC15]">
          Sinais (data-base 31/12/2026 manhã)
        </p>
        <p className="text-sm text-[#E6ECE4] leading-relaxed">
          Grebennikov <strong className="text-white">1,4 mil</strong> · Tesla{' '}
          <strong className="text-white">1,3 mil</strong> · Dobra{' '}
          <strong className="text-white">686</strong> · Santos Dumont{' '}
          <strong className="text-[#86EFAC]">24 (subindo)</strong> · Cuba Instagram{' '}
          <strong className="text-[#FACC15]">118</strong> (rende no Instagram, não no YouTube).
        </p>
        <p className="text-xs sm:text-sm text-[#B7C7BC] leading-relaxed">
          Sugestão: hoje (qui 31/12) <strong className="text-white">deserto 12h30 + ministros 18h</strong> já programados; próximo Short{' '}
          <strong className="text-white">Leonardo da Vinci e o voo (seg 04/01)</strong> aguardando escolha de Hevert.
        </p>
      </section>

      {/* Add new idea inline panel */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="glass-card-strong rounded-3xl p-5 sm:p-6 space-y-4 animate-step-in"
        >
          <h2 className="text-lg font-bold text-[#F5F8F4]">Adicionar ideia à fila</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-[#C6D4CA]">Título da ideia</span>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex.: O relógio de Orffyreus"
                className="w-full min-h-[48px] px-4 rounded-xl bg-[#0A100C]/90 border border-white/12 text-base text-[#F5F8F4] placeholder:text-[#6B7E71] focus:outline-none focus:border-[#FACC15]"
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
                  setCategory(next === 'instagram' ? 'Política, Bolso & Família' : 'Mistérios & Ciência');
                }}
                className="w-full min-h-[48px] px-4 rounded-xl bg-[#0A100C]/90 border border-white/12 text-base text-[#F5F8F4] focus:outline-none focus:border-[#FACC15]"
              >
                <option value="youtube">YouTube (mistérios, tecnologia, inventores)</option>
                <option value="instagram">Instagram (política, bolso, família)</option>
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-[#C6D4CA]">Categoria</span>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full min-h-[48px] px-4 rounded-xl bg-[#0A100C]/90 border border-white/12 text-base text-[#F5F8F4] focus:outline-none focus:border-[#FACC15]"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-[#C6D4CA]">Formato padrão</span>
              <select
                value={format}
                onChange={(e) => setFormat(e.target.value as VideoFormat)}
                className="w-full min-h-[48px] px-4 rounded-xl bg-[#0A100C]/90 border border-white/12 text-base text-[#F5F8F4] focus:outline-none focus:border-[#FACC15]"
              >
                <option value="short">Short vertical (9:16)</option>
                <option value="reel">Reel Instagram (9:16)</option>
                <option value="long">Vídeo Longo 16:9 (8-10 min)</option>
              </select>
            </label>
          </div>

          <label className="block space-y-1.5">
            <span className="text-sm font-medium text-[#C6D4CA]">Ângulo / gancho inicial</span>
            <textarea
              rows={2}
              value={angle}
              onChange={(e) => setAngle(e.target.value)}
              placeholder="Qual detalhe curioso abre os primeiros 2 segundos?"
              className="w-full p-4 rounded-xl bg-[#0A100C]/90 border border-white/12 text-base text-[#F5F8F4] placeholder:text-[#6B7E71] focus:outline-none focus:border-[#FACC15]"
            />
          </label>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="min-h-[44px] px-5 rounded-xl border border-white/12 text-[#C6D4CA] text-sm font-semibold hover:bg-white/5 cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn-green-glow min-h-[44px] px-6 rounded-xl text-sm font-bold cursor-pointer"
            >
              Salvar na fila
            </button>
          </div>
        </form>
      )}

      {/* Interactive segmented filter */}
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
              filter === tab.id
                ? 'bg-[#FACC15] text-[#08100A]'
                : 'text-[#A6B8AC] hover:text-[#F5F8F4]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Active ranked future queue */}
      <div className="glass-card rounded-3xl divide-y divide-white/[0.08] overflow-hidden">
        {activeIdeas.map((idea) => (
          <article
            key={idea.id}
            className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-white/[0.025] transition-colors"
          >
            <div className="flex items-start gap-4 min-w-0">
              <span className="text-2xl font-black text-[#FACC15] tabular-nums w-9 shrink-0 pt-0.5">
                {String(idea.rank).padStart(2, '0')}
              </span>
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-bold text-[#F5F8F4] leading-snug">{idea.title}</h3>
                  {idea.status === 'em_producao' && (
                    <span className="text-[11px] font-bold text-[#38BDF8] border border-[#38BDF8]/35 bg-[#0C202C]/70 px-2 py-0.5 rounded-lg">
                      Em produção
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-[#95A89B]">
                  {idea.channel === 'youtube' ? 'YouTube' : 'Instagram'} · {idea.category} ·{' '}
                  {idea.defaultFormat === 'long'
                    ? 'Longo 16:9'
                    : idea.defaultFormat === 'reel'
                      ? 'Reel 9:16'
                      : 'Short 9:16'}
                </p>
                <p className="text-sm sm:text-base text-[#C6D4CA] leading-relaxed max-w-[66ch]">
                  {idea.angle}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
              <button
                type="button"
                aria-label="Subir prioridade"
                onClick={() => onMoveIdea(idea.id, 'up')}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-white/12 bg-white/[0.03] text-[#A6B8AC] hover:text-[#F5F8F4] hover:border-[#FACC15]/40 transition-colors cursor-pointer"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Descer prioridade"
                onClick={() => onMoveIdea(idea.id, 'down')}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-white/12 bg-white/[0.03] text-[#A6B8AC] hover:text-[#F5F8F4] hover:border-[#FACC15]/40 transition-colors cursor-pointer"
              >
                <ArrowDown className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Excluir ideia"
                onClick={() => onDeleteIdea(idea.id)}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-white/12 bg-white/[0.03] text-[#A6B8AC] hover:text-red-400 hover:border-red-500/40 transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onProduce(idea)}
                className="btn-primary-glow inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl text-sm font-black whitespace-nowrap cursor-pointer"
              >
                <Film className="w-4 h-4 shrink-0" />
                <span>Produzir</span>
              </button>
            </div>
          </article>
        ))}

        {activeIdeas.length === 0 && (
          <div className="p-10 sm:p-14 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[#16A34A]/15 border border-[#22C55E]/30 flex items-center justify-center text-[#86EFAC]">
              <Compass className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <p className="text-lg font-bold text-[#F5F8F4]">Nenhuma ideia neste filtro</p>
              <p className="text-sm text-[#A6B8AC] max-w-md mx-auto">
                Adicione um novo tema ranqueado para manter a produção semanal sempre cheia.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowForm(true)}
              className="btn-primary-glow inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl text-sm font-black cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Criar primeira ideia</span>
            </button>
          </div>
        )}
      </div>

      {/* Already published topics (kept with real metrics, not future ideas) */}
      {publishedIdeas.length > 0 && (
        <section className="glass-card rounded-3xl overflow-hidden">
          <header className="px-5 sm:px-6 py-4 border-b border-white/[0.08] flex items-center justify-between gap-3">
            <h2 className="text-base sm:text-lg font-bold text-[#86EFAC]">
              Publicados (com métricas)
            </h2>
            <span className="text-xs text-[#A6B8AC] tabular-nums">
              {publishedIdeas.length} {publishedIdeas.length === 1 ? 'publicado' : 'publicados'}
            </span>
          </header>
          <div className="divide-y divide-white/[0.08]">
            {publishedIdeas.map((idea) => (
              <article
                key={idea.id}
                className="p-5 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base sm:text-lg font-bold text-[#F5F8F4]">{idea.title}</h3>
                    <span className="text-[11px] font-bold text-[#86EFAC] border border-[#22C55E]/35 bg-[#102416] px-2 py-0.5 rounded-lg">
                      Publicado
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#A6B8AC]">
                    {idea.channel === 'youtube' ? 'YouTube' : 'Instagram'} · {idea.category}
                  </p>
                  <p className="text-sm text-[#C6D4CA] leading-relaxed">{idea.angle}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
