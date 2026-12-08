export type SocialPreset = {
  id: string;
  title: string;
  width: number;
  height: number;
};

export const SOCIAL_PRESETS: SocialPreset[] = [
  { id: "instagram-post-10801080", title: "Instagram Post", width: 1080, height: 1080 },
  { id: "instagram-story-10801920", title: "Instagram Story", width: 1080, height: 1920 },
  { id: "linkedin-post-1200627", title: "LinkedIn Post", width: 1200, height: 627 },
  { id: "linkedin-banner-1584396", title: "LinkedIn Banner", width: 1584, height: 396 },
  { id: "x-twitter-post-image-1600900", title: "X / Twitter Post", width: 1600, height: 900 },
  { id: "x-twitter-header-1500500", title: "X / Twitter Header", width: 1500, height: 500 },
  { id: "youtube-thumbnail-1280720", title: "YouTube Thumbnail", width: 1280, height: 720 },
  { id: "youtube-banner-25601440", title: "YouTube Banner", width: 2560, height: 1440 },
];

export function getPreset(slug: string): SocialPreset | undefined {
  return SOCIAL_PRESETS.find((p) => p.id === slug);
}

export const PLATFORM_LIMITS = {
  instagramCaption: 2200,
  xPost: 280,
  linkedInPost: 3000,
  threads: 500,
} as const;