export interface PromptSettings {
  topic: string;
  style: string;
  lighting: string;
  camera: string;
  mood: string;
}

export interface GeneratedVideo {
  id: string;
  prompt: string;
  videoUri: string; // The download link
  thumbnail?: string; // Optional if we can extract a frame, otherwise placeholder
  timestamp: number;
}

export enum AppState {
  IDLE,
  ENHANCING_PROMPT,
  GENERATING_VIDEO,
  PLAYING,
}

export const VIDEO_STYLES = [
  "Cinematic",
  "Anime",
  "Photorealistic",
  "Cyberpunk",
  "Vintage Film",
  "3D Render",
  "Oil Painting",
  "Claymation"
];

export const LIGHTING_OPTS = [
  "Golden Hour",
  "Neon Lights",
  "Natural Daylight",
  "Dark & Moody",
  "Studio Lighting",
  "Cinematic Fog"
];

export const CAMERA_OPTS = [
  "Drone Shot",
  "Close-up",
  "Wide Angle",
  "Tracking Shot",
  "First Person View (FPV)",
  "Static"
];
