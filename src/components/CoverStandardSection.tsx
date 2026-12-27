import { CheckSquare, ShieldCheck, Square, Zap } from 'lucide-react';
import type { CoverChecklist } from '../types';

export const DEFAULT_COVER_CHECKLIST: CoverChecklist = {
  legibleOnMobile: false,
  noSpellingErrors: false,
  blueElectricRays: true,
  profileNoEyeContact: true,
  signatureVisible: true,
  firstVideoFrame: false,
};

const RULES = [
  'Texto gigante condensado itálico 3D em amarelo e branco-prata com contorno preto forte.',
  'Raios AZUIS elétricos ao redor das letras (nunca amarelos nem verdes).',
  'Personagem de perfil, sem olhar para a câmera.',
  'Assinatura ◎ hevert_pereira visível embaixo.',
  'Selo do tema quando fizer sentido (ex.: PARTE 2, ☢).',
  'Mudar SOMENTE as imagens e o título do tema — manter sempre a mesma identidade.',
];

const APPROVED_REFERENCES = [
  {
    id: 'ref-sol',
    theme: 'Energia solar',
    title: 'Sol é grátis? A conta vem no fio!',
    seal: 'ECONOMIA',
  },
  {
    id: 'ref-tesla',
    theme: 'Tesla parte 2',
    title: 'Os arquivos que sumiram!',
    seal: 'PARTE 2',
  },
  {
    id: 'ref-curie',
    theme: 'Marie Curie',
    title: 'O caderno radioativo!',
    seal: '☢',
  },
];

const CHECKLIST_ITEMS: { key: keyof CoverChecklist; label: string }[] = [
  { key: 'legibleOnMobile', label: 'Texto legível no celular' },
  { key: 'noSpellingErrors', label: 'Sem erro de português / acentos' },
  { key: 'blueElectricRays', label: 'Raios azuis elétricos (nunca amarelos/verdes)' },
  { key: 'profileNoEyeContact', label: 'Personagem de perfil sem olhar para a câmera' },
  { key: 'signatureVisible', label: 'Assinatura ◎ hevert_pereira embaixo' },
  { key: 'firstVideoFrame', label: 'Capa definida como primeiro frame do vídeo' },
];

interface CoverStandardSectionProps {
  checklist: CoverChecklist;
  onToggleChecklist: (key: keyof CoverChecklist) => void;
  compact?: boolean;
}

export function CoverStandardSection({
  checklist,
  onToggleChecklist,
  compact = false,
}: CoverStandardSectionProps) {
  const checkedCount = CHECKLIST_ITEMS.filter((item) => checklist[item.key]).length;

  return (
    <section className={`glass-card rounded-3xl border border-[#38BDF8]/30 ${compact ? 'p-5' : 'p-6 sm:p-7'} space-y-5`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[#38BDF8]">
            <Zap className="w-5 h-5 shrink-0 fill-[#38BDF8]/30" />
            <h2 className="text-lg sm:text-xl font-black text-[#F5F8F4]">
              Padrão oficial de capa
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#B7C7BC] leading-relaxed">
            Regra fixa aplicada em toda geração de capa e kit do Legião Oficial.
          </p>
        </div>

        <span className="font-mono text-xs sm:text-sm font-bold text-[#7DD3FC] tabular-nums">
          {checkedCount}/{CHECKLIST_ITEMS.length} ok
        </span>
      </div>

      {/* Fixed visual rules */}
      <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-[#E2ECE5] leading-snug">
        {RULES.map((rule) => (
          <li key={rule} className="flex items-start gap-2">
            <span className="text-[#38BDF8] font-black shrink-0" aria-hidden="true">
              •
            </span>
            <span>{rule}</span>
          </li>
        ))}
      </ul>

      {/* 3 Approved references */}
      <div className="space-y-2.5 pt-2 border-t border-white/[0.08]">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#FACC15]">
          <ShieldCheck className="w-4 h-4 shrink-0" />
          <span>Referências aprovadas</span>
        </div>
        <div className="grid sm:grid-cols-3 gap-3">
          {APPROVED_REFERENCES.map((ref) => (
            <div
              key={ref.id}
              className="rounded-2xl border border-[#38BDF8]/25 bg-[#080F14]/80 p-3.5 space-y-1"
            >
              <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                <span className="text-[#95A89B] truncate">{ref.theme}</span>
                <span className="text-[#7DD3FC] shrink-0">{ref.seal}</span>
              </div>
              <p className="text-sm font-black italic text-[#FACC15] leading-snug">
                {ref.title}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Cover Checklist */}
      <div className="space-y-2 pt-2 border-t border-white/[0.08]">
        <p className="text-xs sm:text-sm font-bold text-[#C6D4CA]">Checklist obrigatório da capa</p>
        <div className="grid sm:grid-cols-2 gap-1.5">
          {CHECKLIST_ITEMS.map((item) => {
            const checked = Boolean(checklist[item.key]);
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => onToggleChecklist(item.key)}
                className={`min-h-[44px] px-3 py-2 rounded-xl flex items-center gap-2.5 text-left text-xs sm:text-sm transition-colors cursor-pointer ${
                  checked
                    ? 'bg-[#0C202C]/70 text-[#BAE6FD] font-semibold'
                    : 'bg-white/[0.025] text-[#C6D4CA] hover:bg-white/[0.05]'
                }`}
              >
                {checked ? (
                  <CheckSquare className="w-4.5 h-4.5 text-[#38BDF8] shrink-0" />
                ) : (
                  <Square className="w-4.5 h-4.5 text-[#78887D] shrink-0" />
                )}
                <span className="leading-snug">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
