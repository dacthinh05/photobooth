export type RoomMode = 'multi-device' | 'one-device';

export type ParticipantStatus = 'waiting' | 'joined' | 'photo-taken';

export interface Participant {
  id: string;
  nickname: string;
  avatarColor: string;
  status: ParticipantStatus;
  photoUrl?: string;
  joinedAt: Date;
}

export interface Theme {
  id: string;
  name: string;
  isPremium: boolean;
  isEventPack?: boolean;
  eventPackId?: string;
  frameStyle: string;
  filterStyle: string;
  overlayStyle?: string;
  fontFamily: string;
  accentColor: string;
}

export interface EventPack {
  id: string;
  name: string;
  description: string;
  price: number;
  themes: Theme[];
  stickers: string[];
  isOwned: boolean;
}

export interface Room {
  id: string;
  code: string;
  name?: string;
  mode: RoomMode;
  hostId: string;
  theme: Theme;
  caption?: string;
  participants: Participant[];
  maxParticipants: number;
  isPremium: boolean;
  status: 'waiting' | 'shooting' | 'processing' | 'completed';
  createdAt: Date;
  expiresAt: Date;
}

export interface PhotoSlot {
  participantId: string;
  photoUrl?: string;
  position: number;
}

export interface FinalPhoto {
  id: string;
  roomId: string;
  gridImageUrl: string;
  stripImageUrl?: string;
  caption?: string;
  theme: Theme;
  isHD: boolean;
  hasWatermark: boolean;
  createdAt: Date;
}

export type LayoutType = 'grid-2x2' | 'strip-vertical' | 'collage';

export interface ExportOptions {
  layout: LayoutType;
  isHD: boolean;
  removeWatermark: boolean;
}

// Avatar colors for participants
export const AVATAR_COLORS = [
  'hsl(270 91% 65%)', // Purple
  'hsl(330 90% 65%)', // Pink
  'hsl(200 90% 60%)', // Blue
  'hsl(160 84% 45%)', // Mint
  'hsl(45 100% 60%)', // Yellow
  'hsl(15 90% 60%)',  // Orange
] as const;

// Free themes
export const FREE_THEMES: Theme[] = [
  {
    id: 'chaos-friends',
    name: 'Chaos Friends',
    isPremium: false,
    frameStyle: 'border-4 border-primary rounded-2xl',
    filterStyle: 'saturate-110 contrast-105',
    fontFamily: 'Outfit',
    accentColor: 'hsl(270 91% 65%)',
  },
  {
    id: 'cute-core',
    name: 'Cute Core',
    isPremium: false,
    frameStyle: 'border-4 border-accent rounded-3xl',
    filterStyle: 'brightness-105 saturate-120',
    fontFamily: 'Outfit',
    accentColor: 'hsl(330 90% 65%)',
  },
  {
    id: 'classic-bw',
    name: 'Classic B&W',
    isPremium: false,
    frameStyle: 'border-4 border-foreground rounded-lg',
    filterStyle: 'grayscale',
    fontFamily: 'Space Grotesk',
    accentColor: 'hsl(0 0% 20%)',
  },
];

// Premium themes
export const PREMIUM_THEMES: Theme[] = [
  {
    id: 'y2k',
    name: 'Y2K',
    isPremium: true,
    frameStyle: 'border-4 border-gradient rounded-xl',
    filterStyle: 'hue-rotate-15 saturate-130',
    fontFamily: 'Outfit',
    accentColor: 'hsl(200 90% 60%)',
  },
  {
    id: 'graduation',
    name: 'Graduation',
    isPremium: true,
    isEventPack: true,
    eventPackId: 'graduation-pack',
    frameStyle: 'border-4 border-warning rounded-xl',
    filterStyle: 'sepia-10 saturate-110',
    fontFamily: 'Outfit',
    accentColor: 'hsl(45 100% 50%)',
  },
  {
    id: 'birthday',
    name: 'Birthday',
    isPremium: true,
    isEventPack: true,
    eventPackId: 'birthday-pack',
    frameStyle: 'border-4 border-accent rounded-3xl',
    filterStyle: 'brightness-110 saturate-120',
    fontFamily: 'Outfit',
    accentColor: 'hsl(330 90% 65%)',
  },
];

export const ALL_THEMES = [...FREE_THEMES, ...PREMIUM_THEMES];