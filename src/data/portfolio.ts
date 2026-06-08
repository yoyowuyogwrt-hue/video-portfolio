export type Category = "all" | "lifestyle" | "fashion" | "tech";

export interface VideoWork {
  id: string;
  title: string;
  client: string;
  style: string;
  category: Exclude<Category, "all">;
  /** YouTube or TikTok page URL */
  videoUrl: string;
  thumbnail?: string;
}

export const profile = {
  name: "Yoyo Wu - yogwrt",
  tagline: "UGC Creator · Video Editor · Storyteller",
  location: "Based in London · Available worldwide",
  email: "yoyowuyogwrt@gmail.com",
  bio: "I create scroll-stopping short-form content for brands — from authentic testimonials to polished product demos. Every frame is built to convert.",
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
    videoUrl: "https://www.tiktok.com/@yogwrt/video/7609294004437454101",
    thumbnail:
      "https://p19-common-sign.tiktokcdn-us.com/tos-alisg-p-0037/oYpZZYR2aPI9mZXN23XAAqmvES3kivBIBD8iI~tplv-tiktokx-origin.image?dr=9636&x-expires=1781121600&x-signature=emYs3eDKEyEm6aAiMsZ4%2F2iSPoE%3D&t=4d5b0474&ps=13740610&shp=81f88b70&shcp=43f4a2f9&idc=useast5",
  },
  {
    id: "2",
    title: "Cider Try-On Haul",
    client: "Cider",
    style: "Haul",
    category: "fashion",
    videoUrl: "https://www.tiktok.com/@yogwrt/video/7611910319543356692",
    thumbnail:
      "https://p19-common-sign.tiktokcdn-us.com/tos-alisg-p-0037/ocAAFFgfAioDD4uAGfdJeeRhAwENGFAQFmJ3Ii~tplv-tiktokx-origin.image?dr=9636&x-expires=1781121600&x-signature=NdQ6aFnyEgb%2FM944K1CdB58tCsY%3D&t=4d5b0474&ps=13740610&shp=81f88b70&shcp=43f4a2f9&idc=useast8",
  },
  {
    id: "3",
    title: "Dola App",
    client: "Dola",
    style: "App Demo",
    category: "tech",
    videoUrl: "https://www.tiktok.com/@yogwrt/video/7603330887152864532",
    thumbnail:
      "https://p16-common-sign.tiktokcdn-us.com/tos-alisg-p-0037/o4od7AflUwIALdKCB5w9EUiibPAuA0EHBrgjBx~tplv-tiktokx-origin.image?dr=9636&x-expires=1781121600&x-signature=wQtLKRb9KA%2BzvRW4lrRJhvgSkMw%3D&t=4d5b0474&ps=13740610&shp=81f88b70&shcp=43f4a2f9&idc=useast5",
  },
  {
    id: "4",
    title: "Spend a Day with Dola",
    client: "Dola",
    style: "App Demo",
    category: "tech",
    videoUrl: "https://www.tiktok.com/@yogwrt/video/7607134965465173268",
    thumbnail:
      "https://p16-common-sign.tiktokcdn-eu.com/tos-alisg-p-0037/o8MeC4F0QEgaPTwGfemRjDQFRQPcQuzfAAsFMG~tplv-tiktokx-origin.image?dr=10395&x-expires=1781121600&x-signature=M5bBa5yVjNoi3UA1KQ3XcCWwj%2Fo%3D&t=4d5b0474&ps=13740610&shp=81f88b70&shcp=43f4a2f9&idc=no1a",
  },
  {
    id: "5",
    title: "Air Up Tumbler Unboxing",
    client: "Air Up",
    style: "Haul",
    category: "lifestyle",
    videoUrl: "https://www.tiktok.com/@yogwrt/video/7595914183129058576",
    thumbnail:
      "https://p16-common-sign.tiktokcdn-eu.com/tos-alisg-p-0037/oo9qjDeNSE4AIADXHE1LyBqIIHGAfGAWjAeVVW~tplv-tiktokx-origin.image?dr=10395&x-expires=1781121600&x-signature=fcQYDQUHnxf61xury%2BxTgSRIIJI%3D&t=4d5b0474&ps=13740610&shp=81f88b70&shcp=43f4a2f9&idc=no1a",
  },
  {
    id: "6",
    title: "Morning Routine with Air Up",
    client: "Air Up",
    style: "Lifestyle",
    category: "lifestyle",
    videoUrl: "https://www.tiktok.com/@yogwrt/video/7596287672746855697",
    thumbnail:
      "https://p16-common-sign.tiktokcdn-eu.com/tos-alisg-p-0037/okGlFew2KAECXGfVAguQrvwYP4IeeobgGRF2tg~tplv-tiktokx-origin.image?dr=10395&x-expires=1781121600&x-signature=C7LbLkfVtitDQWQfq7Pr5LS3d18%3D&t=4d5b0474&ps=13740610&shp=81f88b70&shcp=43f4a2f9&idc=no1a",
  },
  {
    id: "7",
    title: "Edikted Black Friday Haul",
    client: "Edikted",
    style: "Haul",
    category: "fashion",
    videoUrl: "https://www.tiktok.com/@yogwrt/video/7577395983772929281",
    thumbnail:
      "https://p16-common-sign.tiktokcdn-eu.com/tos-alisg-p-0037/oAZoQv0tNXPEiSmihdcXPIYUBCIaAihRjBjAI~tplv-tiktokx-origin.image?dr=10395&x-expires=1781121600&x-signature=Mq51p1oRodjicnHQCRDkBeJPitU%3D&t=4d5b0474&ps=13740610&shp=81f88b70&shcp=43f4a2f9&idc=no1a",
  },
  {
    id: "8",
    title: "iUNIK Hydration Serum",
    client: "iUNIK",
    style: "Skincare",
    category: "lifestyle",
    videoUrl: "https://www.tiktok.com/@yogwrt/video/7577740279080324368",
    thumbnail:
      "https://p16-common-sign.tiktokcdn-eu.com/tos-alisg-p-0037/osM0ApdniStiSEiAmwMEliExITqDBAC1CfxIxu~tplv-tiktokx-origin.image?dr=10395&x-expires=1781121600&x-signature=b6zPuQYJX5NA9qDobNM57FaqhZI%3D&t=4d5b0474&ps=13740610&shp=81f88b70&shcp=43f4a2f9&idc=no1a",
  },
  {
    id: "9",
    title: "Charles & Keith CNY Unboxing",
    client: "Charles & Keith",
    style: "Haul",
    category: "fashion",
    videoUrl: "https://www.tiktok.com/@yogwrt/video/7605584228184591637",
    thumbnail:
      "https://p19-common-sign.tiktokcdn-eu.com/tos-alisg-p-0037/oMAfHFaIASdRYD44Qk7BT7AtEeEEjpDcgACYI9~tplv-tiktokx-origin.image?dr=10395&x-expires=1781121600&x-signature=VSVzyE9lNincGQjEArbna%2FVj1RE%3D&t=4d5b0474&ps=13740610&shp=81f88b70&shcp=43f4a2f9&idc=no1a",
  },
];

export const services = [
  "UGC Video Creation",
  "Concept & Scripting",
  "Organic Social Content",
  "Paid Ads Content",
  "Monthly Retainers",
];
