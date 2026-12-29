import { useRef, useState } from 'react';
import {
  Ban,
  BookmarkCheck,
  CheckCircle2,
  ExternalLink,
  HardDrive,
  Pencil,
  Plus,
  Save,
  Trash2,
  X,
} from 'lucide-react';
import {
  isValidHttpUrl,
  loadSavedTools,
  normalizeSafeUrl,
  saveSavedTools,
  type SavedTool,
  type SavedToolStatus,
} from '../lib/savedTools';

interface ToolFormState {
  nome: string;
  url: string;
  categoria: string;
  limite: string;
  status: SavedToolStatus;
  observacao: string;
}

const EMPTY_FORM: ToolFormState = {
  nome: '',
  url: '',
  categoria: 'Vídeo IA',
  limite: '',
  status: 'Testado',
  observacao: '',
};

export function SavedToolsSection() {
  const [tools, setTools] = useState<SavedTool[]>(() => loadSavedTools());
  const [form, setForm] = useState<ToolFormState>(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [formError, setFormError] = useState<string>('');
  const [feedback, setFeedback] = useState<string>('');

  const formRef = useRef<HTMLFormElement | null>(null);

  function showFeedback(message: string) {
    setFeedback(message);
    window.setTimeout(() => {
      setFeedback((curr) => (curr === message ? '' : curr));
    }, 3000);
  }

  function persist(nextTools: SavedTool[]) {
    setTools(nextTools);
    saveSavedTools(nextTools);
  }

  function handleResetForm() {
    setForm(EMPTY_FORM);
    setEditingId(null);
    setFormError('');
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nome = form.nome.trim();
    const url = form.url.trim();
    const categoria = form.categoria.trim();
    const limite = form.limite.trim();
    const observacao = form.observacao.trim();

    if (!nome) {
      setFormError('Informe o nome da ferramenta.');
      return;
    }

    if (!url) {
      setFormError('Informe a URL da ferramenta (começando com https:// ou http://).');
      return;
    }

    if (!isValidHttpUrl(url)) {
      setFormError(
        'URL inválida. Use um endereço completo começando com https:// ou http:// (ex.: https://labs.google/flow).'
      );
      return;
    }

    setFormError('');
    const now = new Date().toISOString();

    if (editingId) {
      const next = tools.map((item) =>
        item.id === editingId
          ? {
              ...item,
              nome,
              url,
              categoria,
              limite,
              status: form.status,
              observacao,
              updatedAt: now,
            }
          : item
      );
      persist(next);
      handleResetForm();
      showFeedback('Ferramenta atualizada e salva neste aparelho.');
      return;
    }

    const newTool: SavedTool = {
      id: `saved-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      nome,
      url,
      categoria,
      limite,
      status: form.status,
      observacao,
      updatedAt: now,
    };

    persist([newTool, ...tools]);
    handleResetForm();
    showFeedback('Ferramenta adicionada e salva neste aparelho.');
  }

  function handleStartEdit(tool: SavedTool) {
    setEditingId(tool.id);
    setConfirmDeleteId(null);
    setFormError('');
    setForm({
      nome: tool.nome,
      url: tool.url,
      categoria: tool.categoria,
      limite: tool.limite,
      status: tool.status,
      observacao: tool.observacao,
    });
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function handleConfirmDelete(id: string) {
    const next = tools.filter((item) => item.id !== id);
    persist(next);
    setConfirmDeleteId(null);
    if (editingId === id) {
      handleResetForm();
    }
    showFeedback('Ferramenta excluída deste aparelho.');
  }

  return (
    <section className="glass-card rounded-3xl border border-[#FACC15]/35 p-6 sm:p-7 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[#FACC15]">
            <BookmarkCheck className="w-5 h-5 shrink-0" />
            <h2 className="text-lg sm:text-xl font-black text-[#F5F8F4]">
              Ferramentas salvas
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#B7C7BC] leading-relaxed">
            Guarde aqui os links das ferramentas já logadas para abrir rápido no uso diário.
          </p>
        </div>

        <span className="text-xs font-bold text-[#86EFAC] border border-[#22C55E]/35 bg-[#102015]/80 px-3 py-1.5 rounded-xl whitespace-nowrap tabular-nums tracking-normal">
          {tools.length}{' '}{tools.length === 1 ? 'salva' : 'salvas'}
        </span>
      </div>

      {/* Required localStorage notice */}
      <div className="rounded-2xl border border-[#22C55E]/35 bg-[#0E1D13]/90 p-4 flex items-start gap-3">
        <HardDrive className="w-5 h-5 text-[#86EFAC] shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm text-[#D7E6DC] leading-relaxed">
          Salvo no navegador deste aparelho (<span className="font-mono text-[#86EFAC]">localStorage</span>),
          sem precisar de GitHub. Para sincronizar de forma permanente, envie o resumo para o Muse.
        </p>
      </div>

      {/* Add / Edit Form */}
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        noValidate
        className="rounded-2xl border border-white/10 bg-[#0B120D]/80 p-4 sm:p-5 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm sm:text-base font-black text-[#F5F8F4]">
            {editingId ? 'Editar ferramenta salva' : 'Adicionar nova ferramenta'}
          </h3>
          {editingId && (
            <button
              type="button"
              onClick={handleResetForm}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-xl border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] text-xs font-bold text-[#DCE6DF] cursor-pointer"
            >
              <X className="w-3.5 h-3.5 shrink-0" />
              <span>Cancelar edição</span>
            </button>
          )}
        </div>

        <div className="grid sm:grid-cols-2 gap-3.5">
          <label className="block space-y-1.5">
            <span className="text-xs sm:text-sm font-semibold text-[#C6D4CA]">
              Nome <span className="text-[#FACC15]">*</span>
            </span>
            <input
              type="text"
              value={form.nome}
              onChange={(e) => setForm({ ...form, nome: e.target.value })}
              placeholder="Ex.: Google Flow"
              className="w-full min-h-[48px] px-3.5 rounded-xl bg-[#070C09] border border-[#2A3A2F] text-sm sm:text-base text-[#F5F8F4] placeholder:text-[#66756A] focus:outline-none focus:border-[#FACC15]"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs sm:text-sm font-semibold text-[#C6D4CA]">
              URL (http/https) <span className="text-[#FACC15]">*</span>
            </span>
            <input
              type="url"
              inputMode="url"
              value={form.url}
              onChange={(e) => setForm({ ...form, url: e.target.value })}
              placeholder="https://..."
              className="w-full min-h-[48px] px-3.5 rounded-xl bg-[#070C09] border border-[#2A3A2F] text-sm sm:text-base text-[#F5F8F4] placeholder:text-[#66756A] focus:outline-none focus:border-[#FACC15]"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs sm:text-sm font-semibold text-[#C6D4CA]">Categoria</span>
            <input
              type="text"
              value={form.categoria}
              onChange={(e) => setForm({ ...form, categoria: e.target.value })}
              placeholder="Ex.: Vídeo IA, Áudio, Imagem, Edição"
              className="w-full min-h-[48px] px-3.5 rounded-xl bg-[#070C09] border border-[#2A3A2F] text-sm sm:text-base text-[#F5F8F4] placeholder:text-[#66756A] focus:outline-none focus:border-[#FACC15]"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs sm:text-sm font-semibold text-[#C6D4CA]">Limite</span>
            <input
              type="text"
              value={form.limite}
              onChange={(e) => setForm({ ...form, limite: e.target.value })}
              placeholder="Ex.: ~50 créditos/dia (conferir no dia)"
              className="w-full min-h-[48px] px-3.5 rounded-xl bg-[#070C09] border border-[#2A3A2F] text-sm sm:text-base text-[#F5F8F4] placeholder:text-[#66756A] focus:outline-none focus:border-[#FACC15]"
            />
          </label>

          <label className="block space-y-1.5 sm:col-span-2">
            <span className="text-xs sm:text-sm font-semibold text-[#C6D4CA]">Status</span>
            <select
              value={form.status}
              onChange={(e) =>
                setForm({
                  ...form,
                  status: e.target.value === 'Não usar' ? 'Não usar' : 'Testado',
                })
              }
              className="w-full min-h-[48px] px-3.5 rounded-xl bg-[#070C09] border border-[#2A3A2F] text-sm sm:text-base font-semibold text-[#F5F8F4] focus:outline-none focus:border-[#FACC15]"
            >
              <option value="Testado">Testado</option>
              <option value="Não usar">Não usar</option>
            </select>
          </label>

          <label className="block space-y-1.5 sm:col-span-2">
            <span className="text-xs sm:text-sm font-semibold text-[#C6D4CA]">Observação</span>
            <textarea
              rows={2}
              value={form.observacao}
              onChange={(e) => setForm({ ...form, observacao: e.target.value })}
              placeholder="Ex.: Já logada, formato horizontal/vertical, ressalvas do teste..."
              className="w-full p-3.5 rounded-xl bg-[#070C09] border border-[#2A3A2F] text-sm sm:text-base text-[#F5F8F4] placeholder:text-[#66756A] focus:outline-none focus:border-[#FACC15] leading-relaxed"
            />
          </label>
        </div>

        {formError && (
          <p
            role="alert"
            className="rounded-xl border border-red-500/45 bg-red-950/35 px-3.5 py-2.5 text-xs sm:text-sm font-medium text-red-200 leading-snug"
          >
            {formError}
          </p>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <button
            type="submit"
            className="btn-primary-glow w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[50px] px-6 py-3 rounded-2xl text-sm sm:text-base font-black whitespace-nowrap cursor-pointer"
          >
            {editingId ? (
              <>
                <Save className="w-4 h-4 shrink-0" />
                <span>Salvar alterações</span>
              </>
            ) : (
              <>
                <Plus className="w-5 h-5 shrink-0" />
                <span>Adicionar ferramenta</span>
              </>
            )}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={handleResetForm}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[50px] px-5 py-3 rounded-2xl border border-[#344A3C] bg-[#131D16] hover:bg-[#19261D] text-[#F5F8F4] text-sm font-bold cursor-pointer"
            >
              Cancelar
            </button>
          )}

          {feedback && (
            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#86EFAC]">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{feedback}</span>
            </span>
          )}
        </div>
      </form>

      {/* Saved Tools List */}
      {tools.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-6 text-center space-y-1.5">
          <p className="text-sm sm:text-base font-bold text-[#DCE6DF]">
            Nenhuma ferramenta salva ainda
          </p>
          <p className="text-xs sm:text-sm text-[#A6B8AC]">
            Use o formulário acima para salvar suas ferramentas já logadas neste aparelho.
          </p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {tools.map((tool) => {
            const safeUrl = normalizeSafeUrl(tool.url);
            const isTested = tool.status === 'Testado';
            const isDeleting = confirmDeleteId === tool.id;
            const isEditing = editingId === tool.id;

            return (
              <article
                key={tool.id}
                className={`rounded-2xl border p-4 sm:p-5 flex flex-col justify-between gap-4 transition-colors ${
                  isEditing
                    ? 'border-[#FACC15] bg-[#19190E]/90'
                    : isTested
                      ? 'border-[#22C55E]/35 bg-[#0F1B13]/85'
                      : 'border-red-500/35 bg-red-950/20'
                }`}
              >
                <div className="space-y-2 min-w-0">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className="text-base sm:text-lg font-black text-[#F5F8F4] leading-snug break-words">
                      {tool.nome}
                    </h3>
                    <span
                      className={`inline-flex items-center gap-1 text-[11px] font-black uppercase tracking-wide px-2.5 py-1 rounded-lg border whitespace-nowrap shrink-0 ${
                        isTested
                          ? 'text-[#86EFAC] border-[#22C55E]/45 bg-[#112A19]'
                          : 'text-red-200 border-red-400/45 bg-red-950/60'
                      }`}
                    >
                      {isTested ? (
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      ) : (
                        <Ban className="w-3.5 h-3.5 shrink-0" />
                      )}
                      <span>{tool.status}</span>
                    </span>
                  </div>

                  {tool.categoria && (
                    <p className="text-xs font-bold text-[#FACC15]">{tool.categoria}</p>
                  )}

                  {tool.limite && (
                    <p className="text-xs sm:text-sm font-semibold text-[#D7E6DC] leading-snug">
                      Limite: <span className="text-white">{tool.limite}</span>
                    </p>
                  )}

                  {tool.observacao && (
                    <p className="text-xs sm:text-sm text-[#B7C7BC] leading-relaxed break-words">
                      {tool.observacao}
                    </p>
                  )}

                  <p className="text-[11px] font-mono text-[#86EFAC]/85 break-all">
                    {tool.url}
                  </p>
                </div>

                {isDeleting ? (
                  <div className="rounded-xl border border-red-500/45 bg-red-950/45 p-3 space-y-2.5">
                    <p className="text-xs sm:text-sm font-semibold text-red-100 leading-snug">
                      Confirmar exclusão de <strong>{tool.nome}</strong>?
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => handleConfirmDelete(tool.id)}
                        className="flex-1 min-h-[42px] px-3 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs sm:text-sm font-bold cursor-pointer"
                      >
                        Confirmar exclusão
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="flex-1 min-h-[42px] px-3 rounded-xl border border-white/20 bg-white/[0.06] hover:bg-white/[0.12] text-[#F5F8F4] text-xs sm:text-sm font-bold cursor-pointer"
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-3 gap-2 pt-1">
                    {safeUrl ? (
                      <a
                        href={safeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 min-h-[46px] px-3 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs sm:text-sm font-black transition-colors whitespace-nowrap"
                      >
                        <span>Abrir</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center justify-center min-h-[46px] px-3 rounded-xl bg-white/[0.05] text-[#8FA195] text-xs font-bold">
                        Inválida
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => handleStartEdit(tool)}
                      className="inline-flex items-center justify-center gap-1.5 min-h-[46px] px-3 rounded-xl border border-[#FACC15]/45 bg-[#1B190C]/80 hover:bg-[#2A2611] text-[#FACC15] text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5 shrink-0" />
                      <span>Editar</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setConfirmDeleteId(tool.id);
                        if (editingId === tool.id) handleResetForm();
                      }}
                      className="inline-flex items-center justify-center gap-1.5 min-h-[46px] px-3 rounded-xl border border-red-500/40 bg-red-950/35 hover:bg-red-900/50 text-red-200 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5 shrink-0" />
                      <span>Excluir</span>
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
