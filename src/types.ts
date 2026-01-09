
export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN', // 1级管理员：全权限
  MANAGER = 'MANAGER',        // 2级管理员：资产管理
  USER = 'USER'               // 普通用户：仅创作分析
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  avatar?: string;
}

export enum Brand {
  LITTLE_SWAN = '小天鹅',
  MIDEA = '美的',
  TOSHIBA = '东芝',
  COLMO = 'COLMO'
}

export enum Category {
  WASHING_MACHINE = '洗衣机',
  CLEANING = '清洁类目',
  DRYER = '烘干机',
  FLOOR_SCRUBBER = '洗地机'
}

export enum CreatorType {
  NEWS_MEDIA = '新闻媒体',
  INFLUENCER = '达人/KOL',
  ORDINARY_USER = '素人用户',
  BRAND_OFFICIAL = '品牌方'
}

export interface Product {
  id: string;
  brand: Brand;
  category: Category;
  series: string;
  model: string;
  nicknames: string[]; // 产品可选昵称列表，如“小蓝鲸”、“大白鲸”
  // Added optional nickname to allow tracking the single selected nickname for AI script generation
  nickname?: string;
  features: string[];
  painPoints: string[];
  targetAudience: string[];
  sellingPoints: string;
}

export interface GroundingSource {
  title?: string;
  uri?: string;
}

export type ContentType = 'video' | 'graphic';

export interface DNAStep {
  timestamp: string; // e.g., "00-03s"
  duration: number;
  visualLanguage: string; // 视听语言：运镜、构图、景别
  infoDensity: 'Low' | 'Medium' | 'High'; // 信息密度
  impactReason?: string; // 高信息密度/高冲击力的原因分析
  audioContent: string; // 关键音频/BGM变化
  overlayText?: string; // 包装花字内容
  overlayRole?: string; // 花字特定作用分析
}

export interface ViralTopic {
  id: string;
  rank: number;
  type: ContentType;
  title: string;
  previewUrl: string;
  categoryLabel: string;
  metrics: {
    likes: string;
    exposure: string;
    engagementRate: string;
    bounceRate: string;
  };
  analysis: {
    scriptStructure: string;
    visualKey: string;
    hookDescription: string;
    conversionLogic: string;
    bgmSuggestion: string;
    recommendedContext?: {
      season: string;
      weather: string;
      scenario: string;
      reasoning: string;
    };
    dnaSteps: DNAStep[]; // 细化到秒的视听语言拆解
  };
  tags: string[];
}

export interface HotListItem {
  id: string;
  rank: number;
  platform: 'Douyin' | 'XHS' | 'Weibo' | 'VideoAccount' | 'Kuaishou' | 'Bilibili';
  title: string;
  hotScore: string;
  description: string;
  creatorType: CreatorType;
  jackingStrategy: {
    wide: string; // 泛召回方案：如何蹭热点
    deep: string; // 精准转化：如何植入产品
    riskMitigation: string; // 舆情风险规避
    situationalContext?: string; // 自动匹配的环境/习惯背景
  };
}

export interface TrendAnalysis {
  videoUrl?: string;
  scriptStructure: string;
  infoDensity: number;
  first3sHookScore: number;
  keyVisuals: string[];
  musicStyle: string;
  conversionStrategy: string;
  hotTags: string[];
  recommendedContext?: {
    season: string;
    weather: string;
    scenario: string;
    reasoning: string;
  };
  sources?: GroundingSource[];
}

export interface ScriptOutput {
  title: string;
  platform: 'Douyin' | 'XHS';
  hook: string;
  body: Array<{
    duration: number; // Duration in seconds
    scene: string;
    audio: string;
    visual: string;
    overlay: string;
  }>;
  caption: string;
  tags: string[];
  recommendedMusic: string;
}

export type ViewState = 'dashboard' | 'products' | 'analysis' | 'generator' | 'users' | 'hotlist';
