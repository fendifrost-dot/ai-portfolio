export const badges = [
  "ChatGPT",
  "OpenAI",
  "Lovable",
  "Claude Code",
  "Cursor",
  "Codex",
  "AI APIs",
] as const;

export type Badge = (typeof badges)[number];

export const themes = [
  {
    id: "music",
    index: "01",
    title: "Music and AI video",
    lede: "The desk where a record, a video, and a release plan get made.",
  },
  {
    id: "shop",
    index: "02",
    title: "The auto shop",
    lede: "Tools that run Boltz Automotive, his garage: the lead, the floor, and the invoice.",
  },
  {
    id: "credit",
    index: "03",
    title: "Credit and finance",
    lede: "The practice behind Continuum Capital Group, plus the private benches that keep his own books straight.",
  },
  {
    id: "fashion",
    index: "04",
    title: "Fashion",
    lede: "Be More Modest, the clothing line, with a storefront he owns.",
  },
  {
    id: "community",
    index: "05",
    title: "Client and community sites",
    lede: "Public sites for other organizations. They are described by the work, not by the client's name.",
  },
  {
    id: "productivity",
    index: "06",
    title: "Productivity",
    lede: "Everyday jobs: a PDF that never leaves the machine, and the private board that holds the businesses together.",
  },
  {
    id: "agents",
    index: "07",
    title: "Agent orchestration",
    lede: "How the coding agents share a thread, and how a person still approves the work.",
  },
] as const;

export type ThemeId = (typeof themes)[number]["id"];

export type ToolAccess = "public" | "private-demo" | "demo-on-request" | "unnamed-public";

export type Tool = {
  id: string;
  theme: ThemeId;
  name: string;
  problem: string;
  /** When a measured outcome was never written down, this states what the tool does. */
  does: string;
  features: string[];
  builtWith: Badge[];
  access: ToolAccess;
  href?: string;
  linkLabel?: string;
};

