import { PROTECTED_DATE } from '../data/seed';
import { loadSavedTools } from './savedTools';
import { formatPtDate } from './storage';
import type { AppState, ScheduleSlot } from '../types';

const STEP_NAMES: Record<number, string> = {
  1: 'Tema',
  2: 'Roteiro',
  3: 'Cenas e Google Flow',
  4: 'Capa padrão Tesla',
  5: 'Publicar e SEO',
  6: 'Agenda e métricas',
};

const GITHUB_REPO = 'hphevert-alt/legiao-studio';
const MAX_URL_BODY_CHARS = 5800;

function formatLabel(format: AppState['draft']['format']): string {
  if (format === 'long') return 'Vídeo Longo horizontal 16:9';
  if (format === 'reel') return 'Reel Instagram vertical 9:16';
  return 'Short YouTube vertical 9:16';
}

function durationLabel(draft: AppState['draft']): string {
  if (draft.format === 'long') return '8 a 10 minutos (em capítulos)';
  if (draft.format === 'reel') return '60 a 90 segundos';
  return draft.shortDuration === '3min' ? 'Até 3 minutos' : '60 segundos';
}

function audienceLabel(channel: AppState['draft']['channel']): string {
  if (channel === 'instagram') {
    return 'Instagram — política, bolso e família (CTA: segue e compartilhe para mais conteúdos como este)';
  }
  return 'YouTube — mistérios, tecnologia e inventores (CTA: inscreva-se, nunca "seguir")';
}

