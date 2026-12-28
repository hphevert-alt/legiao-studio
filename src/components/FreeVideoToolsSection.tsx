import {
  AlertTriangle,
  Ban,
  CheckCircle2,
  Clock,
  Cpu,
  ExternalLink,
  Film,
  Star,
} from 'lucide-react';

interface OpenSourceToolItem {
  id: string;
  name: string;
  links: { label?: string; url: string }[];
  note: string;
}

const NOT_RECOMMENDED_TOOLS = [
  {
    id: 'dreamina',
    name: 'Dreamina',
    reason: 'saldo 0 / paywall no teste',
    url: 'https://dreamina.capcut.com/',
  },
  {
    id: 'kling',
    name: 'Kling',
    reason: 'créditos insuficientes no teste',
    url: 'https://klingai.com/',
  },
  {
    id: 'luma',
    name: 'Luma',
    reason: 'erro 504 no teste',
    url: 'https://lumalabs.ai/dream-machine',
  },
];

const UNTESTED_TOOLS = [
  {
    id: 'runway',
    name: 'Runway',
    note: 'não testado, pulado (referência anterior: 125 créditos uma vez só, não renova)',
    url: 'https://runwayml.com/',
  },
  {
    id: 'hailuo',
    name: 'Hailuo',
    note: 'não testado, pulado (referência anterior: pacote de boas-vindas que expira)',
    url: 'https://hailuoai.video/',
  },
];

const OPEN_SOURCE_TOOLS: OpenSourceToolItem[] = [
  {
    id: 'wan-2-2',
    name: 'Wan 2.2',
    note: 'Open source no GitHub — ilimitado só com GPU própria',
    links: [{ url: 'https://github.com/Wan-Video/Wan2.2' }],
  },
  {
    id: 'hunyuan-1-5',
    name: 'HunyuanVideo 1.5',
    note: 'Open source no GitHub — ilimitado só com GPU própria',
    links: [{ url: 'https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5' }],
  },
  {
    id: 'ltx-2-comfyui',
    name: 'LTX-2 via ComfyUI',
    note: 'Open source no GitHub — dois repositórios necessários (GPU própria)',
    links: [
      { label: 'LTX-2', url: 'https://github.com/Lightricks/LTX-2' },
      { label: 'ComfyUI', url: 'https://github.com/comfyanonymous/ComfyUI' },
    ],
  },
];

interface FreeVideoToolsSectionProps {
  compact?: boolean;
}

