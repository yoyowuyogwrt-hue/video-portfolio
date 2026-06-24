export type Category = "all" | "lifestyle" | "fashion" | "tech";

export interface VideoWork {
  id: string;
  title: string;
  client: string;
  style: string;
  category: Exclude<Category, "all">;
  /** Local video path or YouTube page URL */
  videoUrl: string;
  /** Seconds into the video to use as the preview frame (default 0.5) */
  posterTime?: number;
  thumbnail?: string;
}

export const profile = {
  name: "Yoyo Wu - yogwrt",
  tagline: "UGC Creator · Video Editor · Storyteller",
  location: "Based in London",
  email: "yoyowuyogwrt@gmail.com",
  bio: "I create scroll-stopping short-form content for brands — from authentic testimonials to polished product demos. Every frame is built to convert.",
  photo: "/profile.png",
  social: {
    instagram: "https://www.instagram.com/yoghwrt/",
    tiktok: "https://www.tiktok.com/@yogwrt",
    youtube: "https://www.youtube.com/@yogwrtwuyoyo",
  },
};

export const categories: { id: Category; label: string }[] = [
  { id: "all", label: "All Work" },
  { id: "lifestyle", label: "Lifestyle" },
  { id: "fashion", label: "Fashion" },
  { id: "tech", label: "Apps & Tech" },
];

export const videos: VideoWork[] = [
  {
    id: "1",
    title: "Shopping Trip to Bicester Village",
    client: "Bicester Village",
    style: "Store Visit",
    category: "lifestyle",
    videoUrl: "/videos/1-bicester-village.mp4",
    posterTime: 2,
  },
  {
    id: "2",
    title: "Cider Try-On Haul",
    client: "Cider",
    style: "Haul",
    category: "fashion",
    videoUrl: "/videos/2-cider-haul.mp4",
    posterTime: 0,
  },
  {
    id: "3",
    title: "Dola App",
    client: "Dola",
    style: "App Demo",
    category: "tech",
    videoUrl: "/videos/3-dola-app.mp4",
    posterTime: 2,
  },
  {
    id: "4",
    title: "Spend a Day with Dola",
    client: "Dola",
    style: "App Demo",
    category: "tech",
    videoUrl: "/videos/4-dola-day.mp4",
    posterTime: 1,
  },
  {
    id: "5",
    title: "Air Up Tumbler Unboxing",
    client: "Air Up",
    style: "Haul",
    category: "lifestyle",
    videoUrl: "/videos/5-air-up-unboxing.mp4",
    posterTime: 2,
  },
  {
    id: "6",
    title: "Morning Routine with Air Up",
    client: "Air Up",
    style: "Lifestyle",
    category: "lifestyle",
    videoUrl: "/videos/6-air-up-morning.mp4",
    posterTime: 54,
  },
  {
    id: "7",
    title: "Edikted Black Friday Haul",
    client: "Edikted",
    style: "Haul",
    category: "fashion",
    videoUrl: "/videos/7-edikted-haul.mp4",
    posterTime: 8,
  },
  {
    id: "8",
    title: "iUNIK Hydration Serum",
    client: "iUNIK",
    style: "Skincare",
    category: "lifestyle",
    videoUrl: "/videos/8-iunik-serum.mp4",
    posterTime: 1,
  },
  {
    id: "9",
    title: "Charles & Keith CNY Unboxing",
    client: "Charles & Keith",
    style: "Haul",
    category: "fashion",
    videoUrl: "/videos/9-charles-keith-unboxing.mp4",
    posterTime: 1,
  },
  {
    id: "10",
    title: "Kurt Geiger Unboxing",
    client: "Kurt Geiger",
    style: "Haul",
    category: "fashion",
    videoUrl: "/videos/10-kurt-geiger-unboxing.mp4",
    posterTime: 27,
  },
];

export const services = [
  "UGC Video Creation",
  "Concept & Scripting",
  "Organic Social Content",
  "Paid Ads Content",
  "Monthly Retainers",
];
