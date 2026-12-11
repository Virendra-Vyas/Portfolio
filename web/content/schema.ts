/**
 * Types every content file must satisfy. Components only ever render these shapes,
 * so a missing or misspelt field fails the type check rather than shipping.
 */

export type InternalHref = `/${string}`;
export type ExternalHref = `https://${string}` | `mailto:${string}`;

export type NavItem = {
  label: string;
  href: InternalHref;
};

export type ExternalLink = {
  label: string;
  href: ExternalHref;
};

/** A link that may point inside the site or out of it. */
export type AnyLink = {
  label: string;
  href: InternalHref | ExternalHref;
};

export type Site = {
  name: string;
  /** Short role line used in the header and page titles. */
  role: string;
  /** Default meta description. */
  description: string;
  /** Production origin, e.g. https://example.com. */
  url?: `https://${string}`;
  nav: NavItem[];
  contact: {
    email: string;
    links: ExternalLink[];
  };
  notFound: { title: string; linkLabel: string };
  /** Accessible name of the header's theme switch; it reports pressed when the dark theme is on. */
  themeToggleLabel: string;
  footer: {
    company: string;
    /** Companies House number. Shown only once confirmed. */
    companyNumber?: string;
    privacyNote: string;
    /** Pages kept out of the main navigation but still linked. */
    links: NavItem[];
  };
};

/** Icons are presentation, so content names them and lib/icons.tsx draws them. */
export type IconName =
  | "landmark"
  | "router"
  | "bot"
  | "store"
  | "calculator"
  | "map-pin"
  | "badge-check"
  | "calendar-clock"
  | "flask"
  | "repeat"
  | "bug"
  | "server-cog"
  | "terminal"
  | "workflow"
  | "gauge"
  | "user-check"
  | "plug"
  | "building"
  | "users"
  | "code"
  | "layout"
  | "database"
  | "cloud"
  | "shield"
  | "monitor"
  | "video"
  | "file-text"
  | "scroll"
  | "lock";

/* ------------------------------------------------------------------ Profile */

/** A label/value pair, rendered as a definition list. */
export type Fact = { term: string; detail: string; icon?: IconName };

export type ProofPoint = {
  /** The claim in a few words, e.g. "Zero-incident .NET 7 to .NET 10 migration". */
  title: string;
  detail: string;
  link: AnyLink;
};

export type Qualification = {
  title: string;
  institution: string;
  period: string;
};

export type Certification = {
  title: string;
  /** e.g. "In progress" or "August 2021". */
  note?: string;
};

/** A photo served as AVIF and WebP at each width, with a JPEG fallback at `fallbackWidth`. */
export type Photo = {
  /** Path prefix under public/; files are `${src}-${width}.${ext}`. */
  src: `/${string}`;
  alt: string;
  widths: number[];
  fallbackWidth: number;
  /** Intrinsic aspect ratio, so the image reserves its space before it loads. */
  aspect: { width: number; height: number };
};

export type Profile = {
  hero: {
    headline: string;
    summary: string;
  };
  photo: Photo;
  location: string;
  rightToWork: string;
  availability: string;
  workingArrangements: string[];
  /** Labels for location, right to work and availability where they are shown as facts. */
  factLabels: { location: string; rightToWork: string; availability: string };
  proofPoints: ProofPoint[];
  about: string[];
  education: Qualification[];
  certifications: Certification[];
  languages: string[];
};

/* ----------------------------------------------------------------- Timeline */

/** Month is 1-12. */
export type YearMonth = { year: number; month: number };

export type TimelineEntry = {
  organisation: string;
  role: string;
  start: YearMonth;
  /** Omitted while the role is current. */
  end?: YearMonth;
  kind: "employment" | "company" | "freelance";
  summary: string;
  /** Case study for this role, if there is one. */
  caseStudy?: InternalHref;
  /** Title of a further-work card for this role, used for CV bullet points when there is no case study. */
  project?: string;
};

/* ------------------------------------------------------------- Case studies */

export type StatusTone = "live" | "production" | "prototype" | "complete" | "notLaunched";

export type Status = {
  tone: StatusTone;
  label: string;
};

/** A titled block of write-up. Paragraphs render first, then the bullet list. */
export type Section = {
  heading: string;
  paragraphs?: string[];
  points?: string[];
};

export type Diagram = {
  /** Path under /public, e.g. "/diagrams/govbridge.svg". */
  src: InternalHref;
  /** Full text alternative describing what the diagram shows. */
  description: string;
  /** Intrinsic size from the SVG viewBox, so the browser reserves space and nothing shifts. */
  width: number;
  height: number;
};

