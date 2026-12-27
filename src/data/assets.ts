import { AssetManifestEntry, CharacterId, ExpressionKey, PortraitVariant } from '../game/types';

export const ASSET_MANIFEST: AssetManifestEntry[] = [
  {
    id: 'sheet_avi',
    filename: 'file_00000000f4fc92a7926fdf57f1589727_b734ef12.png',
    path: '/assets/aistudio/file_00000000f4fc92a7926fdf57f1589727_b734ef12.png',
    category: 'Character Expression Sheet',
    intendedCharacter: 'Avi (The Provoker)',
    intendedUsage: 'Source sheet sliced into 13 expression portraits, 1 full-body standing portrait, and 1 crossed-arms feature portrait used in scenes and character archive.',
    dimensions: '1672 × 941 px',
    aspectRatio: '16:9 (1.78:1)',
    notes: 'Original sheet text reads "Avi (Your Character)" as a template header. Mapped strictly to Avi in the ensemble cast. All white/black/red raglan sleeve details and facial likeness preserved verbatim.',
  },
  {
    id: 'sheet_adi',
    filename: 'file_000000009db092a783b5fc6e6fcc36c5_fd681b17.png',
    path: '/assets/aistudio/file_000000009db092a783b5fc6e6fcc36c5_fd681b17.png',
    category: 'Character Expression Sheet',
    intendedCharacter: 'Adi (The Reassurer)',
    intendedUsage: 'Source sheet sliced into 13 expression portraits, 1 full-body standing portrait, and 1 crossed-arms feature portrait set in a warm candlelit study.',
    dimensions: '1672 × 941 px',
    aspectRatio: '16:9 (1.78:1)',
    notes: 'Original sheet text reads "Adi (Your Character)" as a template header. Mapped strictly to Adi. Glasses, paisley waistcoat, striped polo, wristwatch, and likeness preserved verbatim.',
  },
  {
    id: 'sheet_sweik_her_a',
    filename: 'file_00000000f07c91fa9fb2d8c2ef8f4e31_18849dcb.png',
    path: '/assets/aistudio/file_00000000f07c91fa9fb2d8c2ef8f4e31_18849dcb.png',
    category: 'Character Expression Sheet',
    intendedCharacter: 'Sweik (Variant A — Black Shirt) & Silvy',
    intendedUsage: 'Source sheet sliced into 13 expression portraits + full-body standing portrait for Sweik (earlier years & The House) and 13 expression portraits + full-body standing portrait for Silvy.',
    dimensions: '1672 × 941 px',
    aspectRatio: '16:9 (1.78:1)',
    notes: 'Mapped strictly to Sweik (180 cm · 5\'11") and Silvy (5\'4"). Color palette swatches echoed directly in the UI design system.',
  },
  {
    id: 'sheet_sweik_her_b',
    filename: 'file_0000000044b89230bed2c22a08c9367d_95eda8f5.png',
    path: '/assets/aistudio/file_0000000044b89230bed2c22a08c9367d_95eda8f5.png',
    category: 'Character Expression Sheet',
    intendedCharacter: 'Sweik (Variant B — Black Blazer & Tan Shirt) & Silvy',
    intendedUsage: 'Alternate outfit variant sliced into 13 expression portraits + full-body standing portrait for Sweik in later chapters (The Afterimage, The Reconstruction, The Final Conversation, and Beyonders interludes).',
    dimensions: '1672 × 941 px',
    aspectRatio: '16:9 (1.78:1)',
    notes: 'Used cleanly to visually convey passage of time without altering likeness. Character heights finalized as Sweik 180 cm (5\'11"), Adi 175 cm (5\'9"), Avi 178 cm (5\'10"), and Silvy 5\'4".',
  },
  {
    id: 'cropped_portraits_pack',
    filename: '/assets/characters/*.webp (72 files, ~526 KB total)',
    path: '/assets/characters/sweik_a_neutral.webp',
    category: 'Cropped Portrait Series',
    intendedCharacter: 'Sweik (A & B), Silvy, Avi, Adi',
    intendedUsage: 'Pre-sliced WebP crops strictly inside gilded sheet borders with baked-in text labels trimmed away, enabling crisp mobile-first dialogue staging and expression transitions.',
    dimensions: 'Varied native portrait ratios (~165×175 px expressions, ~206×832 px full-body)',
    aspectRatio: 'Preserved native aspect ratio (zero distortion)',
    notes: 'No reference sheets were supplied for Alky, Soum, or the Beyonders. In accordance with visual preservation rules, no AI faces were generated to replace them; they are represented with restrained brass monogram silhouettes matching the sheets.',
  },
];

const SILVY_VALID: Set<string> = new Set([
  'neutral', 'happy', 'smirk', 'angry', 'sad', 'confused',
  'surprised', 'fearful', 'shy', 'side_profile', 'looking_down', 'blushing', 'determined',
]);

const COMMON_VALID: Set<string> = new Set([
  'neutral', 'happy', 'smirk', 'angry', 'sad', 'confused',
  'surprised', 'fearful', 'tired', 'side_profile', 'looking_down', 'thinking', 'determined',
]);

export function getExpressionUrl(
  characterId: CharacterId,
  expression: ExpressionKey = 'neutral',
  variant: PortraitVariant = 'a'
): string | null {
  if (characterId === 'silvy') {
    const safe = SILVY_VALID.has(expression) ? expression : 'neutral';
    return `/assets/characters/silvy_${safe}.webp`;
  }
  if (characterId === 'sweik') {
    const safe = COMMON_VALID.has(expression) ? expression : 'neutral';
    return `/assets/characters/sweik_${variant}_${safe}.webp`;
  }
  if (characterId === 'avi') {
    const safe = COMMON_VALID.has(expression) ? expression : 'neutral';
    return `/assets/characters/avi_${safe}.webp`;
  }
  if (characterId === 'adi') {
    const safe = COMMON_VALID.has(expression) ? expression : 'neutral';
    return `/assets/characters/adi_${safe}.webp`;
  }
  return null;
}

export function getFullBodyUrl(
  characterId: CharacterId,
  variant: PortraitVariant = 'a'
): string | null {
  if (characterId === 'silvy') return '/assets/characters/silvy_fullbody.webp';
  if (characterId === 'sweik') return `/assets/characters/sweik_${variant}_fullbody.webp`;
  if (characterId === 'avi') return '/assets/characters/avi_fullbody.webp';
  if (characterId === 'adi') return '/assets/characters/adi_fullbody.webp';
  return null;
}

export function getHeroUrl(characterId: CharacterId): string | null {
  if (characterId === 'avi') return '/assets/characters/avi_hero.webp';
  if (characterId === 'adi') return '/assets/characters/adi_hero.webp';
  if (characterId === 'sweik') return '/assets/characters/sweik_b_fullbody.webp';
  if (characterId === 'silvy') return '/assets/characters/silvy_fullbody.webp';
  return null;
}

export const EXPRESSION_LABELS: Record<ExpressionKey, string> = {
  neutral: 'Neutral',
  happy: 'Happy',
  smirk: 'Smirk',
  angry: 'Angry',
  sad: 'Sad',
  confused: 'Confused',
  surprised: 'Surprised',
  fearful: 'Fearful',
  tired: 'Tired',
  shy: 'Shy',
  blushing: 'Blushing',
  side_profile: 'Side Profile',
  looking_down: 'Looking Down',
  thinking: 'Thinking',
  determined: 'Determined',
};