export function FreeVideoToolsSection({ compact = false }: FreeVideoToolsSectionProps) {
  return (
    <section
      className={`glass-card rounded-3xl border border-[#22C55E]/35 ${
        compact ? 'p-5' : 'p-6 sm:p-7'
      } space-y-6`}
    >
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[#86EFAC]">
            <Film className="w-5 h-5 shrink-0" />
            <h2 className="text-lg sm:text-xl font-black text-[#F5F8F4]">
              Ferramentas de vídeo grátis
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#B7C7BC] leading-relaxed">
            Opções honestas com cota gratuita para gerar cenas sem prometer ilimitado onde não existe.
          </p>
        </div>

        <span className="text-xs font-black text-[#FACC15] border border-[#FACC15]/45 bg-[#1B190C]/80 px-3 py-1.5 rounded-xl whitespace-nowrap">
          Teste real em 27/12/2026
        </span>
      </div>

      {/* Prominent warning */}
      <div className="rounded-2xl border border-[#FACC15]/40 bg-[#1B190C]/80 p-4 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-[#FACC15] shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm font-medium text-[#FEF08A] leading-relaxed">
          Confira o limite no dia, a marca d&apos;água e se o uso comercial é permitido antes de
          publicar — planos grátis mudam sem aviso.
        </p>
      </div>

      {/* RECOMMENDED / TESTED */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-[#86EFAC]">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <h3 className="text-sm sm:text-base font-black uppercase tracking-wide text-[#F5F8F4]">
            Recomendadas / testadas
          </h3>
        </div>

        {/* 1) Featured Principal Tool: Google Flow */}
        <article className="rounded-2xl border-2 border-[#FACC15]/60 bg-gradient-to-br from-[#17261B] via-[#101912] to-[#17160C] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_14px_32px_-16px_rgba(250,204,21,0.35)]">
          <div className="space-y-1.5 min-w-0">
            <div className="inline-flex items-center gap-1.5 text-xs font-black tracking-wide text-[#FACC15] uppercase">
              <Star className="w-4 h-4 fill-[#FACC15] shrink-0" />
              <span>Principal / Destaque</span>
            </div>
            <h4 className="text-xl sm:text-2xl font-black text-[#F5F8F4] leading-tight">
              Google Flow
            </h4>
            <p className="text-sm sm:text-base font-semibold text-[#86EFAC] leading-snug">
              50 créditos/dia, renova diariamente
            </p>
          </div>

          <a
            href="https://labs.google/flow"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary-glow inline-flex items-center justify-center gap-2 min-h-[52px] px-6 py-3 rounded-2xl text-base font-black whitespace-nowrap shrink-0"
          >
            <span>Abrir ferramenta</span>
            <ExternalLink className="w-4 h-4 shrink-0" />
          </a>
        </article>

        {/* 2) Adobe Firefly — TESTADO E APROVADO */}
        <article className="rounded-2xl border border-[#22C55E]/55 bg-[#101F15]/90 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-black text-[#86EFAC] uppercase tracking-wide">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Testado e aprovado em 27/12</span>
              </span>
            </div>
            <h4 className="text-lg sm:text-xl font-black text-[#F5F8F4] leading-tight">
              Adobe Firefly
            </h4>
            <p className="text-xs sm:text-sm text-[#D7E6DC] leading-relaxed">
              Gerou e baixou grátis um vídeo de <strong className="text-white">8 segundos em 720p</strong>, sem marca d&apos;água visível.
            </p>
            <p className="text-xs sm:text-sm font-semibold text-[#FDE047] bg-[#241E0A]/70 border border-[#FACC15]/35 rounded-xl px-3 py-2 leading-snug">
              Ressalva importante: o vídeo saiu <strong>HORIZONTAL</strong>, não vertical — confira o formato e recorte se for usar em Reels/Shorts.
            </p>
          </div>

          <a
            href="https://firefly.adobe.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-2xl border border-[#22C55E]/60 bg-[#14301D] hover:bg-[#1A3E26] text-[#F5F8F4] text-sm font-black transition-colors whitespace-nowrap shrink-0"
          >
            <span>Abrir ferramenta</span>
            <ExternalLink className="w-4 h-4 text-[#86EFAC] shrink-0" />
          </a>
        </article>
      </div>

      {/* TESTED 27/12 — DO NOT USE */}
      <div className="pt-5 border-t border-white/[0.1] space-y-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[#FCA5A5]">
            <Ban className="w-4 h-4 shrink-0" />
            <h3 className="text-sm sm:text-base font-black text-[#FECACA]">
              Testado em 27/12 — não usar
            </h3>
          </div>
          <p className="text-xs text-[#B7C7BC] leading-relaxed">
            Retiradas da lista de recomendadas. NÃO USAR / não recomendado no momento.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-3">
          {NOT_RECOMMENDED_TOOLS.map((tool) => (
            <article
              key={tool.id}
              className="rounded-2xl border border-red-500/35 bg-red-950/20 p-4 flex flex-col justify-between gap-2.5"
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-base font-black text-[#E5ECE7] line-through decoration-red-400/70">
                    {tool.name}
                  </h4>
                  <span className="text-[10px] font-black uppercase tracking-wide text-red-200 border border-red-400/40 bg-red-950/60 px-2 py-0.5 rounded-lg whitespace-nowrap">
                    Não usar
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-medium text-red-200 leading-snug">
                  {tool.reason}
                </p>
              </div>
              <p className="text-[11px] text-[#A6B8AC]">
                Não recomendado no momento
              </p>
            </article>
          ))}
        </div>
      </div>

      {/* UNTESTED — SKIPPED ON 27/12 */}
      <div className="pt-5 border-t border-white/[0.1] space-y-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[#CBD5E1]">
            <Clock className="w-4 h-4 shrink-0" />
            <h3 className="text-sm sm:text-base font-black text-[#E2E8F0]">
              Não testado — pulado em 27/12
            </h3>
          </div>
          <p className="text-xs text-[#A6B8AC] leading-relaxed">
            Não comprovadas nem recomendadas neste momento — ficam apenas para consulta futura.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          {UNTESTED_TOOLS.map((tool) => (
            <article
              key={tool.id}
              className="rounded-2xl border border-white/10 bg-white/[0.025] p-4 flex flex-col justify-between gap-2"
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-base font-bold text-[#DCE6DF]">{tool.name}</h4>
                  <span className="text-[10px] font-bold uppercase tracking-wide text-[#CBD5E1] border border-white/15 bg-white/[0.04] px-2 py-0.5 rounded-lg whitespace-nowrap">
                    Não testado
                  </span>
                </div>
                <p className="text-xs text-[#A6B8AC] leading-snug">{tool.note}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Separate Open Source Subsection — KEPT INTACT */}
      <div className="pt-5 border-t border-white/[0.1] space-y-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-[#86EFAC]">
            <Cpu className="w-5 h-5 shrink-0" />
            <h3 className="text-base sm:text-lg font-black text-[#F5F8F4]">
              GitHub / open source — ilimitado só com GPU própria
            </h3>
          </div>
          <p className="text-xs sm:text-sm font-semibold text-[#FCA5A5] leading-relaxed">
            Atenção: NÃO roda no celular nem neste site estático; exige computador com GPU própria
            (ou nuvem paga).
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {OPEN_SOURCE_TOOLS.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-white/10 bg-[#0B110D]/80 p-4 flex flex-col justify-between gap-4"
            >
              <div className="space-y-1">
                <h4 className="text-base font-black text-[#F5F8F4] leading-snug">
                  {item.name}
                </h4>
                <p className="text-xs text-[#A6B8AC] leading-relaxed">{item.note}</p>
              </div>

              <div className="flex flex-col gap-2">
                {item.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2 rounded-xl border border-[#344A3C] bg-[#131D16] hover:border-[#FACC15]/60 hover:bg-[#19261D] text-[#F5F8F4] text-sm font-bold transition-colors whitespace-nowrap"
                  >
                    <span>
                      {link.label ? `Abrir ferramenta · ${link.label}` : 'Abrir ferramenta'}
                    </span>
                    <ExternalLink className="w-4 h-4 text-[#FACC15] shrink-0" />
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