export type CaseStudy = {
  slug: string;
  title: string;
  /** What the system is, drawn on its card and header. */
  icon: IconName;
  /** One or two sentences for cards and meta descriptions. */
  summary: string;
  role: string;
  /** Employer, client or company, and the engagement type. */
  context: string;
  period: string;
  status: Status;
  featured: boolean;
  /** Ascending order on the Work index. */
  order: number;
  tech: string[];
  links: ExternalLink[];
  diagram?: Diagram;
  problem: Section;
  whatIDid: Section[];
  outcome: Section;
  honestStatus: Section;
  /** Only where I have said what comes next. */
  next?: Section;
  /** For work with nothing public to show: says so plainly, instead of an evidence gallery. */
  evidenceNote?: string;
};

/* -------------------------------------------------------- Shorter work cards */

export type ProjectCard = {
  title: string;
  context: string;
  period?: string;
  summary: string;
  points: string[];
  tech: string[];
  links: ExternalLink[];
};

/* ------------------------------------------------------------------- Skills */

export type SkillGroup = {
  name: string;
  icon: IconName;
  items: string[];
  /** Where the skill was used, so a reader can check it. */
  evidence: AnyLink[];
};

/* ----------------------------------------------------------------------- AI */

export type AiPractice = {
  heading: string;
  icon: IconName;
  body: string;
  evidence?: AnyLink;
};

export type AiPage = {
  title: string;
  intro: string;
  practices: AiPractice[];
};

/* ----------------------------------------------------------------- Evidence */

/**
 * Something a visitor can check for themselves: a capture of a live page, a real API response, code at a
 * pinned commit, an article, a public record. Every item names its source, and captures carry the date
 * they were taken, because a screenshot is only evidence of what the page showed on that day.
 */
type EvidenceBase = {
  /** Anchor on the evidence page, e.g. "govbridge-home". */
  id: string;
  title: string;
  caption: string;
  /** Where to verify it. */
  source: ExternalLink;
  /** The case study it supports, if any. */
  project?: string;
  /** YYYY-MM-DD the capture was taken, for anything that could have changed since. */
  capturedOn?: string;
};

export type Evidence =
  | (EvidenceBase & {
      kind: "screenshot";
      /** Path prefix under public/; files are `${src}-${width}.avif|webp` and `${src}-1440.jpg`. */
      image: { src: InternalHref; alt: string; width: number; height: number; url: string };
    })
  | (EvidenceBase & {
      kind: "video";
      video: { src: InternalHref; poster: InternalHref; captions: InternalHref; width: number; height: number; transcript: string };
    })
  | (EvidenceBase & {
      kind: "code";
      code: { language: string; path: string; firstLine: number; commit: string; text: string };
    })
  | (EvidenceBase & {
      kind: "response";
      response: { request: string; status: string; body: string };
    })
  | (EvidenceBase & { kind: "article"; article: { platform: string; published: string; minutes: number } })
  | (EvidenceBase & { kind: "record"; record: { register: string; reference: string; facts: Fact[] } });

export type EvidenceKind = Evidence["kind"];

export type EvidencePage = {
  title: string;
  intro: string;
  /** Labels for each kind, shown on cards and as filters. */
  kindLabels: Record<EvidenceKind, string>;
  capturedLabel: string;
  verifyLabel: string;
  groups: { heading: string; intro?: string; ids: string[] }[];
  notPublic: { heading: string; intro: string; items: { title: string; href: InternalHref; reason: string }[] };
  /** The 3D deck at the top of the evidence page: a few artefacts from each project. */
  overview: { heading: string; intro: string; ids: string[] };
  /** The 3D deck on the home page. */
  deck: { heading: string; intro: string; link: AnyLink; ids: string[]; hint: string };
  /** The evidence block on a case study. */
  caseStudyHeading: string;
  caseStudyMore: string;
};

/* ------------------------------------------------------------------ Writing */

export type Article = {
  title: string;
  summary: string;
  platform: string;
  /** Omitted until the URL is confirmed. */
  href?: ExternalHref;
  /** Publication date, YYYY-MM-DD. */
  published?: string;
};

export type OpenSourceContribution = {
  title: string;
  project: string;
  summary: string;
  href: ExternalHref;
};

export type Writing = {
  title: string;
  intro: string;
  articlesHeading: string;
  openSourceHeading: string;
  /** Shown on an article card while its URL is still to be added. */
  linkPendingNote: string;
  articles: Article[];
  openSource: OpenSourceContribution[];
};

/* --------------------------------------------------------------------- Home */

/** A measured change, drawn to scale: values are percentages of the same quantity before and after. */
export type Outcome = {
  label: string;
  icon: IconName;
  before: string;
  after: string;
  /** For a bar drawn to scale; omit when the change is not a percentage. */
  scale?: { from: number; to: number };
  /** A short qualifier shown under the change. */
  note?: string;
  source: AnyLink;
};

