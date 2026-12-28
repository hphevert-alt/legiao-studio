import { AlertOctagon, CheckCircle2, ExternalLink, Headphones, Mic } from 'lucide-react';

const REFERENCE_SHORT_URL = 'https://youtube.com/shorts/HTLfc2aVrtY';

const NARRATOR_RULES = [
  'Usar SEMPRE exatamente essa mesma voz masculina pt-BR do Short da dobra espaço-tempo em TODOS os vídeos — Instagram, YouTube, stories e afiliados.',
  'NUNCA usar voz feminina e NUNCA trocar de narrador/voz entre vídeos.',
  'Antes de publicar, conferir OUVINDO a referência oficial pelo link abaixo.',
  'Se a voz gerada estiver diferente da referência, NÃO publicar e REFAZER até ficar igual.',
];

export function SingleNarratorSection() {
  return (
    <section
      aria-labelledby="narrador-unico-titulo"
      className="glass-card rounded-3xl border border-[#FACC15]/40 p-6 sm:p-7 space-y-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[#FACC15]">
            <Mic className="w-5 h-5 shrink-0" />
            <h2
              id="narrador-unico-titulo"
              className="text-lg sm:text-xl font-black text-[#F5F8F4]"
            >
              Narrador único — regra permanente
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#B7C7BC] leading-relaxed">
            Identidade vocal fixa do Legião Studio em todas as plataformas e formatos.
          </p>
        </div>

        <span className="text-xs font-black text-[#FCA5A5] border border-red-400/40 bg-red-950/40 px-3 py-1.5 rounded-xl whitespace-nowrap">
          Obrigatório · sem exceção
        </span>
      </div>

      {/* Prominent alert box */}
      <div className="rounded-2xl border border-red-500/40 bg-red-950/25 p-4 flex items-start gap-3">
        <AlertOctagon className="w-5 h-5 text-[#FCA5A5] shrink-0 mt-0.5" />
        <p className="text-sm sm:text-base font-bold text-[#FECACA] leading-snug">
          NUNCA usar voz feminina e NUNCA trocar de narrador/voz entre vídeos. Se a voz gerada
          estiver diferente da referência, NÃO publicar e REFAZER até ficar igual.
        </p>
      </div>

      {/* Mandatory rules list */}
      <ul className="space-y-2.5 text-sm sm:text-base text-[#E5ECE7] leading-relaxed">
        {NARRATOR_RULES.map((rule) => (
          <li key={rule} className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#FACC15] shrink-0 mt-1" />
            <span>{rule}</span>
          </li>
        ))}
      </ul>

      {/* Official approved reference: full clickable URL + prominent action button */}
      <div className="pt-3 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#C6D4CA] min-w-0">
          <Headphones className="w-4 h-4 text-[#86EFAC] shrink-0 mt-0.5" />
          <div className="space-y-1 min-w-0">
            <p className="leading-snug">
              Nova voz oficial de referência:{' '}
              <strong className="text-[#F5F8F4]">Short da dobra espaço-tempo</strong>
            </p>
            <a
              href={REFERENCE_SHORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block font-mono text-xs sm:text-sm font-semibold text-[#86EFAC] hover:text-[#FACC15] underline underline-offset-2 break-all transition-colors"
            >
              {REFERENCE_SHORT_URL}
            </a>
          </div>
        </div>

        <a
          href={REFERENCE_SHORT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-green-glow inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-2xl text-sm font-black whitespace-nowrap shrink-0"
        >
          <span>Ouvir referência oficial</span>
          <ExternalLink className="w-4 h-4 shrink-0" />
        </a>
      </div>
    </section>
  );
}
