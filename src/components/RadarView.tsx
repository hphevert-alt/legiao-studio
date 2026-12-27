import { useState } from 'react';
import { ArrowDown, ArrowUp, Film, Plus, Trash2 } from 'lucide-react';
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
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1
            className="text-2xl sm:text-3xl font-black text-[#F3F6F1]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Radar de ideias
          </h1>
          <p className="text-base text-[#A6B4AA]">
            Fila ranqueada para YouTube e Instagram. Escolha uma ideia para abrir o passo a passo.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#FACC15] hover:bg-[#EAB308] text-[#0A0E0B] text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4 shrink-0" />
          <span>{showForm ? 'Fechar formulário' : 'Nova ideia'}</span>
        </button>
      </div>

      {/* Add new idea inline panel */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[#26332A] bg-[#121814] p-5 sm:p-6 space-y-4"
        >
          <h2 className="text-lg font-bold text-[#F3F6F1]">Adicionar ideia à fila</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-[#C5D1C8]">Título da ideia</span>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex.: O relógio de Orffyreus"
                className="w-full min-h-[48px] px-4 rounded-xl bg-[#0D130F] border border-[#26332A] text-base text-[#F3F6F1] placeholder:text-[#66756A] focus:outline-none focus:border-[#FACC15]"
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
                  setCategory(next === 'instagram' ? 'Política, Bolso & Família' : 'Mistérios & Ciência');
                }}
                className="w-full min-h-[48px] px-4 rounded-xl bg-[#0D130F] border border-[#26332A] text-base text-[#F3F6F1] focus:outline-none focus:border-[#FACC15]"
              >
                <option value="youtube">YouTube (mistérios, tecnologia, inventores)</option>
                <option value="instagram">Instagram (política, bolso, família)</option>
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-[#C5D1C8]">Categoria</span>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full min-h-[48px] px-4 rounded-xl bg-[#0D130F] border border-[#26332A] text-base text-[#F3F6F1] focus:outline-none focus:border-[#FACC15]"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-[#C5D1C8]">Formato padrão</span>
              <select
                value={format}
                onChange={(e) => setFormat(e.target.value as VideoFormat)}
                className="w-full min-h-[48px] px-4 rounded-xl bg-[#0D130F] border border-[#26332A] text-base text-[#F3F6F1] focus:outline-none focus:border-[#FACC15]"
              >
                <option value="short">Short vertical (9:16)</option>
                <option value="reel">Reel Instagram (9:16)</option>
                <option value="long">Vídeo Longo 16:9 (8-10 min)</option>
              </select>
            </label>
          </div>

          <label className="block space-y-1.5">
            <span className="text-sm font-medium text-[#C5D1C8]">Ângulo / gancho inicial</span>
            <textarea
              rows={2}
              value={angle}
              onChange={(e) => setAngle(e.target.value)}
              placeholder="Qual detalhe curioso abre os primeiros 2 segundos?"
              className="w-full p-4 rounded-xl bg-[#0D130F] border border-[#26332A] text-base text-[#F3F6F1] placeholder:text-[#66756A] focus:outline-none focus:border-[#FACC15]"
            />
          </label>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="min-h-[44px] px-5 rounded-xl border border-[#26332A] text-[#C5D1C8] text-sm font-semibold hover:bg-[#19221C] cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="min-h-[44px] px-6 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-bold cursor-pointer"
            >
              Salvar na fila
            </button>
          </div>
        </form>
      )}

      {/* Interactive segmented filter */}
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
              filter === tab.id
                ? 'bg-[#19221C] text-[#FACC15]'
                : 'text-[#A6B4AA] hover:text-[#F3F6F1]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Ranked list */}
      <div className="rounded-2xl border border-[#26332A] bg-[#121814] divide-y divide-[#223026]">
        {visible.map((idea) => (
          <article
            key={idea.id}
            className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#161E19] transition-colors"
          >
            <div className="flex items-start gap-4 min-w-0">
              <span className="text-xl font-black text-[#FACC15] tabular-nums w-8 shrink-0 pt-0.5">
                {String(idea.rank).padStart(2, '0')}
              </span>
              <div className="min-w-0 space-y-1">
                <h3 className="text-lg font-bold text-[#F3F6F1] leading-snug">{idea.title}</h3>
                <p className="text-xs sm:text-sm text-[#8FA195]">
                  {idea.channel === 'youtube' ? 'YouTube' : 'Instagram'} · {idea.category} ·{' '}
                  {idea.defaultFormat === 'long'
                    ? 'Longo 16:9'
                    : idea.defaultFormat === 'reel'
                      ? 'Reel 9:16'
                      : 'Short 9:16'}
                </p>
                <p className="text-sm sm:text-base text-[#C5D1C8] leading-relaxed max-w-[68ch]">
                  {idea.angle}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
              <button
                type="button"
                aria-label="Subir prioridade"
                onClick={() => onMoveIdea(idea.id, 'up')}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-[#26332A] text-[#A6B4AA] hover:text-[#F3F6F1] hover:border-[#3A4E40] cursor-pointer"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Descer prioridade"
                onClick={() => onMoveIdea(idea.id, 'down')}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-[#26332A] text-[#A6B4AA] hover:text-[#F3F6F1] hover:border-[#3A4E40] cursor-pointer"
              >
                <ArrowDown className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Excluir ideia"
                onClick={() => onDeleteIdea(idea.id)}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-[#26332A] text-[#A6B4AA] hover:text-red-400 hover:border-red-500/40 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onProduce(idea)}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl bg-[#FACC15] hover:bg-[#EAB308] text-[#0A0E0B] text-sm font-bold whitespace-nowrap cursor-pointer"
              >
                <Film className="w-4 h-4 shrink-0" />
                <span>Produzir</span>
              </button>
            </div>
          </article>
        ))}

        {visible.length === 0 && (
          <div className="p-8 text-center space-y-2">
            <p className="text-base text-[#C5D1C8]">Nenhuma ideia cadastrada neste canal.</p>
            <p className="text-sm text-[#8FA195]">Clique em "Nova ideia" acima para preencher sua fila.</p>
          </div>
        )}
      </div>
    </div>
  );
}
