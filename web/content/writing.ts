import type { Writing } from "./schema";

export const writing: Writing = {
  title: "Writing",
  articlesHeading: "Articles",
  openSourceHeading: "Open source",
  linkPendingNote: "Link coming soon",
  intro: "Technical write-ups from my own integration work: what went wrong, what the documentation left out, and how I fixed it.",
  // Newest first, with titles and dates as published on dev.to.
  articles: [
    {
      title: "My API Was Logging People's National Insurance Numbers. I Never Told It To.",
      summary: "A privacy write-up: National Insurance numbers turning up in an API's logs when nothing was meant to record them.",
      platform: "dev.to",
      href: "https://dev.to/virendravyas/my-api-was-logging-peoples-national-insurance-numbers-i-never-told-it-to-2gn2",
      published: "2026-08-25",
    },
    {
      title: "I Rate-Limited My Own API. Then I Found a Way to Bypass It Myself.",
      summary: "Finding a way around my own API's rate limiting, and closing it.",
      platform: "dev.to",
      href: "https://dev.to/virendravyas/i-rate-limited-my-own-api-then-i-found-a-way-to-bypass-it-myself-2156",
      published: "2026-08-23",
    },
    {
      title: "GovBridge UK: Why I Built a Unified API Gateway for UK Government Data (HMRC, Companies House, DVLA, Land Registry)",
      summary: "Why I built GovBridge UK: one API in front of HMRC, Companies House, DVLA and Land Registry.",
      platform: "dev.to",
      href: "https://dev.to/virendravyas/title-why-i-built-a-unified-api-gateway-for-uk-government-data-hmrc-companies-house-dvla-land-384c",
      published: "2026-08-14",
    },
    {
      title: "Swagger UI Is Showing the Wrong Auth Requirement on Every Endpoint — Here's the Fix",
      summary: "Per-operation security requirements in Swashbuckle using an IOperationFilter.",
      platform: "dev.to",
      href: "https://dev.to/virendravyas/swagger-ui-is-showing-the-wrong-auth-requirement-on-every-endpoint-heres-the-fix-hlb",
      published: "2026-08-11",
    },
    {
      title: "Two JWT Bearer Schemes, One API: A Real ASP.NET Core Setup",
      summary: "Two JWT bearer schemes in one ASP.NET Core API, with MapInboundClaims = false.",
      platform: "dev.to",
      href: "https://dev.to/virendravyas/two-jwt-bearer-schemes-one-api-a-real-aspnet-core-setup-92k",
      published: "2026-08-11",
    },
    {
      title: "What HMRC's Fraud Prevention Headers Actually Require (That the Docs Don't Tell You)",
      summary: "Implementing HMRC's fraud prevention headers for Making Tax Digital APIs.",
      platform: "dev.to",
      href: "https://dev.to/virendravyas/what-hmrcs-fraud-prevention-headers-actually-require-that-the-docs-dont-tell-you-1kn9",
      published: "2026-08-11",
    },
    {
      title:
        "What building against HMRC's MTD APIs actually looks like in 2026 (the undocumented gotchas nobody warns you about)",
      summary: "The undocumented behaviour I ran into building against HMRC's Making Tax Digital APIs.",
      platform: "dev.to",
      href: "https://dev.to/virendravyas/what-building-against-hmrcs-mtd-apis-actually-looks-like-in-2026-the-undocumented-gotchas-nobody-dc",
      published: "2026-08-04",
    },
  ],
  // Listed only when there is a merged contribution to show.
  openSource: [],
};
