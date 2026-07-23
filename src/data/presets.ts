import { HeadshotStyle, OutfitOption, LightingOption, ExpressionOption, SampleSelfie, ProfessionalArchetype } from '../types';

export const HEADSHOT_STYLES: HeadshotStyle[] = [
  {
    id: 'corporate-grey',
    name: 'Corporate Grey Backdrop',
    category: 'corporate',
    description: 'Classic professional studio grey backdrop with balanced soft key lighting. Ideal for corporate websites & LinkedIn.',
    backdropPrompt: 'Clean seamless studio dark grey textured paper backdrop, professional softbox studio key lighting, subtle falloff, crisp optical separation',
    recommendedOutfit: 'Tailored Dark Charcoal Suit Jacket with White Dress Shirt',
    previewBg: 'linear-gradient(135deg, #4a5568 0%, #2d3748 100%)',
    iconName: 'Building2',
    tags: ['LinkedIn', 'Corporate', 'Formal', 'Classic']
  },
  {
    id: 'modern-tech-office',
    name: 'Modern Tech Office',
    category: 'tech',
    description: 'Sleek contemporary tech company office environment with softly blurred glass partitions and warm interior light.',
    backdropPrompt: 'Softly blurred modern tech office background, glass partition walls, subtle ambient architectural lighting, shallow depth of field bokeh',
    recommendedOutfit: 'Navy Smart Blazer over Crewneck Sweater or Oxford Shirt',
    previewBg: 'linear-gradient(135deg, #2b6cb0 0%, #1a365d 100%)',
    iconName: 'Laptop',
    tags: ['Tech', 'Startup', 'Modern', 'Friendly']
  },
  {
    id: 'outdoor-natural',
    name: 'Outdoor Natural Light',
    category: 'creative',
    description: 'Bright sunlit architectural patio with soft green foliage bokeh. Approachable, organic, and energetic.',
    backdropPrompt: 'Sunlit outdoor architectural courtyard background with soft lush greenery bokeh, natural golden fill lighting, crisp focus',
    recommendedOutfit: 'Light Grey Linen Blazer or Tailored Button-Down Shirt',
    previewBg: 'linear-gradient(135deg, #2f855a 0%, #1c4532 100%)',
    iconName: 'Sun',
    tags: ['Natural', 'Approachable', 'Fresh', 'Outdoor']
  },
  {
    id: 'executive-studio',
    name: 'Executive Leadership',
    category: 'executive',
    description: 'Premium dark textured canvas background with dramatic Rembrandt lighting. Exudes authority and confidence.',
    backdropPrompt: 'Luxury executive studio backdrop, deep midnight textured painted canvas, dramatic Rembrandt side key light with warm edge rim',
    recommendedOutfit: 'Dark Navy Wool Suit, Crisp White Collared Shirt & Silk Tie',
    previewBg: 'linear-gradient(135deg, #1a202c 0%, #0d1117 100%)',
    iconName: 'Award',
    tags: ['Executive', 'C-Suite', 'Luxury', 'Authoritative']
  },
  {
    id: 'creative-loft',
    name: 'Creative Loft Studio',
    category: 'creative',
    description: 'Warm exposed brick and large window illumination. Great for designers, marketers, architects, and artists.',
    backdropPrompt: 'Warm industrial brick wall background with soft diffuse natural window light streaming from side, artistic bokeh',
    recommendedOutfit: 'Black Merino Turtleneck or Structured Dark Denim Jacket',
    previewBg: 'linear-gradient(135deg, #c05621 0%, #7b341e 100%)',
    iconName: 'Palette',
    tags: ['Creative', 'Design', 'Warm', 'Artist']
  },
  {
    id: 'medical-healthcare',
    name: 'Medical & Healthcare',
    category: 'healthcare',
    description: 'Crisp, clean, bright hospital or clinic environment. Professional, trustworthy, and compassionate.',
    backdropPrompt: 'Bright clean modern medical center hallway background, softly blurred clinical setting, crisp daylight white balanced lighting',
    recommendedOutfit: 'Clean White Medical Lab Coat or Teal Medical Scrubs',
    previewBg: 'linear-gradient(135deg, #319795 0%, #234e52 100%)',
    iconName: 'Stethoscope',
    tags: ['Doctor', 'Healthcare', 'Clinical', 'Trustworthy']
  },
  {
    id: 'legal-finance',
    name: 'Legal & Finance Library',
    category: 'legal',
    description: 'Warm mahogany wood paneling or classic law library backdrop. Distinguished and commanding.',
    backdropPrompt: 'Polished warm mahogany wood paneled wall background, classic library aesthetic, rich warm key illumination',
    recommendedOutfit: 'Tailored Black or Charcoal Three-Piece Suit with Silk Tie',
    previewBg: 'linear-gradient(135deg, #744210 0%, #442304 100%)',
    iconName: 'Scale',
    tags: ['Legal', 'Finance', 'Distinguished', 'Formal']
  },
  {
    id: 'dark-minimalist',
    name: 'Dark Minimalist Studio',
    category: 'tech',
    description: 'Sleek matte black backdrop with a subtle blue or neutral rim light. Ultra-modern aesthetic.',
    backdropPrompt: 'Matte black studio backdrop with subtle blue cyan edge rim light accent, high contrast, clean minimalist profile',
    recommendedOutfit: 'Sleek Black Blazer or Minimalist Charcoal Dress Shirt',
    previewBg: 'linear-gradient(135deg, #2d3748 0%, #111827 100%)',
    iconName: 'Moon',
    tags: ['Minimalist', 'Modern', 'Sleek', 'Portfolio']
  }
];