export const tools: Tool[] = [
  {
    id: "ai-video-desk",
    theme: "music",
    name: "AI video desk",
    problem:
      "A music video is a pile of treatments, shots, stills, and exports. The pieces were scattered, and a review meant hunting for the right file.",
    does: "It is the production desk for a video. Treatments, shots, assets, reviews, and exports sit in one project, with tools for lyric pictures and b-roll.",
    features: [
      "Treatments, shot lists, and an asset library",
      "Review and export in the same project",
      "Lyric visualization and b-roll generation",
      "Sign-in, so a project stays with the people on it",
    ],
    builtWith: ["Lovable", "Claude Code", "Cursor", "AI APIs"],
    access: "private-demo",
  },
  {
    id: "frost-sampler",
    theme: "music",
    name: "Frost Sampler",
    problem:
      "A useful slice of a song is easy to miss, and getting that slice onto a pad used to mean a long hunt through the waveform.",
    does: "Import a song, audition the slices an AI model suggests, and assign the ones that work to pads. Samples from more than one song can live in the same beat.",
    features: [
      "Suggested chops you can hear before you keep them",
      "Pads, so a beat can be built from the slices",
      "Cloud projects and stored audio",
    ],
    builtWith: ["Lovable", "AI APIs"],
    access: "private-demo",
  },
  {
    id: "spatial-studio",
    theme: "music",
    name: "Spatial stem studio",
    problem:
      "A mix is usually a flat stack of stems. Placing those sounds in a room, and queuing a master of that placement, was a separate technical job.",
    does: "A single-owner studio for arranging stems in a 3D room and queuing an immersive master. The screen stores the job. The audio itself is rendered on his Mac.",
    features: [
      "Songs and stems in a 3D room",
      "Size, gain, and movement over time",
      "A plug-in rack on each sound",
      "A render queue for a local audio engine",
    ],
    builtWith: ["Lovable"],
    access: "private-demo",
  },
  {
    id: "fanfuel",
    theme: "music",
    name: "FanFuel",
    problem:
      "Streaming numbers, fan records, and the plan for a release lived in different dashboards, so a campaign was hard to see whole.",
    does: "One desk for the numbers, the fan records, and the funnels around a release. It is signed in, because the records belong to the artist.",
    features: [
      "Streaming and social numbers on one board",
      "Fan records",
      "Funnels a release can be tracked through",
    ],
    builtWith: ["Lovable"],
    access: "private-demo",
  },
  {
    id: "runway-site",
    theme: "music",
    name: "Runway site",
    problem:
      "The records, the visuals, and the clothing line needed one public front, in his own voice, that a listener could open without an account.",
    does: "The public site for Fendi Frost. It holds the current records, a visuals page, and the door into Be More Modest.",
    features: [
      "A catalog of released records",
      "A visuals page",
      "A path to the clothing line",
      "A list for early music and drops",
    ],
    builtWith: ["Lovable"],
    access: "public",
    href: "https://fendifrost.com",
    linkLabel: "fendifrost.com",
  },
  {
    id: "shop-leads",
    theme: "shop",
    name: "Shop lead desk",
    problem:
      "Calls, voicemails, and new jobs for the garage did not live with the text thread. Follow-up depended on whoever was free at the counter, and a text could go out at the wrong hour or to someone who had already said stop.",
    does: "The desk keeps the lead, the thread, the call notes, and the voicemail transcription together. A text goes out only during shop hours, Central time. Opted-out numbers are skipped. A daily cap stops a run of texts. When a text actually sends, a new lead is marked contacted. The desk can show what the shop took in. It does not mark a job paid, and it does not create a charge.",
    features: [
      "One thread per lead, with call notes",
      "Stored voicemail transcriptions",
      "Texts limited to shop hours",
      "Opt-out skip and a daily cap",
      "A new lead moves to contacted when a text sends",
    ],
    builtWith: ["Lovable", "AI APIs"],
    access: "private-demo",
  },
  {
    id: "shop-floor",
    theme: "shop",
    name: "Shop floor desk",
    problem:
      "Time on the clock, open jobs, and whether the week was hitting its number were separate conversations on the garage floor.",
    does: "A signed-in desk for Boltz Automotive. The team clocks in, watches jobs in progress, and sees revenue goals and performance notes according to role.",
    features: [
      "Time clock",
      "Open jobs",
      "Daily, weekly, and monthly revenue goals",
      "Weekly activity and performance notes",
      "Roles, so the whole shop is not looking at the same screen",
    ],
    builtWith: ["Lovable"],
    access: "private-demo",
  },
  {
    id: "shop-pay",
    theme: "shop",
    name: "Shop invoice page",
    problem:
      "A customer who was ready to pay the garage still needed a straight path from the invoice to a confirmation.",
    does: "A page for Boltz Automotive where a customer pays an invoice and lands on a confirmation. A walkthrough is available on request. The public page is not linked here.",
    features: ["Invoice payment", "A confirmation after payment"],
    builtWith: ["Lovable"],
    access: "demo-on-request",
  },
  {
    id: "credit-guardian",
    theme: "credit",
    name: "Credit Guardian",
    problem:
      "A credit file is a stack of disputes, letters, and statutory clocks. A missed date changes the case, and a sloppy history is useless later.",
    does: "The case desk for the credit practice. It holds the file, the disputes, and the deadlines, and it keeps a history of what was done. Staff work inside signed-in roles. No client file is shown on this site.",
    features: [
      "A case file for each matter",
      "Dispute tasks and deadlines",
      "Escalation when a bureau clock runs",
      "A case history that stays put",
      "Room for furnisher and data-broker disputes, not only bureau letters",
    ],
    builtWith: ["Lovable"],
    access: "private-demo",
  },
  {
    id: "credit-compass",
    theme: "credit",
    name: "Credit Compass",
    problem:
      "When a bureau writes back, the next step used to be a judgment call with the letter in one hand and the file in the other.",
    does: "It walks a dispute from intake through the response. Staff can hand it an uploaded report or pasted text and get a next instruction aimed at that document. Tradelines can be viewed across bureaus.",
    features: [
      "A step-by-step dispute flow",
      "Reading of an uploaded report or pasted text",
      "Intake behind access controls",
      "A cross-bureau view of a tradeline",
    ],
    builtWith: ["Lovable", "AI APIs"],
    access: "private-demo",
  },
  {
    id: "firm-desk",
    theme: "credit",
    name: "Firm operations desk",
    problem:
      "Invoices, loans, funding work, and documents for the practice were spread out, and not everyone should see every file.",
    does: "The internal desk for Continuum Capital Group. Consultants, assistants, and bookkeepers see the slice their role allows. A client sees their own slice. It is signed in, and it is not a public demo.",
    features: [
      "Invoices, loans, and a funding pipeline",
      "Documents and an activity feed",
      "A widget board for the day's work",
      "Roles for staff and for clients",
    ],
    builtWith: ["Lovable", "Cursor"],
    access: "private-demo",
  },
  {
    id: "firm-site",
    theme: "credit",
    name: "Continuum Capital Group",
    problem:
      "The practice needed a public explanation of the work, and a way for an owner to start without calling first.",
    does: "The public site for the practice. It explains financial structuring, credit-profile work, and entity setup, and it offers an assessment that points to a next step.",
    features: [
      "Services written in plain language",
      "A business assessment",
      "A way to book a consultation",
      "A subscription for ongoing guidance",
      "Educational wellness material beside the finance work",
    ],
    builtWith: ["Lovable"],
    access: "public",
    href: "https://continuumcapitalchicago.com/",
    linkLabel: "continuumcapitalchicago.com",
  },
  {
    id: "tax-bench",
    theme: "credit",
    name: "Personal tax bench",
    problem:
      "His own tax papers and the bookkeeping under them needed a trail he could defend. A shoebox does not survive an audit question.",
    does: "A private bench for his own returns. It takes in tax documents, reconciles the books, and drafts federal and state forms. It is for his files. It is not a public tax storefront.",
    features: [
      "Document intake",
      "Reconciliation back to the source paper",
      "Federal and state return drafts",
    ],
    builtWith: ["Lovable"],
    access: "private-demo",
  },
  {
    id: "paystub",
    theme: "credit",
    name: "Paystub Pal",
    problem:
      "A professional paystub meant a template, a calculator, and typing the same company and employee twice.",
    does: "It builds a print-ready paystub from a saved company and a saved employee. Gross pay, taxes, deductions, and net are calculated from what you type. Profiles stay in the browser.",
    features: [
      "Saved company and employee profiles",
      "Gross, tax, deduction, and net",
      "A print preview",
      "Local storage, so the form is not uploaded to an account",
    ],
    builtWith: ["Lovable"],
    access: "demo-on-request",
  },
  {
    id: "modest",
    theme: "fashion",
    name: "Be More Modest",
    problem:
      "The clothing line was renting a template look. The music and the clothes are one world, and the shop needed to be his.",
    does: "The public storefront for Be More Modest. It was built to replace a rented template and to sell the line: streetwear, presented as part of the same work as the records.",
    features: [
      "A shop for the line",
      "A storefront built to stand in for a rented template",
      "Commerce set up for Shopify, including Affirm and Printify",
    ],
    builtWith: ["Lovable"],
    access: "public",
    href: "https://bemoremodest.com",
    linkLabel: "bemoremodest.com",
  },
  {
    id: "wellness-site",
    theme: "community",
    name: "A wellness education site",
    problem:
      "A wellness business was explaining services, classes, media, and paid memberships in too many places.",
    does: "A public site for that business: services, events, education, media, and a shop. The organization's name is left off this page.",
    features: [
      "Services, events, education, and media",
      "A shop for courses, a bundle, and an ebook",
      "Monthly and annual memberships",
      "Card checkout",
    ],
    builtWith: ["Lovable"],
    access: "unnamed-public",
  },
  {
    id: "logistics-site",
    theme: "community",
    name: "A logistics consulting site",
    problem:
      "A logistics practice needed a public offer a buyer could read, with packages they could actually purchase.",
    does: "A public site for supply-chain consulting and last-mile work, with packaged offers and checkout. The firm's name is left off this page.",
    features: [
      "Pages for commerce, medical, and industrial work",
      "Packages and pricing",
      "Card checkout",
    ],
    builtWith: ["Lovable"],
    access: "unnamed-public",
  },
  {
    id: "strategy-site",
    theme: "community",
    name: "A strategy consultancy site",
    problem: "An advisory firm needed a quiet public site an executive could read in one sitting.",
    does: "A public site for operational and technical advisory, written for leadership. The firm's name is left off this page.",
    features: [
      "Services: operations, technical advisory, planning",
      "How an engagement runs",
      "A restrained, executive layout",
    ],
    builtWith: ["Lovable"],
    access: "unnamed-public",
  },
  {
    id: "youth-site",
    theme: "community",
    name: "A youth nonprofit site",
    problem:
      "A Chicago youth organization needed a clear public home for its story, its programs, and a way to give.",
    does: "A public nonprofit site: about, mission, history, programs, stories, donations, and contact. The organization's name is left off this page.",
    features: [
      "About, mission, and history",
      "Programs and stories",
      "Donations and contact",
      "A mobile-first layout",
    ],
    builtWith: ["Lovable"],
    access: "unnamed-public",
  },
  {
    id: "skills-site",
    theme: "community",
    name: "A skills-training nonprofit site",
    problem:
      "A skills-training nonprofit needed a public site that explained the programs and invited people in.",
    does: "A public site for a nonprofit that teaches skills and trades, with programs and a way to get involved. The organization's name is left off this page.",
    features: ["Mission and programs", "A way to get involved", "A donate path"],
    builtWith: ["Lovable"],
    access: "unnamed-public",
  },
  {
    id: "community-site",
    theme: "community",
    name: "A community nonprofit site",
    problem:
      "Another community organization needed a simple public front: who they are, what they run, and how to help.",
    does: "A public site with programs, a way to get involved, impact, media, and contact. The organization's name is left off this page.",
    features: ["Programs", "Get involved", "Impact and media", "Contact and donate"],
    builtWith: ["Lovable"],
    access: "unnamed-public",
  },
  {
    id: "pdf-workshop",
    theme: "productivity",
    name: "PDF workshop",
    problem:
      "Ordinary PDF work was pushing private files through someone else's account and a subscription.",
    does: "A workshop for PDFs that runs on the machine in front of you. Split, merge, reorder, rotate, fill, scan, and sign. Files stay on the device. There is a phone layout and a desktop app.",
    features: [
      "Split, merge, reorder, rotate, and delete pages",
      "Click-to-edit text and fillable forms",
      "Scan pages into a PDF, including from a phone camera",
      "E-sign",
      "A desktop app with real open and save dialogs",
    ],
    builtWith: ["Lovable"],
    access: "demo-on-request",
  },
  {
    id: "control-center",
    theme: "productivity",
    name: "Control center",
    problem:
      "The shop, the credit practice, the tax papers, and the video work each had a tool. None of them was the board where he decides what happens next.",
    does: "His private operating board. Objectives, open loops, and decisions live here, along with intake for tax documents and hooks into the video work.",
    features: [
      "Objectives, missions, and open loops",
      "Decisions and a workboard",
      "Tax document intake",
      "Hooks into the video pipeline",
    ],
    builtWith: ["Lovable", "Claude Code"],
    access: "private-demo",
  },
  {
    id: "agent-hub",
    theme: "agents",
    name: "Agent hub",
    problem:
      "The agents that harden the tools were working in separate chats. A review had no shared thread, and there was no single place to approve a handoff.",
    does: "A private switchboard. Agents share one thread per task. A person can send work for review, hand it back to the agent that started it, and approve it. From his Mac, the hub can ask Claude Code, Cursor, or Codex to work on an exact version of the code and resume that session.",
    features: [
      "One shared thread per task",
      "Handoffs, with the packet each agent actually received",
      "Approve, attach, and return work to the original agent",
      "A phone-friendly board",
      "A Mac bridge that runs Claude Code, Cursor, and Codex",
      "Reviewers that can call the OpenAI API",
    ],
    builtWith: ["Lovable", "Claude Code", "Cursor", "Codex", "OpenAI"],
    access: "private-demo",
  },
];
