import { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, Send, Share2, X } from 'lucide-react';
import { buildGithubIssueUrl, buildMuseSummary } from '../lib/museBridge';
import type { AppState } from '../types';

interface MuseBridgeModalProps {
  open: boolean;
  state: AppState;
  onClose: () => void;
}

export function MuseBridgeModal({ open, state, onClose }: MuseBridgeModalProps) {
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (open) {
      setFeedback('');
      setCopied(false);
    }
  }, [open]);

  if (!open) return null;

  const summary = buildMuseSummary(state);
  const { url: githubIssueUrl, truncated } = buildGithubIssueUrl(state.draft.theme, summary);

  async function copyToClipboard(message: string) {
    try {
      await navigator.clipboard.writeText(summary);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = summary;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setFeedback(message);
    window.setTimeout(() => setCopied(false), 2400);
  }

  async function handleShare() {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: `Legião Studio → Muse: ${state.draft.theme || 'Produção atual'}`,
          text: summary,
        });
        setFeedback('Compartilhamento aberto! Envie direto para o Muse.');
        return;
      } catch (err: unknown) {
        if (err instanceof Error && err.name === 'AbortError') {
          return;
        }
      }
    }
    await copyToClipboard(
      'Compartilhamento direto indisponível neste navegador — resumo copiado para você colar na conversa com o Muse.'
    );
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="muse-modal-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/75 backdrop-blur-sm animate-fade-up"
      onClick={onClose}
    >
      <div
        className="glass-card-strong w-full sm:max-w-2xl max-h-[90dvh] rounded-t-3xl sm:rounded-3xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drag handle mobile */}
        <div className="sm:hidden pt-3 flex justify-center">
          <div className="w-10 h-1.5 rounded-full bg-white/25" />
        </div>

        {/* Header */}
        <div className="px-5 sm:px-6 pt-4 pb-4 border-b border-white/[0.1] flex items-start justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2 text-[#FACC15]">
              <Send className="w-5 h-5 shrink-0" />
              <h2
                id="muse-modal-title"
                className="text-xl sm:text-2xl font-black text-[#F5F8F4] truncate"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Enviar para o Muse
              </h2>
            </div>
            <p className="text-sm text-[#C6D4CA] leading-snug">
              Suas escolhas ficam salvas neste aparelho. Toque em Enviar para o Muse para ele produzir.
            </p>
          </div>

          <button
            type="button"
            aria-label="Fechar janela"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-white/14 bg-white/[0.04] text-[#C6D4CA] hover:text-white shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action buttons — big Android touch targets */}
        <div className="px-5 sm:px-6 py-4 border-b border-white/[0.08] space-y-3">
          <div className="grid sm:grid-cols-3 gap-2.5">
            <button
              type="button"
              onClick={() => copyToClipboard('Resumo copiado! Agora cole na conversa com o Muse.')}
              className="btn-primary-glow min-h-[50px] px-4 rounded-2xl inline-flex items-center justify-center gap-2 text-sm font-black whitespace-nowrap cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 shrink-0" /> : <Copy className="w-4 h-4 shrink-0" />}
              <span>{copied ? 'Copiado!' : 'Copiar resumo'}</span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="btn-green-glow min-h-[50px] px-4 rounded-2xl inline-flex items-center justify-center gap-2 text-sm font-bold whitespace-nowrap cursor-pointer"
            >
              <Share2 className="w-4 h-4 shrink-0" />
              <span>Compartilhar</span>
            </button>

            <a
              href={githubIssueUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[50px] px-4 rounded-2xl inline-flex items-center justify-center gap-2 text-sm font-bold whitespace-nowrap border border-white/20 bg-white/[0.06] hover:bg-white/[0.12] hover:border-[#FACC15]/50 text-[#F5F8F4] transition-colors"
            >
              <ExternalLink className="w-4 h-4 shrink-0" />
              <span>Abrir no GitHub</span>
            </a>
          </div>

          {feedback && (
            <p className="text-sm font-semibold text-[#86EFAC] leading-snug">{feedback}</p>
          )}

          {truncated && (
            <p className="text-xs text-[#FACC15] leading-snug">
              Resumo longo: o link do GitHub leva a parte principal. Use "Copiar resumo" se quiser colar 100% do texto.
            </p>
          )}
        </div>

        {/* Scrollable readable summary preview */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-4">
          <div className="flex items-center justify-between gap-2 mb-2">
            <p className="text-xs font-bold text-[#95A89B]">
              Prévia completa do resumo ({summary.length.toLocaleString('pt-BR')} caracteres)
            </p>
          </div>
          <pre className="whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-[#E6ECE4] bg-[#080D0A]/90 border border-white/10 rounded-2xl p-4 reading-prose">
            {summary}
          </pre>
        </div>

        {/* Footer close */}
        <div className="px-5 sm:px-6 py-3.5 border-t border-white/[0.08] flex justify-end pb-safe">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-5 rounded-xl border border-white/14 text-sm font-semibold text-[#C6D4CA] hover:text-white cursor-pointer"
          >
            Voltar ao estúdio
          </button>
        </div>
      </div>
    </div>
  );
}
