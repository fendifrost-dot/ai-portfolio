/**
 * Public media host: a public Hugging Face dataset repo on Fendi's account.
 * Files are served as video/mp4 and image/jpeg with range support, so the players can seek.
 */
export const MEDIA_BASE =
  "https://huggingface.co/datasets/Fendifrost/openworks-portfolio-media/resolve/main/media/";

export type VideoFrame = "landscape" | "portrait";
export type VideoRole = "lead" | "reel" | "piece";

export type VideoEntry = {
  id: string;
  title: string;
  kicker: string;
  role: VideoRole;
  frame: VideoFrame;
  src: string;
  poster: string;
  caption: string;
};

/**
 * Films hosted on the public media repo above. The lead preloads metadata only.
 * Every other file stays unloaded until it is near the screen, and nothing autoplays.
 */
export const videos: VideoEntry[] = [
  {
    id: "partnership",
    title: "Partnership / Cease & Desist",
    kicker: "Lead · 3:51",
    role: "lead",
    frame: "landscape",
    src: MEDIA_BASE + "partnership_cease_desist_web_720p.mp4",
    poster: MEDIA_BASE + "partnership_cease_desist_poster.jpg",
    caption:
      "Shot as real performance takes, including one filmed against a quilt in his living room. AVT turned that take into a storm-silhouette double exposure, with the storm and his memories playing inside his own outline, and his face and mouth kept exactly as filmed. The car and showroom scenes get spin-roll transitions, a VHS treatment, and a reverse montage that builds into the storm climax.",
  },
  {
    id: "ysl-ice-on",
    title: "YSL “Ice On”",
    kicker: "First half · 1:12",
    role: "piece",
    frame: "portrait",
    src: MEDIA_BASE + "ysl_ice_on_v1.14A_web_720x1280.mp4",
    poster: MEDIA_BASE + "ysl_ice_on_v1.14A_poster.jpg",
    caption:
      "His real rap takes, with an AI wardrobe swap that leaves his face and mouth untouched. AVT placed him in AI-built hallways and subway cars and cut in iced-out animal cutaways (bear, goat, polar bear, penguin), plus split-screen and logo effects on the beat.",
  },
  {
    id: "hyenas",
    title: "Hyenas",
    kicker: "0:47",
    role: "piece",
    frame: "portrait",
    src: MEDIA_BASE + "hyenas_full_v4_web_1080x1920.mp4",
    poster: MEDIA_BASE + "hyenas_full_v4_poster.jpg",
    caption:
      "A three-panel split, with his real close-up performance in the middle and AI-generated 4K hyena wides above and below. The night scenes, lasers, and headlight glow are built around him and never painted onto him.",
  },
  {
    id: "pl-ledger",
    title: "P&L Ledger",
    kicker: "2:18",
    role: "piece",
    frame: "portrait",
    src: MEDIA_BASE + "pl_ledger_web_720x1280.mp4",
    poster: MEDIA_BASE + "pl_ledger_poster.jpg",
    caption:
      "His real head-on and side-profile performance, with whole scenes playing inside the shape of his head as a double exposure. The switches between the front and side shots are smoke-and-ember bursts, and his face and lip sync are untouched.",
  },
  {
    id: "capabilities-reel",
    title: "One-minute reel",
    kicker: "1:06",
    role: "reel",
    frame: "landscape",
    src: MEDIA_BASE + "avt_capabilities_reel_1080p.mp4",
    poster: MEDIA_BASE + "avt_capabilities_reel_poster.jpg",
    caption:
      "Highlights from all four videos, led by Partnership, with a side-by-side before and after: the raw living-room take next to the finished storm double exposure, frame for frame.",
  },
];

export const videoLine =
  "All of these pieces are built from Fendi's real performance footage. AVT never regenerates his face or his lip sync.";
