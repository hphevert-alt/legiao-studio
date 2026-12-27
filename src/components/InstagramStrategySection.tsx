import { CalendarClock, MessageSquareHeart, ShoppingBag, Split } from 'lucide-react';

const STORY_FORMATS = [
  { label: 'Enquete / pergunta', detail: 'Abrir conversa rápida sobre o dia a dia' },
  { label: 'Bastidor', detail: 'Mostrar produção real do canal e rotina' },
  { label: 'Recorte do reel', detail: 'Reforçar trecho forte dos Reels seg/qua/sex' },
  { label: 'Bolso do dia', detail: 'Preço, imposto, conta ou dica prática da família' },
  { label: 'Produto Shopee', detail: 'SOMENTE em dias de post (seg / qua / sex)' },
];

interface InstagramStrategySectionProps {
  compact?: boolean;
}

export function InstagramStrategySection({ compact = false }: InstagramStrategySectionProps) {
  return (
    <section
      className={`glass-card rounded-3xl border border-[#22C55E]/35 ${
        compact ? 'p-5' : 'p-6 sm:p-7'
      } space-y-5`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[#86EFAC]">
            <MessageSquareHeart className="w-5 h-5 shrink-0" />
            <h2 className="text-lg sm:text-xl font-black text-[#F5F8F4]">
              Instagram: política + stories diários
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#B7C7BC] leading-relaxed">
            Regra fixa: Instagram é <strong className="text-white">política, bolso e família</strong> (modo que dava certo).
          </p>
        </div>

        <span className="text-xs font-bold text-[#FACC15] whitespace-nowrap">
          Regra fixa · não esquecer
        </span>
      </div>

      {/* Separation rule: Reels vs YouTube */}
      <div className="grid sm:grid-cols-2 gap-3">
        <div className="rounded-2xl border border-[#22C55E]/25 bg-[#0C1710]/80 p-4 space-y-1.5">
          <div className="flex items-center gap-2 text-[#86EFAC] text-xs font-bold">
            <CalendarClock className="w-4 h-4 shrink-0" />
            <span>Reels Instagram</span>
          </div>
          <p className="text-sm sm:text-base font-bold text-[#F5F8F4]">
            Seg / qua / sex às 18h — Brasil Tem Saída
          </p>
          <p className="text-xs text-[#A6B8AC] leading-relaxed">
            Estreia segunda 28/12/2026 protegida. Nunca duplicar Reel no mesmo dia.
          </p>
        </div>

        <div className="rounded-2xl border border-[#FACC15]/25 bg-[#15160D]/80 p-4 space-y-1.5">
          <div className="flex items-center gap-2 text-[#FACC15] text-xs font-bold">
            <Split className="w-4 h-4 shrink-0" />
            <span>YouTube separado</span>
          </div>
          <p className="text-sm sm:text-base font-bold text-[#F5F8F4]">
            Tecnologia, mistérios e inventores
          </p>
          <p className="text-xs text-[#A6B8AC] leading-relaxed">
            Não misturar pautas. A única ponte entre os canais é assinatura / link.
          </p>
        </div>
      </div>

      {/* Daily stories pillars (every day including weekend) */}
      <div className="space-y-2.5 pt-2 border-t border-white/[0.08]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs sm:text-sm font-bold text-[#C6D4CA]">
            Stories TODOS OS DIAS (inclusive sábado e domingo)
          </p>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FACC15]">
            <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
            <span>Shopee só seg / qua / sex</span>
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {STORY_FORMATS.map((item) => {
            const isShopee = item.label === 'Produto Shopee';
            return (
              <div
                key={item.label}
                className={`rounded-2xl border p-3.5 space-y-1 ${
                  isShopee
                    ? 'border-[#FACC15]/35 bg-[#18180E]/80'
                    : 'border-white/10 bg-white/[0.025]'
                }`}
              >
                <p
                  className={`text-xs sm:text-sm font-bold ${
                    isShopee ? 'text-[#FACC15]' : 'text-[#F5F8F4]'
                  }`}
                >
                  {item.label}
                </p>
                <p className="text-xs text-[#A6B8AC] leading-snug">{item.detail}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
