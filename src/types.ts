export type Channel = 'youtube' | 'instagram';

export type VideoFormat = 'short' | 'reel' | 'long';

export type ShortDuration = '60s' | '3min';

export type TabId = 'inicio' | 'criar' | 'radar' | 'agenda' | 'metricas';

export interface IdeaItem {
  id: string;
  rank: number;
  title: string;
  channel: Channel;
  category: string;
  defaultFormat: VideoFormat;
  angle: string;
  status: 'fila' | 'em_producao' | 'postado';
  coverKey?: CoverBgKey;
}

export interface ScriptSection {
  id: string;
  title: string;
  timecode: string;
  narration: string;
}

export interface ScriptData {
  hook2s: string;
  bodySections: ScriptSection[];
  cherryOnTop: string;
  cta: string;
  voiceDirection: string;
  source: 'local' | 'ia';
}

export interface SceneItem {
  id: string;
  index: number;
  label: string;
  timecode: string;
  emotion: string;
  pauseCue: string;
  voiceLine: string;
  flowPrompt: string;
  creditsCost: number;
  generatedInFlow: boolean;
}

export type CoverBgKey = 'tesla' | 'warp' | 'brasil' | 'studio' | 'obsidian';

export interface CoverChecklist {
  legibleOnMobile: boolean;
  noSpellingErrors: boolean;
  blueElectricRays: boolean;
  profileNoEyeContact: boolean;
  signatureVisible: boolean;
  firstVideoFrame: boolean;
}

export interface CoverData {
  line1White: string;
  line2Yellow: string;
  subtitle: string;
  signature: string;
  bgKey: CoverBgKey;
  orientation: 'vertical' | 'horizontal';
  showAccentBadge: boolean;
  accentLabel: string;
  checklist?: CoverChecklist;
}

export interface TranslationItem {
  code: string;
  language: string;
  title: string;
  description: string;
}

export interface ApprovalChecklist {
  hookStrong: boolean;
  ctaCorrect: boolean;
  museEdited: boolean;
  flowRulesChecked: boolean;
  coverTeslaReady: boolean;
  seoAndPinnedReady: boolean;
  hevertFinalOk: boolean;
}

export interface PublishData {
  seoTitle: string;
  description: string;
  hashtags: string[];
  pinnedComment: string;
  translations: TranslationItem[];
  checklist: ApprovalChecklist;
}

export interface WizardDraft {
  id: string;
  currentStep: number;
  selectedIdeaId: string | null;
  theme: string;
  channel: Channel;
  category: string;
  format: VideoFormat;
  shortDuration: ShortDuration;
  characterAnchor: string;
  script: ScriptData | null;
  scenes: SceneItem[];
  creditsPerScene: number;
  cover: CoverData;
  publish: PublishData | null;
  scheduledDate?: string;
  scheduledTime?: string;
  updatedAt: string;
}

export interface ScheduleSlot {
  id: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  channel: Channel;
  format: VideoFormat;
  title: string;
  status: 'planejado' | 'agendado' | 'em_edicao_muse' | 'aprovado' | 'postado';
  protectedNote?: string;
  notes?: string;
}

export interface MetricEntry {
  id: string;
  title: string;
  channel: Channel;
  format: VideoFormat;
  publishedLabel: string;
  checkpoint: '1h' | '24h' | 'consolidado';
  views1h: number | null;
  views24h: number | null;
  viewsTotal: number | null;
  likes: number | null;
  comments: number | null;
  subscribersGained: number | null;
  growing: boolean;
  notes: string;
  recordedAt: string;
}

export interface FlowCreditState {
  date: string; // YYYY-MM-DD
  dailyLimit: number;
  usedToday: number;
}

export interface AffiliateStats {
  showcaseCount: number;
  clicks: number;
  sales: number;
  commission: number;
  lastProduct: string;
}

export interface YoutubeChannelStats {
  subscribers: number;
  videosCount: number;
  updatedAt: string;
}

export interface AppState {
  seedVersion?: number;
  ideas: IdeaItem[];
  schedule: ScheduleSlot[];
  metrics: MetricEntry[];
  instagramFollowers: number;
  instagramFollowing?: number;
  instagramPostsCount?: number;
  youtubeChannelStats?: YoutubeChannelStats;
  flowCredits: FlowCreditState;
  draft: WizardDraft;
  dailyStoriesDone?: Record<string, boolean>;
  affiliateStats?: AffiliateStats;
  lastSavedAt: string;
}
