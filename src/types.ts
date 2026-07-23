export type AspectRatio = '1:1' | '3:4' | '4:3' | '16:9';

export interface HeadshotStyle {
  id: string;
  name: string;
  category: 'corporate' | 'tech' | 'creative' | 'executive' | 'healthcare' | 'legal';
  description: string;
  backdropPrompt: string;
  recommendedOutfit: string;
  previewBg: string; // CSS background style or color gradient for visual representation
  iconName: string;
  tags: string[];
}

export interface OutfitOption {
  id: string;
  name: string;
  description: string;
  promptSnippet: string;
  category: 'formal' | 'business_casual' | 'creative' | 'specialized';
  colorVariants: string[];
}

export interface LightingOption {
  id: string;
  name: string;
  description: string;
  promptSnippet: string;
}

export interface ExpressionOption {
  id: string;
  name: string;
  description: string;
  promptSnippet: string;
}

export interface QualityMetric {
  label: string;
  score: number; // 0 to 100
  description: string;
}

export interface CustomAdjustments {
  outfitId: string;
  outfitColor: string;
  lightingId: string;
  expressionId: string;
  blurDepth: 'subtle' | 'medium' | 'deep';
  aspectRatio: AspectRatio;
  customPrompt: string;
  smartUpscale?: boolean;
  removeBackground?: boolean;
  retouchIntensity?: 'none' | 'subtle' | 'balanced' | 'studio_high';
}

export interface HeadshotRequest {
  selfieBase64: string;
  styleId: string;
  adjustments: CustomAdjustments;
}

export interface HeadshotResult {
  id: string;
  imageUrl: string;
  originalSelfieUrl: string;
  styleName: string;
  styleId: string;
  promptUsed: string;
  timestamp: number;
  adjustments: CustomAdjustments;
  aspectRatio: AspectRatio;
  isFavorite?: boolean;
}

export interface SampleSelfie {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  gender: string;
}

export interface ProfessionalArchetype {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  styleId: string;
  outfitId: string;
  outfitColor: string;
  lightingId: string;
  expressionId: string;
  retouchIntensity: 'none' | 'subtle' | 'balanced' | 'studio_high';
  iconName: string;
  badge: string;
}
