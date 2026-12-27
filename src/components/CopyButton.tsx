import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyButtonProps {
  text: string;
  label?: string;
  copiedLabel?: string;
  variant?: 'default' | 'primary' | 'quiet';
  className?: string;
}

export function CopyButton({
  text,
  label = 'Copiar',
  copiedLabel = 'Copiado',
  variant = 'default',
  className = '',
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  const base =
    'inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]';

  const styles =
    variant === 'primary'
      ? copied
        ? 'bg-[#16A34A] text-white'
        : 'bg-[#FACC15] text-[#0A0E0B] hover:bg-[#EAB308]'
      : variant === 'quiet'
        ? copied
          ? 'bg-[#16A34A]/20 text-[#86EFAC]'
          : 'text-[#A6B4AA] hover:text-[#F3F6F1] hover:bg-[#19221C]'
        : copied
          ? 'bg-[#16A34A] text-white border border-[#16A34A]'
          : 'bg-[#19221C] text-[#F3F6F1] border border-[#2B3B30] hover:border-[#FACC15]/70 hover:text-[#FACC15]';

  return (
    <button type="button" onClick={handleCopy} className={`${base} ${styles} ${className}`}>
      {copied ? <Check className="w-4 h-4 shrink-0" /> : <Copy className="w-4 h-4 shrink-0" />}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}
