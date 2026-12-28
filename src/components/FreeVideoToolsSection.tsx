import { AlertTriangle, Cpu, ExternalLink, Film, Star } from 'lucide-react';

interface VideoToolItem {
  id: string;
  name: string;
  limit: string;
  url: string;
  featured?: boolean;
}

interface OpenSourceToolItem {
  id: string;
  name: string;
  links: { label?: string; url: string }[];
  note: string;
}

const FREE_VIDEO_TOOLS: VideoToolItem[] = [
  {
    id: 'google-flow',
    name: 'Google Flow',
    limit: '50 créditos/dia, renova diariamente',
    url: 'https://labs.google/flow',
    featured: true,
  },
  {
    id: 'dreamina',
    name: 'Dreamina',
    limit: 'créditos diários variáveis, com marca',
    url: 'https://dreamina.capcut.com/',
  },
  {
    id: 'kling',
    name: 'Kling',
    limit: "créditos grátis, com marca d'água",
    url: 'https://klingai.com/',
  },
  {
    id: 'luma',
    name: 'Luma',
    limit: 'créditos diários, com marca',
    url: 'https://lumalabs.ai/dream-machine',
  },
  {
    id: 'adobe-firefly',
    name: 'Adobe Firefly',
    limit: 'gerações diárias limitadas',
    url: 'https://firefly.adobe.com/',
  },
  {
    id: 'runway',
    name: 'Runway',
    limit: '125 créditos uma vez só (não renova)',
    url: 'https://runwayml.com/',
  },
  {
    id: 'hailuo',
    name: 'Hailuo',
    limit: 'pacote de boas-vindas que expira',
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
  const featuredTool = FREE_VIDEO_TOOLS[0];
  const otherTools = FREE_VIDEO_TOOLS.slice(1);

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

        <span className="text-xs font-bold text-[#FACC15] whitespace-nowrap">
          Regra fixa · custo zero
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

      {/* Featured Principal Tool: Google Flow */}
      <article className="rounded-2xl border-2 border-[#FACC15]/60 bg-gradient-to-br from-[#17261B] via-[#101912] to-[#17160C] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_14px_32px_-16px_rgba(250,204,21,0.35)]">
        <div className="space-y-1.5 min-w-0">
          <div className="inline-flex items-center gap-1.5 text-xs font-black tracking-wide text-[#FACC15] uppercase">
            <Star className="w-4 h-4 fill-[#FACC15] shrink-0" />
            <span>Principal / Destaque</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-[#F5F8F4] leading-tight">
            {featuredTool.name}
          </h3>
          <p className="text-sm sm:text-base font-semibold text-[#86EFAC] leading-snug">
            {featuredTool.limit}
          </p>
        </div>

        <a
          href={featuredTool.url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary-glow inline-flex items-center justify-center gap-2 min-h-[52px] px-6 py-3 rounded-2xl text-base font-black whitespace-nowrap shrink-0"
        >
          <span>Abrir ferramenta</span>
          <ExternalLink className="w-4 h-4 shrink-0" />
        </a>
      </article>

      {/* Other free-tier tools grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {otherTools.map((tool) => (
          <article
            key={tool.id}
            className="rounded-2xl border border-white/10 bg-white/[0.03] hover:border-[#22C55E]/40 transition-colors p-4 flex flex-col justify-between gap-4"
          >
            <div className="space-y-1">
              <h3 className="text-base sm:text-lg font-black text-[#F5F8F4] leading-snug">
                {tool.name}
              </h3>
              <p className="text-xs sm:text-sm text-[#C6D4CA] leading-relaxed">
                {tool.limit}
              </p>
            </div>

            <a
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2.5 rounded-xl border border-[#22C55E]/50 bg-[#122016] hover:bg-[#19301F] text-[#F5F8F4] text-sm font-bold transition-colors whitespace-nowrap"
            >
              <span>Abrir ferramenta</span>
              <ExternalLink className="w-4 h-4 text-[#86EFAC] shrink-0" />
            </a>
          </article>
        ))}
      </div>

      {/* Separate Open Source Subsection */}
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