export const OUTFIT_OPTIONS: OutfitOption[] = [
  {
    id: 'suit-tie',
    name: 'Suit & Tie',
    description: 'Classic formal business suit with sharp collar and silk tie',
    promptSnippet: 'wearing a sharp tailored business suit jacket, crisp collared dress shirt, and coordinated silk tie',
    category: 'formal',
    colorVariants: ['Navy Blue', 'Charcoal Grey', 'Midnight Black', 'Burgundy']
  },
  {
    id: 'blazer-shirt',
    name: 'Blazer & Dress Shirt',
    description: 'Smart business casual blazer over open-collar dress shirt',
    promptSnippet: 'wearing a modern tailored blazer over a crisp open-collar button-down dress shirt without tie',
    category: 'business_casual',
    colorVariants: ['Navy', 'Grey Houndstooth', 'Black', 'Camel Brown']
  },
  {
    id: 'turtleneck',
    name: 'Merino Turtleneck',
    description: 'Sleek, creative tech-executive style turtleneck sweater',
    promptSnippet: 'wearing a premium fitted merino wool turtleneck sweater with clean neck lines',
    category: 'creative',
    colorVariants: ['Black', 'Charcoal', 'Cream White', 'Navy']
  },
  {
    id: 'white-shirt',
    name: 'Crisp White Dress Shirt',
    description: 'Minimalist clean white button-down shirt without jacket',
    promptSnippet: 'wearing a pristine freshly pressed white cotton dress shirt with top button open',
    category: 'business_casual',
    colorVariants: ['White', 'Light Blue', 'Soft Pink']
  },
  {
    id: 'lab-coat',
    name: 'Medical Lab Coat / Scrubs',
    description: 'Professional white medical lab coat or clinical scrubs',
    promptSnippet: 'wearing a crisp white medical doctor lab coat over professional attire',
    category: 'specialized',
    colorVariants: ['Pure White', 'Teal Scrubs', 'Navy Scrubs']
  }
];

export const LIGHTING_OPTIONS: LightingOption[] = [
  {
    id: 'soft-studio',
    name: 'Soft Studio Diffused',
    description: 'Even, flattering softbox light that minimizes harsh shadows and smooths skin tone.',
    promptSnippet: 'soft diffused large softbox studio key lighting, even skin illumination, gentle shadow falloff'
  },
  {
    id: 'rembrandt',
    name: 'Rembrandt Dramatic',
    description: 'Classic portrait lighting with a characteristic triangle of light on one cheek.',
    promptSnippet: 'dramatic Rembrandt key lighting with distinct cheek highlight, rich contrast and depth'
  },
  {
    id: 'golden-hour',
    name: 'Golden Hour Warmth',
    description: 'Warm, luminous sunlight glow that gives a friendly, inviting ambiance.',
    promptSnippet: 'warm golden hour directional sunlight, radiant skin glow, soft warm ambient fill'
  },
  {
    id: 'crisp-bright',
    name: 'Crisp High-Key Bright',
    description: 'Clean, shadowless commercial lighting for an energetic and modern look.',
    promptSnippet: 'bright high-key commercial lighting, shadow-free crisp facial clarity and vibrant contrast'
  }
];

export const EXPRESSION_OPTIONS: ExpressionOption[] = [
  {
    id: 'warm-smile',
    name: 'Warm & Approachable Smile',
    description: 'Friendly, open smile showing confidence and warmth.',
    promptSnippet: 'gentle warm confident smile with slight eye crinkle, approachable and friendly expression'
  },
  {
    id: 'confident-neutral',
    name: 'Confident Professional Neutral',
    description: 'Poised, focused neutral expression with subtle micro-smile.',
    promptSnippet: 'poised confident professional facial posture, subtle relaxed micro-smile, direct eye contact'
  },
  {
    id: 'authoritative-executive',
    name: 'Authoritative Executive',
    description: 'Serious, strong, determined leadership expression.',
    promptSnippet: 'strong serious executive leadership expression, intense focused gaze, authoritative posture'
  }
];

