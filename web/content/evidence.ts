import type { Evidence, EvidencePage } from "./schema";

/*
 * Every item here can be checked by anyone: the live page, the code at a pinned commit, the article, the
 * public record. Screenshots are re-taken with `node scripts/evidence/capture.mjs`; update capturedOn when
 * they are. Code is copied verbatim from the commit named. Nothing private appears here: employer and
 * client work is listed under notPublic instead.
 */

const SHOT = { width: 1440, height: 900 };

export const evidence: Evidence[] = [
  {
    id: "govbridge-demo",
    kind: "video",
    title: "GovBridge in 60 seconds",
    caption:
      "My narrated walkthrough of the live product: checking a client list against Companies House, spotting a dissolved company and exporting a dated report.",
    source: { label: "yugsolutions.co.uk/govbridge", href: "https://www.yugsolutions.co.uk/govbridge" },
    project: "govbridge",
    capturedOn: "2026-10-26",
    video: {
      src: "/evidence/govbridge-demo-60s.mp4",
      poster: "/evidence/govbridge-demo-poster.webp",
      captions: "/evidence/govbridge-demo-60s.en.vtt",
      width: 1280,
      height: 720,
      transcript: "Hi, I am Virendra, founder of GovBridge. We help UK teams check public business information without jumping between different services. Let me show you. I open the customer list checker, search for a company and select the right match using its company number and address. I add companies to my list, review the credit cost and run the checks. GovBridge returns the registered details and company status. A dissolved company is clearly flagged, showing which records need attention. I can expand the details and export a dated report for my team. GovBridge also offers food hygiene, property sale and MOT history lookups. These are public record checks, not credit assessments. HMRC features remain sandbox only. Explore GovBridge at govbridge.co.uk",
    },
  },
  {
    id: "govbridge-home",
    kind: "screenshot",
    title: "GovBridge home page",
    caption: "The live product's front page, as a visitor sees it.",
    source: { label: "govbridge.co.uk", href: "https://www.govbridge.co.uk/" },
    project: "govbridge",
    capturedOn: "2026-12-11",
    image: {
      src: "/evidence/govbridge-home",
      url: "www.govbridge.co.uk",
      alt: 'The GovBridge UK home page. The headline reads "Know where your clients stand, in seconds", with buttons to try a sample check or create a free account, beside an example report of three fictional companies marked active, needing a director to verify, and dissolved.',
      ...SHOT,
    },
  },
  {
    id: "govbridge-docs",
    kind: "screenshot",
    title: "GovBridge developer docs",
    caption:
      "One API key for every service, a three-step start and the endpoint reference, with HMRC clearly marked test-only.",
    source: { label: "govbridge.co.uk/docs", href: "https://www.govbridge.co.uk/docs" },
    project: "govbridge",
    capturedOn: "2026-12-11",
    image: {
      src: "/evidence/govbridge-docs",
      url: "www.govbridge.co.uk/docs",
      alt: 'The GovBridge developer documentation, headed "One API key for UK company and public records", with three steps to get started, a curl example calling the Companies House search endpoint, a notice that HMRC is test-only, and a searchable endpoint reference.',
      ...SHOT,
    },
  },
  {
    id: "govbridge-status",
    kind: "screenshot",
    title: "GovBridge service status",
    caption: "The public status page: the gateway, database and cache, re-checked every 30 seconds.",
    source: { label: "govbridge.co.uk/status", href: "https://www.govbridge.co.uk/status" },
    project: "govbridge",
    capturedOn: "2026-12-11",
    image: {
      src: "/evidence/govbridge-status",
      url: "www.govbridge.co.uk/status",
      alt: 'The GovBridge system status page showing "Gateway checks passed", with the API gateway, PostgreSQL database and Redis cache each marked operational.',
      ...SHOT,
    },
  },
  {
    id: "govbridge-health",
    kind: "response",
    title: "A real health check",
    caption:
      "The production API answering, with its database and cache both reachable. It needs no key, so you can call it yourself.",
    source: { label: "api.govbridge.co.uk/health", href: "https://api.govbridge.co.uk/health" },
    project: "govbridge",
    capturedOn: "2026-12-11",
    response: {
      request: "GET https://api.govbridge.co.uk/health",
      status: "200 OK",
      body: "{\n  \"status\": \"healthy\",\n  \"services\": {\n    \"database\": \"ok\",\n    \"redis\": \"ok\"\n  },\n  \"timestamp\": \"2026-12-11T14:46:56.3199782Z\"\n}",
    },
  },
  {
    id: "stringline-confidence",
    kind: "code",
    title: "Confidence you can measure",
    caption:
      "The reconciliation step scores its confidence from the matches it actually found, and flags every unmatched item for a person, instead of asking a model how sure it feels.",
    source: {
      label: "stringline-pipeline on GitHub",
      href: "https://github.com/Virendra-Vyas/stringline-pipeline/blob/6549ab660d539c8e707937b0a9202a63ded31bb0/steps/step3_reconciliation.py#L190-L211",
    },
    project: "stringline",
    code: {
      language: "Python",
      path: "steps/step3_reconciliation.py",
      firstLine: 190,
      commit: "6549ab6",
      text: "def _calculate_step_confidence(recon_result: dict) -> tuple[int, list[str]]:\n    \"\"\"\n    Calculate step-level confidence from reconciliation results.\n    Unmatched items always reduce confidence and generate flags.\n    \"\"\"\n    flags = []\n    total_items = (\n        len(recon_result[\"matched\"])\n        + len(recon_result[\"partial_matches\"])\n        + len(recon_result[\"unmatched_bank\"])\n        + len(recon_result[\"unmatched_ledger\"])\n    )\n\n    if total_items == 0:\n        return 0, [\"CRITICAL: No transactions to reconcile\"]\n\n    # Weight: matched=100, partial=70, unmatched=0\n    weighted_score = (\n        len(recon_result[\"matched\"]) * 100\n        + len(recon_result[\"partial_matches\"]) * 70\n    )\n    confidence = int(weighted_score / total_items)",
    },
  },
  {
    id: "yug-ledger",
    kind: "screenshot",
    title: "Yug Solutions development ledger",
    caption: "The company's public, dated record of what shipped across its products. In its own words: not a highlights reel.",
    source: { label: "yugsolutions.co.uk/ledger", href: "https://www.yugsolutions.co.uk/ledger" },
    capturedOn: "2026-12-11",
    image: {
      src: "/evidence/yug-ledger",
      url: "www.yugsolutions.co.uk/ledger",
      alt: 'The Yug Solutions development ledger, headed "What we\'ve shipped": a dated table of changes to the company website and to GovBridge UK, such as the 60-second demo video and DVSA MOT history lookups.',
      ...SHOT,
    },
  },
  {
    id: "yug-companies-house",
    kind: "record",
    title: "Yug Solutions Ltd",
    caption: "My company on the public register.",
    source: {
      label: "Companies House record",
      href: "https://find-and-update.company-information.service.gov.uk/company/16079546",
    },
    record: {
      register: "Companies House",
      reference: "16079546",
      facts: [
        { term: "Registered in", detail: "England and Wales" },
        { term: "Incorporated", detail: "November 2024" },
        { term: "Founder", detail: "Virendra Vyas" },
      ],
    },
  },
  {
    id: "article-ni-numbers",
    kind: "article",
    title: "My API Was Logging People's National Insurance Numbers. I Never Told It To.",
    caption: "How tax identifiers ended up in GovBridge's logs, and what keeps them out now.",
    source: {
      label: "dev.to",
      href: "https://dev.to/virendravyas/my-api-was-logging-peoples-national-insurance-numbers-i-never-told-it-to-2gn2",
    },
    project: "govbridge",
    article: { platform: "dev.to", published: "2026-08-25", minutes: 3 },
  },
  {
    id: "article-rate-limit",
    kind: "article",
    title: "I Rate-Limited My Own API. Then I Found a Way to Bypass It Myself.",
    caption: "Finding a way around my own rate limiting, and closing it.",
    source: {
      label: "dev.to",
      href: "https://dev.to/virendravyas/i-rate-limited-my-own-api-then-i-found-a-way-to-bypass-it-myself-2156",
    },
    project: "govbridge",
    article: { platform: "dev.to", published: "2026-08-23", minutes: 3 },
  },
  {
    id: "article-govbridge",
    kind: "article",
    title: "GovBridge UK: Why I Built a Unified API Gateway for UK Government Data",
    caption: "The problem GovBridge solves, in my own words.",
    source: {
      label: "dev.to",
      href: "https://dev.to/virendravyas/title-why-i-built-a-unified-api-gateway-for-uk-government-data-hmrc-companies-house-dvla-land-384c",
    },
    project: "govbridge",
    article: { platform: "dev.to", published: "2026-08-14", minutes: 1 },
  },
  {
    id: "portfolio-guard",
    kind: "code",
    title: "This site checks its own claims",
    caption:
      "Every build scans this site's content for wording and claims I've ruled out, such as skills I don't have, and fails if it finds one. The site, its CI and its Lighthouse budget are public.",
    source: {
      label: "Portfolio on GitHub",
      href: "https://github.com/Virendra-Vyas/Portfolio/blob/0a312e85d0344487120a49d0a66f56f8600cca90/web/scripts/check-content.mjs#L33-L52",
    },
    code: {
      language: "JavaScript",
      path: "web/scripts/check-content.mjs",
      firstLine: 33,
      commit: "0a312e8",
      text: "let failures = 0;\nfor (const file of files(ROOT)) {\n  readFileSync(file, \"utf8\")\n    .split(\"\\n\")\n    .forEach((line, index) => {\n      for (const pattern of banned) {\n        const match = line.toLowerCase().match(pattern);\n        if (match) {\n          failures++;\n          console.error(`${relative(ROOT, file)}:${index + 1}  \"${match[0]}\"  ${line.trim()}`);\n        }\n      }\n    });\n}\n\nif (failures > 0) {\n  console.error(`\\n${failures} banned term(s) found in content.`);\n  process.exit(1);\n}\nconsole.log(\"Content check passed.\");",
    },
  },
];