function findMatchingScheduleSlots(state: AppState): ScheduleSlot[] {
  const themeLower = state.draft.theme.trim().toLowerCase();
  const matching = themeLower
    ? state.schedule.filter((s) => s.title.toLowerCase().includes(themeLower))
    : [];
  if (matching.length > 0) return matching;
  return state.schedule
    .filter((s) => s.status !== 'postado')
    .sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`))
    .slice(0, 3);
}

export function buildMuseSummary(state: AppState): string {
  const { draft, flowCredits } = state;
  const stepName = STEP_NAMES[draft.currentStep] || 'Tema';
  const remainingCredits = Math.max(0, flowCredits.dailyLimit - flowCredits.usedToday);
  const matchingSlots = findMatchingScheduleSlots(state);

  const lines: string[] = [
    '# LEGIÃO STUDIO — ENVIAR PARA O MUSE',
    '',
    '## Resumo da produção atual',
    `- **Tema escolhido:** ${draft.theme || '(não definido)'}`,
    `- **Canal / Público:** ${audienceLabel(draft.channel)}`,
    `- **Categoria:** ${draft.category || '—'}`,
    `- **Formato:** ${formatLabel(draft.format)}`,
    `- **Duração:** ${durationLabel(draft)}`,
    `- **Passo atual:** ${draft.currentStep} de 6 (${stepName})`,
    `- **Créditos Google Flow hoje:** ${flowCredits.usedToday}/${flowCredits.dailyLimit} usados (${remainingCredits} livres)`,
    `- **Lembrete:** Editor de áudio/vídeo é o Muse (fora do app). IA faz ~95%; Hevert aprova e gera cenas no Flow.`,
    '',
  ];

  // Roteiro
  lines.push('## Roteiro');
  if (draft.script) {
    lines.push(`- **Gancho (0–2s):** ${draft.script.hook2s}`);
    lines.push(`- **Direção de voz:** ${draft.script.voiceDirection}`);
    if (draft.script.bodySections.length > 0) {
      lines.push('');
      for (const sec of draft.script.bodySections) {
        lines.push(`### ${sec.title} (${sec.timecode})`);
        lines.push(sec.narration);
        lines.push('');
      }
    }
    lines.push(`- **Cereja do bolo (final):** ${draft.script.cherryOnTop}`);
    lines.push(`- **CTA:** ${draft.script.cta}`);
  } else {
    lines.push('(Roteiro ainda não gerado — gerar no Passo 2 ou pedir ao Muse.)');
  }
  lines.push('');

  // Prompts Google Flow
  lines.push('## Cenas e prompts Google Flow');
  if (draft.scenes.length > 0) {
    lines.push(`- **Âncora de continuidade:** ${draft.characterAnchor}`);
    lines.push('');
    for (const scene of draft.scenes) {
      lines.push(
        `### ${scene.label} (${scene.timecode}) — ${scene.generatedInFlow ? 'Já gerada no Flow' : 'Pendente'} · ${scene.creditsCost} créd.`
      );
      lines.push(`- **Fala (1.25x):** ${scene.voiceLine}`);
      lines.push(`- **Emoção / Pausa:** ${scene.emotion} | ${scene.pauseCue}`);
      lines.push(`- **Prompt Flow:** ${scene.flowPrompt}`);
      lines.push('');
    }
  } else {
    lines.push('(Prompts Flow ainda não gerados — gerar no Passo 3.)');
    lines.push('');
  }

  // Capa
  lines.push('## Capa (Padrão oficial de capa)');
  lines.push(`- **Orientação:** ${draft.cover.orientation === 'horizontal' ? 'Horizontal 16:9' : 'Vertical 9:16'}`);
  lines.push(`- **Linha 1 (branco-prata 3D itálico):** ${draft.cover.line1White || '—'}`);
  lines.push(`- **Linha 2 (amarelo 3D itálico):** ${draft.cover.line2Yellow || '—'}`);
  lines.push(`- **Subtítulo:** ${draft.cover.subtitle || '—'}`);
  lines.push(`- **Selo do tema:** ${draft.cover.showAccentBadge && draft.cover.accentLabel ? draft.cover.accentLabel : '(sem selo)'}`);
  lines.push(`- **Assinatura:** ${draft.cover.signature || '◎ hevert_pereira'}`);
  lines.push('- **Regras fixas:** Texto gigante condensado itálico 3D amarelo e branco-prata com contorno preto forte, raios AZUIS elétricos ao redor das letras (nunca amarelos/verdes), personagem de perfil sem olhar para a câmera, mudando SOMENTE imagens e título do tema.');
  if (draft.cover.checklist) {
    const okCount = Object.values(draft.cover.checklist).filter(Boolean).length;
    lines.push(`- **Checklist de capa:** ${okCount}/6 itens verificados`);
  }
  lines.push('');

  // Publicar / SEO
  lines.push('## Título, descrição e publicação');
  if (draft.publish) {
    const checkedCount = Object.values(draft.publish.checklist).filter(Boolean).length;
    lines.push(`- **Título SEO:** ${draft.publish.seoTitle}`);
    lines.push(`- **Hashtags:** ${draft.publish.hashtags.join(' ')}`);
    lines.push(`- **Comentário fixado:** ${draft.publish.pinnedComment}`);
    lines.push(`- **Checklist de Hevert:** ${checkedCount}/7 itens marcados`);
    lines.push('');
    lines.push('**Descrição:**');
    lines.push(draft.publish.description);
  } else {
    lines.push('(Pacote de publicação e SEO ainda não gerado — gerar no Passo 5.)');
  }
  lines.push('');

  // Agenda
  lines.push('## Agenda escolhida');
  if (matchingSlots.length > 0) {
    for (const slot of matchingSlots) {
      const protectedTag = slot.date === PROTECTED_DATE ? ' [DATA PROTEGIDA]' : '';
      lines.push(
        `- ${formatPtDate(slot.date)} às ${slot.time} — ${slot.title} (${slot.channel === 'youtube' ? 'YouTube' : 'Instagram'} · ${slot.status})${protectedTag}`
      );
    }
  } else {
    lines.push('(Nenhum horário agendado ainda.)');
  }
  lines.push(
    '- Regra Instagram fixa: política/bolso/família, Reels seg/qua/sex 18h (Brasil Tem Saída), Stories TODOS OS DIAS inclusive fim de semana (enquete/pergunta, bastidor, recorte do reel, bolso do dia; produto Shopee SÓ dias de post seg/qua/sex).'
  );
  lines.push(
    '- Regra YouTube fixa: tecnologia/mistério/inventores separado (Cuba fica no Instagram). 30/12 tudo POSTADO: IG Cuba manhã (118 views / 4 curt.), YT Santos Dumont 12h30 (24 / 2 / 3), IG biometria Bolsa/BPC 18h (5), YT longo Hutchison 19h30 (2 / 1 / 0).'
  );
  lines.push(
    '- Agenda atual (qui 31/12/2026, programados — NÃO duplicar): 12h30 YT Short teste de continuidade do deserto · 17h45 IG story de apoio · 18h00 IG reel ministros. Sex 01/01 feriado e sáb/dom 02–03/01: rotina encerrada em silêncio / sem publicação de rotina. Seg 04/01: 12h30 preparação reel Shopee (teste de marcação) + 19h30 YT longo completo 16:9 Muse no celular. Próximo Short candidato: Leonardo da Vinci e o voo (seg 04/01, horário a confirmar por Hevert — NÃO agendado).'
  );
  lines.push(
    `- Métricas reais (Base de 31/12/2026 manhã): YouTube @LegiãoOficial_Hevert ${state.youtubeChannelStats?.subscribers ?? 31} inscritos / ${state.youtubeChannelStats?.videosCount ?? 16} vídeos (~3,7 mil views públicas visíveis; Grebennikov 1,4 mil, Tesla 1,3 mil, dobra 686, Santos Dumont 24, Hutchison 2). Instagram @hevert_pereira ${state.instagramFollowers.toLocaleString('pt-BR')} seguidores / ${(state.instagramFollowing ?? 1039).toLocaleString('pt-BR')} seguindo / ${state.instagramPostsCount ?? 356} posts (Cuba/ONU 29/12: 311, Cuba 30/12 manhã: 118, biometria 30/12: 5, Brasil Tem Saída ep.0: 2).`
  );
  lines.push(
    '- Regra Afiliados fixa (constância > viral): Shopee/Achadinhos constantes; story de produto todo seg/qua/sex após Reel 18h (autorizado sem aprovação prévia, avisar depois); produto bolso/família 2–3x/sem nos stories sem forçar em post político; vitrine bio 32 produtos; girar sem repetir o último; preço/estoque conferido no dia; foto real fiel; aviso afiliado; CTA: TOCA NO LINK; acompanhar cliques/vendas/comissão.'
  );
  lines.push('');
  lines.push('## Narrador único — regra permanente');
  lines.push('- Usar SEMPRE exatamente essa mesma voz masculina pt-BR do Short da dobra espaço-tempo (https://youtube.com/shorts/HTLfc2aVrtY) em TODOS os vídeos — Instagram, YouTube, stories e afiliados.');
  lines.push('- NUNCA usar voz feminina e NUNCA trocar de narrador/voz entre vídeos.');
  lines.push('- Antes de publicar, conferir OUVINDO a referência oficial pelo link: https://youtube.com/shorts/HTLfc2aVrtY');
  lines.push('- Se a voz gerada estiver diferente da referência, NÃO publicar e REFAZER até ficar igual.');
  lines.push('');
  lines.push('## Ferramentas de vídeo grátis — Teste real em 27/12/2026');
  lines.push('- **PRINCIPAL / DESTAQUE — Google Flow:** 50 créditos/dia, renova diariamente (https://labs.google/flow)');
  lines.push("- **TESTADO E APROVADO (27/12) — Adobe Firefly:** gerou e baixou grátis 8s em 720p, sem marca d'água visível. Ressalva: saiu HORIZONTAL (não vertical) — conferir formato/recortar para Reels/Shorts (https://firefly.adobe.com/)");
  lines.push('- **Testado em 27/12 — NÃO USAR / não recomendado no momento:**');
  lines.push('  - Dreamina — saldo 0 / paywall no teste.');
  lines.push('  - Kling — créditos insuficientes no teste.');
  lines.push('  - Luma — erro 504 no teste.');
  lines.push('- **NÃO TESTADO — pulado em 27/12:** Runway (pulado) e Hailuo (pulado) — não comprovadas nem recomendadas.');
  lines.push('- **GitHub / open source (ilimitado só com GPU própria — NÃO roda no celular nem no site estático):** Wan 2.2, HunyuanVideo 1.5 e LTX-2 via ComfyUI.');
  lines.push("- *Aviso:* Confira o limite no dia, a marca d'água e se o uso comercial é permitido antes de publicar — planos grátis mudam sem aviso.");
  lines.push('');

  const savedTools = loadSavedTools();
  lines.push('## Ferramentas salvas (localStorage deste aparelho)');
  if (savedTools.length > 0) {
    for (const tool of savedTools) {
      lines.push(
        `- **${tool.nome}** [${tool.status}] — ${tool.url} | Categoria: ${tool.categoria || '—'} | Limite: ${tool.limite || '—'} | Obs.: ${tool.observacao || '—'}`
      );
    }
  } else {
    lines.push('(Nenhuma ferramenta salva no aparelho.)');
  }
  lines.push('');
  lines.push('---');
  lines.push('Enviado do Legião Studio (Hevert Pereira · Legião Oficial).');

  return lines.join('\n');
}

export function buildGithubIssueUrl(
  theme: string,
  summary: string
): { url: string; truncated: boolean } {
  const titleText = `[Muse] Produção: ${theme.trim() || 'Nova produção Legião Studio'}`;
  let bodyText = summary;
  let truncated = false;

  if (bodyText.length > MAX_URL_BODY_CHARS) {
    bodyText =
      summary.slice(0, MAX_URL_BODY_CHARS) +
      '\n\n---\n*(Resumo encurtado para caber na URL do GitHub. Toque em "Copiar resumo" no Legião Studio e cole o texto completo aqui se precisar.)*';
    truncated = true;
  }

  const params = new URLSearchParams({
    title: titleText,
    body: bodyText,
  });

  return {
    url: `https://github.com/${GITHUB_REPO}/issues/new?${params.toString()}`,
    truncated,
  };
}