export const SAMPLE_SELFIES: SampleSelfie[] = [
  {
    id: 'sample-1',
    name: 'Alex (Casual Indoors)',
    description: 'Casual indoor lighting selfie, relaxed smile',
    gender: 'Male / Neutral',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'sample-2',
    name: 'Maya (Natural Light)',
    description: 'Casual outdoor phone selfie, everyday attire',
    gender: 'Female / Neutral',
    imageUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'sample-3',
    name: 'David (Casual T-Shirt)',
    description: 'Casual kitchen selfie in a t-shirt',
    gender: 'Male',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'sample-4',
    name: 'Sophia (Coffee Shop)',
    description: 'Casual selfie taken in a cafe',
    gender: 'Female',
    imageUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=600'
  }
];

export const PROFESSIONAL_ARCHETYPES: ProfessionalArchetype[] = [
  {
    id: 'tech-founder',
    title: 'Tech Founder & CEO',
    subtitle: 'Silicon Valley / Modern Startup Leader',
    description: 'Modern glass office backdrop with a sleek merino turtleneck and softbox studio key lighting.',
    styleId: 'modern-tech-office',
    outfitId: 'turtleneck',
    outfitColor: 'Navy',
    lightingId: 'soft-studio',
    expressionId: 'warm-smile',
    retouchIntensity: 'balanced',
    iconName: 'Rocket',
    badge: 'Popular in Tech'
  },
  {
    id: 'corporate-attorney',
    title: 'Corporate Attorney & Partner',
    subtitle: 'Law Firm & Executive Legal Advisor',
    description: 'Mahogany library backdrop, dark tailored suit & silk tie with dramatic Rembrandt lighting.',
    styleId: 'legal-finance',
    outfitId: 'suit-tie',
    outfitColor: 'Navy Blue',
    lightingId: 'rembrandt',
    expressionId: 'confident-neutral',
    retouchIntensity: 'subtle',
    iconName: 'Scale',
    badge: 'Formal & Legal'
  },
  {
    id: 'creative-director',
    title: 'Creative Director & Designer',
    subtitle: 'Design Agency / Brand Strategist',
    description: 'Industrial brick loft backdrop, textured houndstooth blazer with golden hour warm glow.',
    styleId: 'creative-loft',
    outfitId: 'blazer-shirt',
    outfitColor: 'Grey Houndstooth',
    lightingId: 'golden-hour',
    expressionId: 'warm-smile',
    retouchIntensity: 'subtle',
    iconName: 'Palette',
    badge: 'Design & Arts'
  },
  {
    id: 'medical-specialist',
    title: 'Medical Specialist & Doctor',
    subtitle: 'Clinical Practice & Healthcare Executive',
    description: 'Clean medical center backdrop, pristine white lab coat or scrubs with high-key lighting.',
    styleId: 'medical-healthcare',
    outfitId: 'lab-coat',
    outfitColor: 'Pure White',
    lightingId: 'crisp-bright',
    expressionId: 'warm-smile',
    retouchIntensity: 'balanced',
    iconName: 'Stethoscope',
    badge: 'Healthcare & Care'
  },
  {
    id: 'c-suite-executive',
    title: 'C-Suite Board Member',
    subtitle: 'Fortune 500 Executive & Managing Director',
    description: 'Deep textured midnight canvas backdrop, tailored black suit with executive high-key polish.',
    styleId: 'executive-studio',
    outfitId: 'suit-tie',
    outfitColor: 'Midnight Black',
    lightingId: 'rembrandt',
    expressionId: 'authoritative-executive',
    retouchIntensity: 'studio_high',
    iconName: 'Award',
    badge: 'Boardroom & VC'
  },
  {
    id: 'financial-consultant',
    title: 'Financial Consultant & Advisor',
    subtitle: 'Investment Banking & Private Equity',
    description: 'Classic studio grey paper backdrop, tailored navy blazer over crisp dress shirt.',
    styleId: 'corporate-grey',
    outfitId: 'blazer-shirt',
    outfitColor: 'Navy',
    lightingId: 'soft-studio',
    expressionId: 'warm-smile',
    retouchIntensity: 'balanced',
    iconName: 'TrendingUp',
    badge: 'LinkedIn Top Pick'
  }
];