export function getEvidence(id: string): Evidence {
  const item = evidence.find((entry) => entry.id === id);
  if (!item) throw new Error(`Unknown evidence "${id}" in content/evidence.ts`);
  return item;
}

export const evidencePage: EvidencePage = {
  title: "Evidence",
  intro:
    "Claims are cheap. Everything here is something you can check yourself: the live product, a real response from its API, code at a pinned commit, what I've written, and the company register. Where work belongs to an employer or a client and isn't public, I say so rather than show a mock-up.",
  kindLabels: {
    screenshot: "Live page",
    video: "Demo video",
    code: "Code",
    response: "API response",
    article: "Article",
    record: "Public record",
  },
  capturedLabel: "Captured",
  verifyLabel: "Check it yourself",
  groups: [
    {
      heading: "GovBridge UK",
      intro: "My own product, live in early access.",
      ids: [
        "govbridge-demo",
        "govbridge-home",
        "govbridge-docs",
        "govbridge-status",
        "govbridge-health",
        "article-ni-numbers",
        "article-rate-limit",
        "article-govbridge",
      ],
    },
    { heading: "Stringline", intro: "A public proof of concept.", ids: ["stringline-confidence"] },
    {
      heading: "Yug Solutions Ltd",
      intro: "The company I founded in November 2024.",
      ids: ["yug-companies-house", "yug-ledger"],
    },
    { heading: "This site", intro: "Built in the open.", ids: ["portfolio-guard"] },
  ],
  notPublic: {
    heading: "What isn't public",
    intro:
      "This work belongs to an employer or a client. I won't publish their code or screens, or mock them up. I'm happy to walk through the architecture and the decisions in conversation.",
    items: [
      { title: "DeviceHub", href: "/work/devicehub/", reason: "Datascope Systems' product, where I'm Lead Software Engineer." },
      { title: "ConnectResearch", href: "/work/connectresearch/", reason: "A client engagement through Yug Solutions." },
      { title: "IntelliBooks", href: "/work/intellibooks/", reason: "Not currently commercially launched." },
    ],
  },
  overview: {
    heading: "At a glance",
    intro:
      "Something from every project on this page. Each card opens its source; the sections below show everything, with what each one shows and when it was captured.",
    ids: [
      "govbridge-demo",
      "govbridge-home",
      "govbridge-health",
      "article-rate-limit",
      "stringline-confidence",
      "yug-companies-house",
      "yug-ledger",
      "portfolio-guard",
    ],
  },
  deck: {
    heading: "Evidence, not claims",
    intro:
      "Real captures of the live product, its API answering, and code at a pinned commit. Each one opens where you can check it.",
    link: { label: "All the evidence", href: "/evidence/" },
    ids: [
      "govbridge-docs",
      "govbridge-health",
      "govbridge-home",
      "stringline-confidence",
      "govbridge-status",
      "yug-companies-house",
      "article-ni-numbers",
    ],
    hint: "Move across the cards to look around them. Each one opens its source.",
  },
  caseStudyHeading: "Evidence",
  caseStudyMore: "All the evidence",
};
