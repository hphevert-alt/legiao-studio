import { CheckCircle2, MousePointerClick, Repeat2, ShoppingBag } from 'lucide-react';
import type { AffiliateStats } from '../types';

const RULES = [
  'Story de produto todo dia de post (seg/qua/sex) após o Reel das 18h — já autorizado sem aprovação prévia (avisar depois).',
  'Story diário de engajamento pode trazer produto do bolso/família 2–3x/semana, sem forçar em post político.',
  'Link na bio com vitrine de 32 produtos Shopee / Achadinhos.',
  'Girar produtos sem repetir o último divulgado.',
  'Preço e estoque conferidos no próprio dia.',
  'Foto real fiel ao produto anunciado.',
  'Aviso de link de afiliado sempre visível.',
  'CTA direto: TOCA NO LINK.',
];

interface AffiliatesSectionProps {
  stats?: AffiliateStats;
  compact?: boolean;
}

export function AffiliatesSection({ stats, compact = false }: AffiliatesSectionProps) {
  const showcaseCount = stats?.showcaseCount ?? 32;
  const clicks = stats?.clicks ?? 0;
  const sales = stats?.sales ?? 0;
  const commission = stats?.commission ?? 0;
  const lastProduct = stats?.lastProduct?.trim();

  return (
    <section
      className={`glass-card rounded-3xl border border-[#FACC15]/35 ${
        compact ? 'p-5' : 'p-6 sm:p-7'
      } space-y-5`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[#FACC15]">
            <ShoppingBag className="w-5 h-5 shrink-0" />
            <h2 className="text-lg sm:text-xl font-black text-[#F5F8F4]">
              Afiliados: constância que vende
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#B7C7BC] leading-relaxed">
            Shopee / Achadinhos constantes para converter em vendas. <strong className="text-[#FACC15]">Meta: constância &gt; viral.</strong>
          </p>
        </div>

        <span className="text-xs font-bold text-[#86EFAC] whitespace-nowrap">
          Regra fixa · não esquecer
        </span>
      </div>

      {/* Quick status strip: showcase + metrics + last product */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-2xl border border-[#FACC15]/25 bg-[#15150D]/80 p-3.5 space-y-0.5">
          <p className="text-[11px] font-medium text-[#A6B8AC]">Vitrine na bio</p>
          <p className="text-xl font-black text-[#FACC15] tabular-nums tracking-normal">
            {showcaseCount}{' '}produtos
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-3.5 space-y-0.5">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#A6B8AC]">
            <MousePointerClick className="w-3.5 h-3.5 text-[#86EFAC]" />
            <span>Cliques</span>
          </div>
          <p className="text-xl font-black text-[#F5F8F4] tabular-nums">{clicks.toLocaleString('pt-BR')}</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-3.5 space-y-0.5">
          <p className="text-[11px] font-medium text-[#A6B8AC]">Vendas</p>
          <p className="text-xl font-black text-[#86EFAC] tabular-nums">{sales.toLocaleString('pt-BR')}</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-3.5 space-y-0.5">
          <p className="text-[11px] font-medium text-[#A6B8AC]">Comissão</p>
          <p className="text-xl font-black text-[#FACC15] tabular-nums">
            R$ {commission.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>
      </div>

      {/* Fixed operational rules */}
      <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-sm text-[#E2ECE5] leading-snug pt-1 border-t border-white/[0.08]">
        {RULES.map((rule) => (
          <li key={rule} className="flex items-start gap-2 pt-1">
            <CheckCircle2 className="w-4 h-4 text-[#FACC15] shrink-0 mt-0.5" />
            <span>{rule}</span>
          </li>
        ))}
      </ul>

      {/* Rotation reminder */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/[0.08] text-xs sm:text-sm">
        <div className="flex items-center gap-2 text-[#C6D4CA]">
          <Repeat2 className="w-4 h-4 text-[#86EFAC] shrink-0" />
          <span>
            Último produto divulgado:{' '}
            <strong className="text-[#F5F8F4]">{lastProduct || 'nenhum registrado ainda'}</strong>
          </span>
        </div>
        <span className="font-mono text-xs font-black text-[#FACC15]">CTA: TOCA NO LINK</span>
      </div>
    </section>
  );
}
