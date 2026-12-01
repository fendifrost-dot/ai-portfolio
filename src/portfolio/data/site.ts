export const stats = [
  {
    value: "1,384",
    label: "commits that list Claude as a co-author",
  },
  {
    value: "351",
    label: "commits that list Cursor as a co-author",
  },
  {
    value: "24",
    label: "repositories on the account",
  },
  {
    value: "26",
    label: "Lovable projects in the workspace",
  },
] as const;

export const statNote =
  "Counted November 30, 2026. Claude and Cursor figures are GitHub commit-search totals for co-authored commits. The repository and Lovable figures are counts of the account and the workspace. Codex opens pull requests in the same record, including through the ChatGPT Codex connector. These are build counts. They are not revenue, headcount, or customer totals.";

export const methodSteps = [
  {
    index: "01",
    title: "Plan in ChatGPT",
    body: "Talk the job through in ordinary language. The screens. The rules. The things the tool must never do: text someone who opted out, show one person another person's file, mark a job paid because a model felt like it.",
  },
  {
    index: "02",
    title: "Build in Lovable",
    body: "Get a working screen the same day, with the owner able to click it. The workspace holds 26 projects, from the garage desks to the public sites.",
  },
  {
    index: "03",
    title: "Harden with agents",
    body: "Claude Code, Cursor, and Codex take the working app and make it strict. They co-author commits and open pull requests. A person still merges.",
  },
  {
    index: "04",
    title: "Let agents run the day",
    body: "Once the rules are in the software, agents handle the repeatable part. The agent hub is the switchboard. The shop desk will not text outside its rules. Approval stays with a person.",
  },
] as const;

export const story = {
  kicker: "One real problem",
  title: "The garage stopped treating follow-up as a memory.",
  lede: "Boltz Automotive was taking the calls. The text back was the part that slipped.",
  before:
    "A new job started as a phone call, a voicemail, or a walk-in. The thread lived somewhere else. When the counter got busy, the text back waited on a person remembering it. A text could also go out late at night, or to someone who had already asked to be left alone.",
  after:
    "The shop lead desk keeps the lead, the thread, the call notes, and the voicemail transcription in one place. Texts go out only during shop hours, Central time. Opted-out numbers are skipped. A daily cap cuts off a run of messages. When a text actually sends, a new lead is marked contacted. The desk can show what came in. It does not create a charge, and it does not mark a job paid.",
  change:
    "Follow-up became a step with rules a non-coder can point at. A public count of leads recovered was never written down, so this page does not guess one.",
  teach:
    "The part worth teaching is the rule-writing, not the software brand. An owner can say, in a sentence, who may be texted, when, and what the tool is forbidden to do. That sentence is the spec.",
} as const;

export const austinDays = [
  {
    day: "Day 1",
    title: "Pick the job that slips",
    body: "Sit with the owner and choose one piece of work that keeps getting missed: a call, a quote, an invoice, a follow-up. Write the rules in plain language, including what the tool must never do.",
  },
  {
    day: "Day 2",
    title: "Plan it, then make it clickable",
    body: "Plan that job in ChatGPT until the owner can explain it back. Build the first working screen in Lovable while they are in the room.",
  },
  {
    day: "Day 3",
    title: "Put the rules in the software",
    body: "A coding agent tightens the draft. Hours, permissions, opt-outs, and the moment a person has to approve. The owner watches the rule become a behavior.",
  },
  {
    day: "Day 4",
    title: "Run it on this week's work",
    body: "They use it on a real task from that week. Leave a one-page note of what they can change alone the next time.",
  },
] as const;

export const workshop = {
  title: "The monthly workshop",
  body: "One afternoon. One job. A room of owners. Each person leaves with a working draft and the same loop: plan in ChatGPT, build a screen, write the rule that keeps it safe. The hour is for doing the job, not for watching slides.",
};