export type SectionCopy = {
  heading: string;
  intro?: string;
  link?: AnyLink;
};

/** Something built under my company: its own product, or client work done through it. */
export type Venture = {
  name: string;
  /** "company" for my own products, "freelance" for client work through the company. */
  kind: "company" | "freelance";
  icon: IconName;
  /** A short label, e.g. "Own product" or "Client work". */
  label: string;
  role: string;
  detail: string;
  href: InternalHref;
};

/** A headline number. The label says in words what it counts, including "about" where it is approximate. */
export type Stat = {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  icon: IconName;
  kind: "employment" | "company" | "freelance";
};

/** Years of commercial use, drawn to scale. `label` says it in words, including "about" where it is approximate. */
export type SkillYears = { skill: string; years: number; label: string };

export type HomePage = {
  statsLabel: string;
  stats: Stat[];
  marqueeLabel: string;
  /** Labels for the strip's pause button (WCAG 2.2.2: moving content needs a way to stop it). */
  marqueeControls: { pause: string; play: string };
  /** The core stack, scrolled across the hero. Every item is in content/skills.ts. */
  marquee: string[];
  trace: {
    heading: string;
    caption: string;
    legendLabel: string;
    /** Read out by the crosshair for a month with no role running (the year of my MSc). */
    gapNote: string;
    periodLabel: string;
    durationLabel: string;
    /** Appended to the duration of a role that is still running. */
    soFar: string;
    caseStudyLink: string;
  };
  outcomes: SectionCopy & { items: Outcome[] };
  primaryAction: AnyLink;
  secondaryAction: AnyLink;
  cvAction: AnyLink;
  work: SectionCopy;
  founder: SectionCopy & {
    company: string;
    facts: Fact[];
    venturesLabel: string;
    ventures: Venture[];
  };
  experience: SectionCopy & {
    yearsHeading: string;
    yearsCaption: string;
    groupsHeading: string;
    /** Names of the skill groups (content/skills.ts) shown on the home page, in order. */
    groups: string[];
  };
  contact: SectionCopy;
};

/* --------------------------------------------------------------------- Work */

export type WorkPage = {
  title: string;
  intro: string;
  caseStudies: SectionCopy;
  furtherWork: SectionCopy;
  /** Labels used by the case study template. */
  labels: {
    backToWork: string;
    role: string;
    context: string;
    period: string;
    technologies: string;
    whatIDid: string;
    diagramHeading: string;
    diagramDescription: string;
    diagramFullSize: string;
    nextCaseStudy: string;
    viewAsJson: string;
    /** Introduces the career-trace strip on a case study. */
    inCareer: string;
  };
};

/* -------------------------------------------------------------------- About */

export type AboutPage = {
  title: string;
  storyHeading: string;
  timelineHeading: string;
  /** Label for an entry with no end date. */
  presentLabel: string;
  caseStudyLinkLabel: string;
  skillsHeading: string;
  skillsIntro: string;
  evidenceLabel: string;
  credentialsHeading: string;
  educationHeading: string;
  certificationsHeading: string;
  languagesHeading: string;
};

/* ------------------------------------------------------------------ Contact */

export type ContactForm = {
  heading: string;
  intro: string;
  fields: { name: string; email: string; message: string; honeypot: string };
  hints: { email: string; message: string };
  submit: string;
  sending: string;
  service: { checking: string; ready: string; unreachable: string };
  errorSummary: string;
  sent: { heading: string; body: string };
  rateLimited: string;
  failed: string;
  fallbackLink: string;
  fallbackSubject: string;
  privacy: string;
};

export type ContactPage = {
  title: string;
  intro: string;
  routesHeading: string;
  emailLabel: string;
  arrangementsHeading: string;
  form: ContactForm;
};

/* ---------------------------------------------------------------- API page */

export type ApiPageCopy = {
  title: string;
  eyebrow: string;
  intro: string;
  howHeading: string;
  howPoints: string[];
  endpointsHeading: string;
  openapiLink: AnyLink;
  labels: {
    send: string;
    sending: string;
    copy: string;
    copied: string;
    caseStudy: string;
    response: string;
    error: string;
  };
  /** Short teaser used on the home page. */
  teaser: SectionCopy;
  /** Status line shown on the home page console; the endpoint is static, so it always answers 200. */
  teaserStatus: string;
};

/* ----------------------------------------------------------------------- CV */

export type CvCopy = {
  title: string;
  /** The generated PDF, committed under /public. */
  pdf: AnyLink;
  viewOnline: AnyLink;
  headings: {
    summary: string;
    achievements: string;
    experience: string;
    skills: string;
    writing: string;
    education: string;
    certifications: string;
    languages: string;
  };
  presentLabel: string;
  websiteLabel: string;
  footnote: string;
};
