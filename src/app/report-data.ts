/* ==========================================================================
   REPORT DATA  ·  Edgard El Chaar, DDS, PC
   --------------------------------------------------------------------------
   This is the only file that changes between reporting cycles, unless the
   structure changes. Edit figures and narrative strings below.

   CADENCE — weekly, Monday to Sunday, permanent.
     This report covers November 30 – December 6 against November 23 – 29.

   STRUCTURE. page.tsx is server-rendered and reads:
     R.compared, scoreboard.weeks, and per scoreboard row group / trend / fmt;
     R.engagement (visits and engaged visits by source). Trend arrays run
     oldest to newest; the last value is this week. Points older than the
     week before are as last reported (the ledgers); the week before is
     re-read this cycle; short link weeks are all read December 7.

   API PULLS. All 4 figures read through the APIs on December 7, 10:17 AM
     New York, by the scripts in the NYCDS repo, each run with --client eec.
     Each pull re-reads November 23 – 29 in the same run, and GA4 leaves out
     our own traffic in every report. Stories, reel retention and last
     week's per-piece Instagram figures from the Metricool connector, the
     same morning.

   COMPARISON COLUMN RESTATED. November 23 – 29 as read on December 7:
     Instagram interactions 180 against the 166 deployed, views 7,495 against
     7,479, reach per day 592 against 591, engagement rate 4.34% against
     4.01%. Search impressions 2,685 against 2,684; clicks, click rate and
     US position unchanged. GA4 sessions 246 against 245 (direct 148
     against 147); new visitors 210 and Google 79 unchanged.

   SHORT LINKS. All 5 weeks read December 7 (the rule since November 9).
     November 2 – 29 read the same as on November 30, so no week was
     restated and both short link rows pass the trend-shift guard.

   THIS WEEK. Google's November 2026 core update ran November 10 – 24, and
     Google has announced a December core update with no date. Walter
     confirmed that no email and no paid advertising ran November 30 –
     December 6.

   SOCIAL — drafted by Figment from Metricool in the social team’s voice. The
     social lead’s write-up follows after review; replace it then and re-check
     any figure it changes.

   ENCODING — literal characters for apostrophes, dashes and the minus sign.
     No \u escapes. Mixing the two made string edits fail silently before.

   Nothing here is estimated or inferred. Every value is carried from a source
   pull, or is plain arithmetic on two figures already present.

   SOURCE WINDOWS:
     Instagram (Metricool API)        Nov 30 – Dec 6 and Nov 23 – 29, both read
                                      Dec 7. Points older than Nov 23 from the
                                      Metricool ledger
     Search Console (API)             Nov 30 – Dec 6 and Nov 23 – 29, both read
                                      Dec 7. US position from the US-filtered
                                      daily rows, weighted by impressions
     Website (GA4 Data API)           Nov 30 – Dec 6 and Nov 23 – 29, both read
                                      Dec 7, property 521198918, our own
                                      traffic filtered out
     Short links (Short.io API)       all 5 weeks read Dec 7. Path view, All
                                      clicks, /* filtered out in the query
     Podcast (Buzzsprout)             overview, agent and location CSVs
                                      exported Dec 7, against the Nov 30
                                      baselines, lifetime 5,864 and agent
                                      total 5,858
     Email (Constant Contact)         no campaign sent Nov 30 – Dec 6; the Nov 5
                                      campaign as read Nov 9
     Trend history                    Nov 2 – 22 from the ledgers, as
                                      reported; Nov 23 – 29 re-read Dec 7;
                                      Nov 30 – Dec 6 read Dec 7. Short links: all
                                      weeks Dec 7
   ========================================================================== */

type Variant = "client" | "internal";
export const VARIANT: Variant =
  process.env.NEXT_PUBLIC_REPORT_VARIANT === "internal" ? "internal" : "client";
export const IS_INTERNAL: boolean = VARIANT === "internal";

type SectionDef = { id: string; label: string; internalOnly?: boolean; clientOnly?: boolean };

export const ALL_SECTIONS: SectionDef[] = [
  { id: "brief", label: "The brief" },
  { id: "scoreboard", label: "The week in numbers" },
  { id: "period", label: "Daily visitors" },
  { id: "engaged", label: "Visits that engaged" },
  { id: "worked", label: "What worked" },
  { id: "social", label: "Social" },
  { id: "attention", label: "Needs attention", internalOnly: true },
  { id: "learned", label: "What we learned", internalOnly: true },
  { id: "moves", label: "Next moves", internalOnly: true },
  /* `plan` was the client-voice twin of `moves`. With the client build no longer
     carrying it, it is internal-only and duplicates `moves`; drop it from this
     array entirely once that is confirmed. */
  { id: "plan", label: "The plan", internalOnly: true },
  { id: "detail", label: "Detail" },
];

export const NAV = ALL_SECTIONS.filter((x) => (IS_INTERNAL ? !x.clientOnly : !x.internalOnly));
const ORDINALS = ["One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
export const numOf = (id: string) => ORDINALS[NAV.findIndex((n) => n.id === id)] ?? "";
export const has = (id: string) => NAV.some((n) => n.id === id);

/* ---------------------------------------------------------------- THE LEAD */
/* The masthead, restructured November 2. It used to be one prose paragraph set
   at display size, which carried 3 separate facts and gave the week's biggest
   figures no more weight than the words around them. It now runs kicker,
   headline, deck, figures.

   THE HEADLINE IS ONE IDEA. Keep it under about 16 words and on a single
   claim; the measure is 22ch and it is meant to break over 3 lines. Anything
   longer re-creates the paragraph this replaced.

   EVERY FIGURE HERE IS CLIENT-VISIBLE, in both builds — `figures` and
   `figureNote` are not variant-filtered. Only `internalNote` is.

   This week leads on the website: more visits came from Google search, and
   more began on the doctor pages (Walter chose this over leading on the
   restored articles, December 7). Instagram fell back after the Thanksgiving
   week and stays out of the masthead. */
const LEAD = {
  kicker: "Website",
  headline: "More visits came from Google search this week.",
  deck: "Visits from Google search rose to 88 from 79, and visits that began on the doctor pages rose to 42 from 29. Google showed the site 4,914 times, up from 2,685.",
  figures: [
    { v: "88", l: "Visits from Google search" },
    { v: "42", l: "Visits starting on the doctor pages" },
    { v: "4,914", l: "Appearances in Google" },
  ],
  figureNote: "Against 79, 29 and 2,685 the week before.",
  internalNote:
    "Website leads the masthead (Walter’s choice): Google visits 79 to 88, doctor page landings 29 to 42, impressions 2,685 to 4,914. Restored articles in results 17 to 39 (24 not there the week before, 2 dropped out), search clicks 55 to 58. US position 29.71 to 52.89 as the new articles entered far down (the query periodontal therapy 369 impressions at 94.55); weighted by impressions the articles went 29.20 to 52.73, the 15 in results both weeks 29.20 to 33.15, and every other page together 8.63 to 9.04. Name searches back near the top: edgard el chaar 16.82 to 1.50 with 5 clicks. Doctor page landings 29 to 42, engaged sessions 82 to 86. Instagram fell back: interactions 180 to 22, reach per day 592 to 176, views 7,495 to 3,710, with 1 reel and 1 post against 3 reels and 1 post; followers up 10. Booking short links 45 to 23, homepage link 9 to 17. Podcast 3. No email, no paid advertising.",
};

/* --------------------------------------------------------------- THE BRIEF */
/* Two separate arrays, not one array with `client` overrides. The old shape
   fell back to the internal wording whenever an item had no override, which is
   how internal copy reached the client build once already; and it forced both
   builds to share a grouping, which stopped working once the client brief
   wanted Email and Podcast as their own columns. The grid is auto-fit, so the
   two arrays no longer have to be the same length. */
type BriefItem = { role: string; text: string };

const BRIEF_CLIENT: BriefItem[] = [
  {
    role: "Search",
    text: "39 of the 43 restored articles now appear in Google results, up from 17, and the site appeared 4,914 times, up from 2,685. Searches brought 58 clicks to the site, against 55.",
  },
  {
    role: "Website",
    text: "Visits from Google search rose to 88 from 79. Visits that began on the doctor pages rose to 42 from 29, and visits that engaged with the site to 86 from 82.",
  },
  {
    role: "Instagram",
    text: "The account gained 10 followers to reach 3,380. The December 4 reel on hospitality in dentistry reached 488 accounts, with an engagement rate of 4.10%.",
  },
];

const BRIEF_INTERNAL: BriefItem[] = [
  {
    role: "What improved",
    text: "Search: restored articles in results 17 to 39, impressions 2,685 to 4,914, clicks 55 to 58, Google visits 79 to 88. Name searches: edgard el chaar 16.82 to 1.50 (5 clicks), dr edgard el chaar 20.65 to 1.33. Core pages week on week: Dental Services 7.66 to 4.85, About 6.14 to 4.10, /doctors/ 13.22 to 9.17, Dr. El Chaar’s profile 7.36 to 5.86. Doctor page landings 29 to 42, doctor titles 72 to 122 views, engaged sessions 82 to 86, engagement time per active user 30.1 to 33.9 seconds. New users on the 404 page 10 to 0. Homepage short link 9 to 17. Followers up 10.",
  },
  {
    role: "What softened",
    text: "US position 29.71 to 52.89 and click rate 2.05% to 1.18%, from the new articles entering far down. Against November 2 – 8, the last full week before the core update, the homepage reads 3.21 to 7.06 and Locations 3.57 to 9.80 (all searches), though site clicks are 48 to 58. Instagram: interactions 180 to 22, reach per day 592 to 176, views 7,495 to 3,710, engagement rate 4.34% to 1.79%, accounts engaged 183 to 64. Booking short links 45 to 23 (Midtown 38 to 12). Article landings 37 to 24. Podcast 3, from 7.",
  },
  {
    role: "Next action",
    text: "Plan December Instagram around podcast excerpts and Dr. El Chaar’s own messages, and book the next episode. Keep reading search against November 2 – 8 by page group, and watch for the December core update, announced with no date. Ask Walter where the booking and homepage links are posted. Fix the Sobol title, unpublish Hello world (1 view this week), and confirm /copy-of-dr-edgard-el-chaar and /author/lbm.",
  },
];

export const R = {
  client: "Edgard El Chaar, DDS, PC",
  studio: "Figment Creative",
  period: "November 30 – December 6, 2026",
  compared: "Compared with November 23 – 29",
  context: "November 30 – December 6, 2026 · compared with the week before",

  meta: [
    { k: "This week", v: "November 30 – December 6, 2026" },
    { k: "Compared with", v: "November 23 – 29, 2026" },
    { k: "Both weeks", v: "7 days, Monday to Sunday" },
  ],

  /* The masthead lead. page.tsx renders kicker, headline, deck and figures from
     here; only `internalNote` is held back from the client build. */
  lead: LEAD,

  /* The brief columns under the masthead. Picked by variant here, so page.tsx
     has nothing to fall back to. */
  brief: {
    title: "The Brief",
    lede: "The week in figures.",
    items: IS_INTERNAL ? BRIEF_INTERNAL : BRIEF_CLIENT,
  },

  /* ---------------------------------------------------- THE PERIOD CHART */
  period_: {
    lede: "New visitors to the website each day, this week and the week before.",
    bandA: "Previous week · Nov 23 – 29",
    bandB: "This week · Nov 30 – Dec 6",
    /* GA4 API pull, both weeks read December 7 with our own traffic filtered
       out. The previous week re-reads unchanged at 210. `shade` marks the
       previous week. */
    daily: [
      { d: "Nov 23", v: 38, shade: true },
      { d: "Nov 24", v: 31, shade: true },
      { d: "Nov 25", v: 30, shade: true },
      { d: "Nov 26", v: 22, shade: true },
      { d: "Nov 27", v: 29, shade: true },
      { d: "Nov 28", v: 24, shade: true },
      { d: "Nov 29", v: 36, shade: true },
      { d: "Nov 30", v: 21 },
      { d: "Dec 1", v: 21 },
      { d: "Dec 2", v: 33 },
      { d: "Dec 3", v: 47 },
      { d: "Dec 4", v: 37 },
      { d: "Dec 5", v: 18 },
      { d: "Dec 6", v: 29 },
    ],
    note:
      "206 new visitors against 210, sessions 246 to 269, engaged sessions 82 to 86, engagement time per active user 30.1 to 33.9 seconds. Direct new users 142 to 143 and Google’s 54 to 48; desktop new users 152 to 159, mobile 58 to 46, tablet 1. December 3 had 47 new visitors and 64 sessions with 16 engaged; December 5 had 18 new visitors. Article landings 24 on 12 addresses, 22 new users, 12 engaged, against 37, 35 and 16. Doctor page landings 42 against 29. No new users reached the 404 page, against 10, and the guessed addresses took no landings.",
    noteClient:
      "206 new visitors this week, against 210 the week before, with December 3 the busiest day at 47.",
  },

  /* ------------------------------------------------- VISITS THAT ENGAGED */
  engagement: {
    title: "Which visits engaged",
    lede: "Every visit to the website this week, by where it came from. The darker part of each bar is the visits that engaged with the site.",
    /* GA4 API pull, November 30 – December 6, our own traffic filtered out.
       Other sources combines 12 sources with 26 sessions and 13 engaged;
       seconds are engagement time divided by sessions, 1,201 ÷ 26 = 46. 2
       sessions with no source are left out of the 3 rows. */
    rows: [
      { label: "Direct", sessions: 154, engaged: 20, seconds: 9 },
      { label: "Google search", sessions: 88, engaged: 53, seconds: 54 },
      { label: "Other sources", sessions: 26, engaged: 13, seconds: 46 },
    ],
    note:
      "Direct 154 sessions with 20 engaged, 13.0%, averaging 9.0 seconds, against 148, 21 and 6.0. Google 88 sessions averaging 54.5 seconds against 61.3, 60.2% engaged. Other sources: 12 sources, 26 sessions, 13 engaged: Bing 8 (5 engaged, 60.5 seconds on average), universe-static.elfsightcdn.com 4 (Elfsight runs the site’s virtual assistant and, since December 4, the homepage reviews widget; 1 returning user, 2 engaged), aocr.org 2, later-linkinbio 2 (a Later link-in-bio page, 1 returning user; the Instagram bio link itself is /website), practicefinder.newpatientsinc.com 2, Yahoo 2 (both engaged, 193.5 seconds on average), and 1 each from campaignlp.constantcontact.com, DuckDuckGo, linkedin.com, local.yobi.com, search.brave.com and serpcraft.online. serpcraft.online is most likely a spam referral: it stays in this week’s figures, and the GA4 pull leaves it out from next week (Walter, December 7). Our own visits stay filtered out: eec-prototype.vercel.app and figmentcreative.com.",
    noteClient:
      "Google search sent 88 visits, which averaged 54 seconds on the site, and 53 of them engaged. Bing, Yahoo, DuckDuckGo and Brave added 12 more search visits, 9 of which engaged.",
  },

  /* ------------------------------------------------------------ SCOREBOARD */
  scoreboard: {
    lede: "Each measure this week and the week before, with its trend over the last 5 weeks. This week is the plum dot.",
    weeks: ["Nov 2", "Nov 9", "Nov 16", "Nov 23", "Nov 30"],
    cols: [
      { label: "This week", sub: "Nov 30 – Dec 6" },
      { label: "Previous week", sub: "Nov 23 – 29" },
    ],
    rows: [
      /* Groups render in the order the rows appear. Search leads (appearances,
         clicks and restored articles in results all grew), then Website,
         Short links, Instagram and Podcast; within each group the rows that
         grew come first. Every row note carries the context that explains the
         figure. Short link weeks are all read December 7 (see the header). */
      {
        k: "Search impressions",
        note: "Times the site appeared in Google results. 39 of the 43 restored articles now appear, up from 17",
        group: "Search", fmt: "int",
        trend: [498, 1094, 2458, 2685, 4914],
        cells: [{ v: "4,914", c: "+83.0%", dir: "up" }, { v: "2,685", c: "", dir: "flat" }],
      },
      {
        k: "Search clicks",
        note: "Clicks from Google results to the site. The homepage took 27 and the Locations page 10",
        group: "Search", fmt: "int",
        trend: [48, 58, 60, 55, 58],
        cells: [{ v: "58", c: "+5.5%", dir: "up" }, { v: "55", c: "", dir: "flat" }],
      },
      {
        k: "Search click rate",
        note: "Share of people who saw the site in Google and clicked through. Appearances rose 83% to 4,914 while clicks grew to 58, so the share is lower",
        group: "Search", fmt: "pct",
        trend: [9.64, 5.30, 2.44, 2.05, 1.18],
        cells: [{ v: "1.18%", c: "−0.87 points", dir: "down" }, { v: "2.05%", c: "", dir: "flat" }],
      },
      {
        k: "Average search position",
        note: "US searches only, and lower is better. 24 restored articles that were not in results the week before now appear, most of them far down the results for broad searches such as periodontal therapy, which raises the average",
        group: "Search", fmt: "pos",
        trend: [4.51, 8.23, 13.88, 29.71, 52.89],
        cells: [{ v: "52.89", c: "from 29.71", dir: "down" }, { v: "29.71", c: "", dir: "flat" }],
      },
      {
        k: "Visits from Google search",
        note: "Visits from Google averaged 54 seconds on the site, and 53 of the 88 engaged",
        group: "Website", fmt: "int",
        trend: [83, 78, 86, 79, 88],
        cells: [{ v: "88", c: "+11.4%", dir: "up" }, { v: "79", c: "", dir: "flat" }],
      },
      {
        k: "Website new visitors",
        note: "Close to the week before, 210. The busiest day was December 3, with 47",
        group: "Website", fmt: "int",
        trend: [218, 252, 181, 210, 206],
        cells: [{ v: "206", c: "−1.9%", dir: "down" }, { v: "210", c: "", dir: "flat" }],
      },
      {
        k: "Homepage link clicks",
        note: "Clicks on the short link to the homepage, up from 9",
        group: "Short links", fmt: "int",
        trend: [57, 43, 16, 9, 17],
        cells: [{ v: "17", c: "+88.9%", dir: "up" }, { v: "9", c: "", dir: "flat" }],
      },
      {
        k: "Booking link clicks",
        note: "Upper East Side 11, up from 7, and Midtown 12. The week before, 45, was the most in the 5 weeks shown",
        group: "Short links", fmt: "int",
        trend: [15, 23, 7, 45, 23],
        cells: [{ v: "23", c: "−48.9%", dir: "down" }, { v: "45", c: "", dir: "flat" }],
      },
      {
        k: "Followers",
        note: "Up 10 on the week, to 3,380",
        group: "Instagram", fmt: "int",
        trend: [3352, 3362, 3361, 3370, 3380],
        cells: [{ v: "3,380", c: "+10", dir: "up" }, { v: "3,370", c: "+9", dir: "flat" }],
      },
      {
        k: "Instagram interactions",
        note: "Likes, comments, saves and shares. The December 4 reel drew 20. The week before included Dr. El Chaar’s Thanksgiving message, which drew 89",
        group: "Instagram", fmt: "int",
        trend: [127, 66, 38, 180, 22],
        cells: [{ v: "22", c: "−87.8%", dir: "down" }, { v: "180", c: "", dir: "flat" }],
      },
      {
        k: "Instagram reach per day",
        note: "Average accounts reached each day. The December 4 reel reached 488 accounts. The week before included the November 24 excerpt, which has now reached 1,704",
        group: "Instagram", fmt: "int",
        trend: [388, 340, 197, 592, 176],
        cells: [{ v: "176", c: "−70.3%", dir: "down" }, { v: "592", c: "", dir: "flat" }],
      },
      {
        k: "Instagram views",
        note: "Metricool’s account total for every format. The December 4 reel took 648. The week before included the November 24 excerpt, which has now taken 2,092",
        group: "Instagram", fmt: "int",
        trend: [7580, 7359, 3865, 7495, 3710],
        cells: [{ v: "3,710", c: "−50.5%", dir: "down" }, { v: "7,495", c: "", dir: "flat" }],
      },
      {
        k: "Instagram engagement rate",
        note: "Interactions divided by the week’s total reach. On its own reach, the December 4 reel came in at 4.10%",
        group: "Instagram", fmt: "pct",
        trend: [4.68, 2.77, 2.76, 4.34, 1.79],
        cells: [{ v: "1.79%", c: "−2.55 points", dir: "down" }, { v: "4.34%", c: "", dir: "flat" }],
      },
      {
        k: "Podcast downloads",
        note: "No new episode has gone out since October 29. Lifetime downloads now stand at 5,867",
        group: "Podcast", fmt: "int",
        trend: [44, 11, 7, 7, 3],
        cells: [{ v: "3", c: "−57.1%", dir: "down" }, { v: "7", c: "", dir: "flat" }],
      },
    ],
  },

  /* ----------------------------------------------------------- WHAT WORKED */
  worked: {
    lede: "The December 4 reel reached 488 accounts and drew 20 interactions: 16 likes, 1 comment, 2 shares and 1 save. It held 32.0% of viewers past 3 seconds and averaged 8.9 of its 69 seconds watched, 12.9%. The December 4 post on gum disease reached 105 with 2 interactions. The 2 new pieces took 1,001 of the account’s 3,710 views.",
    ledeClient: "The December 4 reel on hospitality in dentistry reached 488 accounts and drew 20 interactions, an engagement rate of 4.10%.",
    /* The title is the reel caption's first line, verbatim. */
    hero: {
      url: "https://www.instagram.com/reel/DgifDCFBnKC/",
      title: "Hospitality isn’t just reserved for the world’s finest hotels and restaurants.",
      date: "December 4",
      format: "Reel",
      stats: [
        { v: "648", l: "Views" },
        { v: "488", l: "Reach" },
        { v: "20", l: "Interactions" },
        { v: "4.10%", l: "Engagement" },
      ],
      why:
        "A reel on why hospitality has an important place in dentistry. For Dr. El Chaar, the patient experience matters as much as clinical excellence, from making patients feel welcome to taking the time to walk them through their treatment. It reached 488 accounts and drew 20 interactions, among them 1 comment, 2 shares and 1 save. Its engagement rate, interactions divided by reach, was 4.10%.",
    },
    /* Every feed piece of the week gets a card. Titles are verbatim fragments
       of each caption's opening. */
    gallery: [
      {
        url: "https://www.instagram.com/p/DgikVRpGJ-j/",
        title: "No cavities does not always mean your mouth is completely healthy.",
        date: "December 4", format: "Feed post", views: 353, reach: 105, interactions: 2,
      },
    ],
    galleryNote:
      "The December 4 post explained that gum disease can develop even in a mouth that has never had a cavity, and invited followers to schedule a periodontal evaluation.",
  },

  /* ---------------------------------------------------------------- SOCIAL */
  /* Drafted by Figment for November 30 – December 6 from the Metricool pull,
     in the social team’s usual voice. The social lead’s write-up follows
     after review: replace it then, and re-check any figure it changes. */
  social: {
    title: "Social",
    lede: "How Instagram performed this week.",
    items: [
      "The account gained 10 followers this week and stands at 3,380, and 64 accounts engaged with the content.",
      "The December 4 reel on hospitality in dentistry reached 488 accounts and drew 20 interactions, among them 1 comment, 2 shares and 1 save, an engagement rate of 4.10%.",
      "The December 4 post reminded followers that a mouth with no cavities is not always a healthy one, and invited them to schedule a periodontal evaluation. Stories added 620 impressions.",
    ],
    takeaway:
      "The hospitality reel drew the week’s strongest response, 20 interactions from 488 accounts reached, an engagement rate of 4.10%.",
  },

  /* -------------------------------------------------------- NEEDS ATTENTION */
  attention: {
    lede: "8 things worth a second look, each labeled so it is clear which to act on and which to note.",
    items: [
      {
        tag: "Real gap",
        title: "Instagram fell back after the Thanksgiving week",
        body:
          "Interactions 180 to 22, reach per day 592 to 176, views 7,495 to 3,710, engagement rate 4.34% to 1.79%, accounts engaged 183 to 64. 1 reel and 1 post went out, against 3 reels and 1 post. The December 4 reel: 648 views, 488 reach, 20 interactions, 4.10%, but 32.0% past 3 seconds and 8.9 of 69 seconds watched on average, 12.9%. The December 4 post: 353 views, 105 reach, 2 interactions. Followers up 10 to 3,380; Metricool’s gained and lost series reads 12 and 3, which does not net to 10. Stories 4, 620 impressions, 154 average reach, against 7, 825 and 115.",
      },
      {
        tag: "Note",
        title: "39 of the 43 restored articles in Google, and the average position follows them down",
        body:
          "Restored articles with impressions 17 to 39, on 4,285 impressions and 15 clicks: 24 were not in results the week before, and symptoms-of-gum-disease and laser-gum-lifts dropped out. Still missing: those 2, all-on-4-vs-all-on-6-dental-implants and how-often-should-you-get-teeth-cleaned. They enter far down: what-is-periodontal-therapy 620 impressions at 89.66, all-on-6 444 at 80.61; the query periodontal therapy 369 at 94.55, all on 6 dental implants 161 at 85.38. 17 of the 24 new ones sit past position 50. Weighted by impressions the articles went 29.20 to 52.73, the 15 in results both weeks 29.20 to 33.15 (how-painful-is-a-sinus-lift 9.60 to 16.53, sinus-lift-long-term-side-effects 11.12 to 18.74), and every other page together 8.63 to 9.04 (all searches, page rows). US daily position 29.2 on November 30 to 64.5 on December 6 as US daily impressions rose 278 to 643. US position 29.71 to 52.89, click rate 2.05% to 1.18%, clicks 55 to 58. Desktop 47.16 to 66.49, mobile 11.12 to 19.53.",
      },
      {
        tag: "Real gap",
        title: "Main pages still sit lower than before the core update",
        body:
          "Google’s November core update ran November 10 – 24, and November 30 – December 6 is the first report week mostly past its 1-week wait. Google advises comparing with a week before the rollout, November 2 – 8. Against that week (all searches): homepage 3.21 to 7.06, Locations 3.57 to 9.80, Dental Services 3.26 to 4.85, About 3.66 to 4.10. Site clicks 48 against 58 now, Google visits 83 against 88. Week on week most core pages moved up: Dental Services 7.66 to 4.85, About 6.14 to 4.10, /doctors/ 13.22 to 9.17, Dr. El Chaar’s profile 7.36 to 5.86; the homepage 5.81 to 7.06 and Locations 6.45 to 9.80 did not. Name searches are back near the top: edgard el chaar 16.82 to 1.50 with 5 clicks, dr edgard el chaar 20.65 to 1.33. The pull cannot separate the update from the new doctor and service pages added in mid-November. Google has announced a December core update with no date; the trade press read on December 7 shows no rollout yet.",
      },
      {
        tag: "Note",
        title: "Doctor pages drew more visits",
        body:
          "Doctor page landings 29 to 42: /doctors 10, Dr. El Chaar 7, Dr. Shiloah 6, Dr. Sobol 6, Dr. Shulman 5, Dr. Castillo 4 and Dr. Dinoi 4, 14 of them engaged. Doctor titles 72 to 122 views (the Doctors hub 51). /eec-publications took 11 landings against 1, with 2 new users and 15 views. 4 sessions came from universe-static.elfsightcdn.com (Elfsight runs the virtual assistant and, since December 4, the homepage reviews widget), all from 1 returning user, 2 engaged; most likely someone checking the widget rather than new patients. Direct still averages 9.0 seconds with 13.0% engaged on 154 sessions; desktop new users 152 to 159. New users on the 404 page 10 to 0. Article landings 37 to 24.",
      },
      {
        tag: "Note",
        title: "Booking short links 23, Upper East Side up",
        body:
          "Booking 45 to 23: Midtown 38 to 12, Upper East Side 7 to 11. Homepage link 9 to 17. Other named links 3: /ddspc 1, /fJsak1 1 (the Modern Luxury article on NYC Dental Smiles, on the EEC domain) and /OvWrQg 1 (a YouTube video); /website, the Instagram bio link, 0 against 1. All and Human counts are equal (43 of 43). November 2 – 29 read the same as on November 30, so no week was restated. Walter has not said where the booking or homepage links are placed.",
      },
      {
        tag: "Real gap",
        title: "WordPress leftovers",
        body:
          "The Dr. Vitaliya Sobol profile’s title still has no site name (12 views; 17 search impressions at 8.82). The Hello world post took 1 page view, so it is most likely still published, though it dropped out of Search Console this week. /copy-of-dr-edgard-el-chaar took no landing, which does not confirm it was unpublished; /author/lbm is unconfirmed too. /lectures-a-interviews and the guessed addresses took no landings.",
      },
      {
        tag: "Measurement",
        title: "Podcast downloads 3",
        body:
          "Lifetime 5,864 to 5,867; the agent report agrees, 5,858 to 5,861: Apple Podcasts 2 and Web Browser 1. The location report adds Sunny Isles Beach (Florida), Sylvan Lake (Alberta) and Uccle (Brussels), 1 each; by episode, Gummy smile- Treatment 2 and Frank Conversation with Dr. Joseph Kan 1. Buzzsprout’s dashboard reads 2, 41 and 694 for 7, 30 and 90 days (Walter), against the export’s 3, 43 and 698. No episode since October 29.",
      },
      {
        tag: "Note",
        title: "Last week restated",
        body:
          "November 23 – 29 re-read on December 7. Instagram interactions 180 against 166, views 7,495 against 7,479, reach per day 592 against 591, engagement rate 4.34% against 4.01%; followers 14 gained and 4 lost. The November 24 reel now reads 2,092 views, 1,704 reach and 66 interactions; the November 26 reel 1,187, 687 and 89; the November 27 reel 1,672, 1,337 and 24; the November 25 post 267, 87 and 1. Search impressions 2,685 against 2,684, the rest unchanged. GA4 sessions 246 against 245 and direct 148 against 147, the rest unchanged. Short links unchanged. Metricool now reads November 2, 9 and 16 interactions at 133, 68 and 40, against the 127, 66 and 38 kept in the trend.",
      },
    ],
  },

  /* --------------------------------------------------------- WHAT WE LEARNED */
  /* Internal only since October 26, and now actually filtered: page.tsx wrapped
     this section in has("learned") on November 2. Before that the id was marked
     internalOnly, which removed it from the nav while the body kept rendering in
     the client build. The per-item `client` overrides are gone with it; the type
     annotation keeps `item.client ?? item` in page.tsx compiling, so the
     overrides can come back without a page change if the section ever does. */
  learned: {
    lede: "4 things worth carrying into the next report.",
    items: [
      {
        title: "Restored articles enter far down, and the average position follows",
        body: "24 restored articles appeared that were not in results the week before, and 17 of them sit past position 50; the 15 that appeared in both weeks also slid, 29.20 to 33.15 weighted by impressions. US position went 29.71 to 52.89 while clicks rose 55 to 58 and the name searches returned near the top. Read search by page group, not by the site average, while the rest of the 43 settle.",
      },
      {
        title: "The excerpts led reach; interactions peaked with the Thanksgiving message",
        body: "In each of the 3 weeks they ran, November 9 – 29, a Beyond the Plate excerpt reached the most accounts, but 2 of those weeks drew 66 and 38 interactions. Interactions peaked at 180 in the last of them, with 89 on the Thanksgiving message. This week had neither an excerpt nor a holiday message: 176 accounts a day and 22 interactions.",
      },
      {
        title: "Short.io read steady this week",
        body: "Every earlier week read the same on December 7 as on November 30; the November 30 reading had revised October 26 – November 1. Keep reading the whole trend on the same day.",
      },
      {
        title: "Doctor pages are starting to draw their own visits",
        body: "Visits that began on the doctor pages rose to 42 from 29, spread across the hub and all 6 doctor profiles, and doctor page titles took 122 views against 72. Track them as a group alongside the articles.",
      },
    ] as { title: string; body: string; client?: { title: string; body: string } }[],
  },

  /* ------------------------------------------------------------- NEXT MOVES */
  moves: {
    lede: "9 actions, each with the reason behind it and the number that shows whether it worked.",
    items: [
      {
        action: "Plan December Instagram around the excerpts and Dr. El Chaar’s own messages",
        owner: "Figment",
        metric: "Reach per day back above 300",
        body: "The week without a Beyond the Plate excerpt or a holiday message reached 176 accounts a day and drew 22 interactions. Cut more excerpts from Beyond the Plate until the next episode is out, since they reached the most accounts each week they ran, and plan Dr. El Chaar’s own messages, as his Thanksgiving message drew the most interactions of any piece since November 9. The December 4 reel held 32.0% past 3 seconds, so open with the point sooner.",
      },
      {
        action: "Read search against November 2 – 8 by page group",
        owner: "Figment",
        metric: "Homepage back inside 4 and Locations inside 5",
        body: "Google advises comparing a week after the update with a week before it. The homepage reads 7.06 against 3.21 on November 2 – 8 and Locations 9.80 against 3.57. Check both in Search Console by query and by date, and watch for the December core update, announced with no date.",
      },
      {
        action: "Find out where the booking and homepage links are posted",
        owner: "Figment",
        metric: "Every booking link placement recorded, so weekly swings can be explained",
        body: "Booking went 45 to 23 with no email and no paid advertising: Midtown 38 to 12, Upper East Side 7 to 11. Knowing where each link sits turns these swings into something we can explain and repeat.",
      },
      {
        action: "Fix the Sobol title and clear the WordPress leftovers",
        owner: "Figment",
        metric: "No default WordPress content in Search Console or GA4",
        body: "The Dr. Vitaliya Sobol profile still has no site name in its title. The Hello world post took 1 view. Confirm /copy-of-dr-edgard-el-chaar is unpublished and /author/lbm hidden, and redirect /lectures-a-interviews to /eec-publications/ if it was a V1 page.",
      },
      {
        action: "Watch the restored articles in Search Console",
        owner: "Figment",
        metric: "Article clicks rising week on week from 15",
        body: "39 of the 43 now appear. Still missing: all-on-4-vs-all-on-6-dental-implants and how-often-should-you-get-teeth-cleaned, plus laser-gum-lifts and symptoms-of-gum-disease, which appeared the week before. Get the doctor review of the Blew Nose aftercare section, which took 6 search clicks this week.",
      },
      {
        action: "Write a title and description for the digital dentistry page",
        owner: "Figment",
        metric: "Digital dentistry inside the top 5 and above 1 click a week",
        body: "0 clicks on 70 impressions at 8.47, against 23 at 15.39 the week before. Carried.",
      },
      {
        action: "Tag the email links and the EEC short links with UTM parameters",
        owner: "Figment",
        metric: "Next campaign's clicks appearing as attributable sessions rather than direct",
        body: "Email traffic to the site still cannot be measured. Tag every link that points at the site before the next send, and route its booking links through Short.io. Tenth cycle asking.",
      },
      {
        action: "Clean the email list before the next send",
        owner: "Figment",
        metric: "Bounce rate under 5% on the next campaign",
        body: "The last campaign, November 5, did not deliver 408 of 3,376, 12.1%, the fourth campaign in a row at about 12%. No send since, so there is time to verify the list first.",
      },
      {
        action: "Book the next podcast episode and cut excerpts from it",
        owner: "Figment",
        metric: "Downloads back above 40 a week",
        body: "Downloads were 3, with no episode since October 29. The Beyond the Plate excerpts reached the most accounts of any piece each week they ran.",
      },
    ],
  },

  /* ---------------------------------------------------------------- THE PLAN */
  plan: {
    lede: "What we are doing next.",
    items: [
      {
        action: "Follow the restored articles in Google",
        body: "39 of the 43 articles now appear in Google results. We will follow their clicks through December.",
      },
      {
        action: "Watch search positions as Google’s updates settle",
        body: "Google finished a broad ranking update on November 24 and has announced another for December. We are comparing positions with the week before the first one began, and will keep watching through December.",
      },
      {
        action: "Add tracking to the email and short links",
        body: "Email traffic to the site cannot be measured yet. Adding tracking means the next campaign can be measured properly against the website.",
      },
      {
        action: "Review the email list before the next campaign",
        body: "Part of the list is no longer reaching people. Verifying the addresses protects delivery for everyone else and gives a clearer read on how the next campaign performs.",
      },
      {
        action: "Plan the next podcast episode",
        body: "The Beyond the Plate excerpts reached more people on Instagram than any other piece in the weeks they ran. A new episode gives the next set.",
      },
    ],
  },

  /* ---------------------------------------------------------------- DETAIL */
  detail: {
    lede: "The figures behind the report, and how each was measured.",
    panels: [
      {
        id: "email",
        title: "Email",
        rows: [
          ["This week", "No campaign sent"],
          ["Most recent campaign", "November 5 · Veterans Day Email"],
          ["Sent / delivered", "3,376 / 2,968"],
          ["Confirmed opens", "298 · 10.0%"],
          ["All opens", "1,517 · 51.1% · includes 1,219 proxy"],
          ["Clicks", "25 · 0.8%"],
          ["Most-clicked link", "The Veterans Day nomination form · 23 people"],
          ["Previous campaign", "October 28 · End of Year Benefits · 36 clicks"],
        ],
        note:
          "No campaign went out November 30 – December 6 (Walter, December 7). The November 5 figures are as read from the Reporting tab on November 9 and were not re-read. Rates are calculated on delivered mail. Confirmed open rates so far: 12.3% August 1, 11.8% October 19, 11.5% October 28 and 10.0% November 5. GA4 recorded 1 session from campaignlp.constantcontact.com, a Constant Contact landing page, not engaged. Bounces 408 of 3,376 on November 5, 12.1%, carried in the internal sections rather than shown as a row.",
        noteClient:
          "Constant Contact. No campaign went out this week, so the figures shown are for the most recent campaign, the November 5 Veterans Day email, as reported earlier. Rates are calculated on delivered mail rather than on sends. Confirmed opens, where someone actually opened the message, are the reliable figure; all opens also counts mail clients that load images automatically.",
      },
      {
        id: "links",
        title: "Short links",
        rows: [
          ["Homepage link", "17 · from 9"],
          ["Booking · Midtown", "12 · from 38"],
          ["Booking · Upper East Side", "11 · from 7"],
          ["Booking total", "23 · from 45"],
          ["Other named links", "3 · from 1"],
          ["Named links total", "43 · from 55"],
        ],
        note: "Short.io API pull, December 7, 10:17 AM: the Path view, All clicks, with the catch-all /* filtered out in the query. No /* row came back, and the 6 listed paths sum to 43, which is every click on the domain. All and Human clicks are equal in both weeks. Every week in the trend was read the same morning, and November 2 – 29 read the same as on November 30. The 2 DDS-PC booking links took none in either week. Other named links: /ddspc 1, /fJsak1 1 (the Modern Luxury article on NYC Dental Smiles) and /OvWrQg 1 (a YouTube video); /website, the Instagram bio link, 0 against 1. No link carries UTM parameters.",
        noteClient:
          "Counts clicks on the practice’s named short links. Short.io can revise its counts for earlier weeks, so all 5 weeks shown were read on the same day and compare directly.",
      },
      {
        id: "website",
        title: "Website",
        rows: [
          ["Sessions", "269 · from 246"],
          ["New visitors", "206 · from 210"],
          ["Visits that engaged", "86 · from 82"],
          ["Direct visits", "154 · from 148"],
          ["Direct visitors engaged", "13.0% · 9 seconds average · from 14.2% and 6 seconds"],
          ["Visits from Google search", "88 · from 79"],
          ["Google visitors engaged", "60.2% · 54 seconds average · from 65.8% and 61 seconds"],
          ["Visits from other search engines", "12 · from 7"],
          ["Busiest day", "December 3 · 47 new visitors"],
          ["Landing pages", "36 · from 43"],
          ["Homepage landings", "131 · from 131"],
          ["Locations landings", "19 · from 16"],
          ["Doctor page landings", "42 · from 29"],
          ["Engaged visits starting on a restored article", "12 · from 16"],
          ["Desktop / mobile", "77% / 23% · from 73% / 27%"],
        ],
        note:
          "GA4 Data API pull for the Dr Edgar El Chaar property, December 7, 10:17 AM, with our own traffic filtered out of every report and November 23 – 29 re-read in the same run: sessions 246 against 245 and direct 148 against 147, the rest unchanged. No new users reached the 404 page, against 10. Article landings 24 sessions on 12 of the 43 article addresses (checked against the Dental Blog index), 22 new users, 12 engaged, against 37, 35 and 16; article titles 50 views against 38. Doctor page landings are /doctors 10, Dr. El Chaar 7, Dr. Shiloah 6, Dr. Sobol 6, Dr. Shulman 5, Dr. Castillo 4 and Dr. Dinoi 4, against 29 led by /doctors 14; doctor titles 122 views against 72. /eec-publications took 11 landings against 1. Other search engines: Bing 8, Yahoo 2, DuckDuckGo 1 and Brave 1, 9 engaged, against Bing 4, DuckDuckGo 1, Ecosia 1 and Yahoo 1. Engagement time per active user 33.9 seconds against 30.1. Desktop and mobile shares are of active users; 1 tablet user is left out. Landings count sessions that started on the page; the printout shows page views, 247 for the homepage. Landing pages are counted without (not set) and the blank row.",
        noteClient:
          "Visits from Google search rose to 88, averaging 54 seconds on the site, and visits that began on the doctor pages rose to 42 from 29. 86 visits engaged with the site, against 82, and December 3 was the busiest day.",
      },
      {
        id: "instagram",
        title: "Instagram",
        rows: [
          ["Interactions", "22 · from 180"],
          ["Reach per day", "176 · from 592"],
          ["Engagement rate", "1.79% · from 4.34%"],
          ["Views", "3,710 · from 7,495"],
          ["Accounts engaged", "64 · from 183"],
          ["Followers", "3,380 · from 3,370"],
          ["Reels", "1 · 648 views · 488 reach · 20 interactions"],
          ["Feed posts", "1 · 353 views · 105 reach · 2 interactions"],
          ["Reels, week before", "3 · 4,951 views · 1,243 average reach · 179 interactions"],
          ["Feed posts, week before", "1 · 267 views · 87 reach · 1 interaction"],
          ["Stories", "4 · 620 impressions · 154 average reach · from 7, 825 and 115"],
          ["Published", "1 reel · 1 feed post · 4 Stories"],
        ],
        note:
          "Metricool API pull for brand DDS PC, December 7, 10:17 AM, with November 23 – 29 re-read and restated in full the same morning. Account figures are window-scoped: 3,710 views covers every piece viewed during the week, against the 1,001 the 2 new pieces took (648 + 353). Story impressions are a different unit and are not added in. Engagement rate is interactions on posts and reels divided by reach per day times 7: 22 against 1,232 this week and 180 against 4,144 the week before. Interactions reconcile as 20 on the reel and 2 on the post; the week before as 66, 89 and 24 on the reels and 1 on the post, all read today through the Metricool connector. The December 4 reel ran 69 seconds, held 32.0% of viewers past 3 seconds and averaged 8.9 seconds watched, 12.9%; its 20 interactions are 16 likes, 1 comment, 2 shares and 1 save. Stories: 1 on December 2, 2 on December 4 and 1 on December 5. Followers 3,370 to 3,380; Metricool’s gained and lost series reads 12 and 3, which does not net to 10. No paid advertising ran (Walter, December 7), and every Metricool paid column is empty.",
        noteClient:
          "Account totals come from Metricool’s account-level figures, the same source every week, which keeps the comparison between weeks consistent. Figures count what happened during the 7 days of the report, and the account’s views cover every piece viewed in the week, not only the pieces published in it. Engagement rate is interactions divided by the week’s total reach, meaning average daily reach multiplied by 7. Figures for the week before were read again this week and include responses that arrived after last week’s report. No paid advertising ran this week.",
      },
      {
        id: "search",
        title: "Search",
        rows: [
          ["Average position", "52.89 · from 29.71 · US only"],
          ["Clicks", "58 · from 55"],
          ["Click rate", "1.18% · from 2.05%"],
          ["Impressions", "4,914 · from 2,685"],
          ["edgard el chaar", "position 1.50 · from 16.82 · 5 clicks"],
          ["i blew my nose after a sinus lift", "position 2.71 · from 3.68 · 3 clicks"],
          ["dr el chaar", "position 2.50 · from 2.21 · 2 clicks"],
          ["edgar el chaar", "position 1.71 · from 1.00 · 2 clicks"],
          ["dr. el chaar", "position 1.00 · 2 clicks"],
          ["dry socket with bone graft", "position 4.56 · from 3.15 · 1 click"],
          ["Mobile", "29 clicks · 1,923 impressions · position 19.53 · all searches"],
          ["Desktop", "26 clicks · 2,921 impressions · position 66.49 · all searches"],
          ["Homepage", "27 clicks · 363 impressions · position 7.06 · from 5.81"],
          ["Locations", "10 clicks · 238 impressions · position 9.80 · from 6.45"],
          ["Article: dry socket with bone graft", "6 clicks · 671 impressions · position 6.22 · from 5.48"],
          ["Article: accidentally blew nose after sinus lift", "6 clicks · 184 impressions · position 17.21 · from 12.37"],
          ["Doctors", "3 clicks · 225 impressions · position 9.17 · from 13.22"],
          ["Restored articles", "15 clicks · 4,285 impressions · 39 of the 43 so far"],
          ["Doctor pages", "9 clicks · 578 impressions"],
        ],
        note:
          "Search Console API pull, December 7, 10:17 AM, with November 23 – 29 re-read the same morning: impressions 2,685 against the 2,684 reported, the rest unchanged. Totals come from the daily rows, the Chart.csv figures, and the device split confirms them: 29 + 26 + 3 = 58 clicks on 1,923 + 2,921 + 70 = 4,914 impressions. The headline position is weighted by impressions on the US-filtered daily rows, 50 clicks on 3,695 impressions; device and page positions cover all searches. Daily impressions 419, 505, 627, 809, 802, 852 and 900, Monday to Sunday; daily clicks 8, 8, 13, 10, 8, 7 and 4; daily position 26.67, 38.65, 45.48, 48.62, 49.62, 52.80 and 57.82 (all searches; US 29.2, 41.0, 48.2, 53.6, 55.0, 59.4 and 64.5). Page figures are per page and are not summed against the site total: 39 restored articles (checked against the Dental Blog index) took 4,285 and 15 clicks, the 7 doctor pages 578 and 9. The query sample withholds 66% of clicks and 35% of impressions. Query rows are the 6 with the most clicks, ties broken by impressions; page rows the 5 with the most clicks. Not shown: el chaar 1 click at 1.73, dr edgard el chaar 1 at 1.33 (from 20.65), dry socket after tooth extraction and bone graft 1 at 4.67, and 2 more 1-click queries on 1 impression each. Broad article searches: periodontal therapy 369 impressions at 94.55, all on 6 dental implants 161 at 85.38. el chaar hours 47 impressions at 2.02, no clicks. Digital dentistry 0 clicks on 70 at 8.47. Hello world took no impression.",
        noteClient:
          "Totals come from Search Console’s daily figures. Google keeps processing search data for several days, so the most recent days are the least settled. Average position covers US searches only; lower is better. 39 of the 43 restored articles now appear in Google results, many of them far down the results for broad searches, and some of those already in results moved lower, which raises the average. Pages such as Dental Services, About and Dr. El Chaar’s profile moved closer to the top. The homepage and the Locations page moved down, to 7.06 and 9.80 from 5.81 and 6.45, and took 27 and 10 clicks, up from 26 and 7. Searches for the practice name lead to the site: edgard el chaar took 5 clicks at an average position of 1.50. Page figures are counted per page, so they can add up to more than the site total.",
      },
      {
        id: "podcast",
        title: "Podcast",
        rows: [
          ["Downloads this week", "3"],
          ["Through web browsers", "1 · from 7"],
          ["Through everything else", "2 · from 0"],
          ["The week before", "7"],
          ["Last 30 days", "43"],
          ["Last 90 days", "698"],
          ["Lifetime downloads", "5,867"],
          ["Episodes published", "52"],
          ["Most recent episode", "October 29 · Beyond the Plate · 29 downloads"],
          ["Previous episode", "September 30 · Biology Always Wins · 28 downloads"],
          ["New York share", "551 of 5,861 located downloads · 9.4%"],
        ],
        note:
          "This week’s 3 is lifetime downloads rising from 5,864 on November 30 to 5,867 on December 7, and Buzzsprout’s dashboard shows 5,867 (Walter). The app report agrees: its cumulative total rose 5,858 to 5,861, Apple Podcasts 2 and Web Browser 1; the location report adds Sunny Isles Beach, Sylvan Lake and Uccle, 1 each. The 3 went to 2 older episodes, Gummy smile- Treatment 2 and Frank Conversation with Dr. Joseph Kan 1. 30 and 90 days from the per-episode export, 43 and 698; the dashboard reads 41 and 694, and 2 for the last 7 days. Beyond the Plate (October 29) is at 29, none this week. New York 551 of 5,861 located downloads. The new per-agent snapshot is in the cycle ledger.",
        noteClient:
          "Buzzsprout reports downloads over the most recent 7, 30 and 90 days. This week’s figure is the change in the lifetime total between 2 readings a week apart. The 30 and 90 day figures are summed from Buzzsprout’s episode report, the same source every week, and can differ from its dashboard. Buzzsprout also splits downloads by the software that requested them; that split varies a lot from week to week, so it is shown here rather than relied on. The most recent episode, Beyond the Plate, went out October 29.",
      },
      {
        id: "method",
        title: "How this was measured",
        rows: [],
        faq: [
          { q: "What the report covers", a: "November 30 to December 6, 2026, 7 full days, Monday to Sunday, compared with November 23 to 29. Both weeks are the same length, so every comparison is direct." },
          { q: "What the trend lines show", a: "Each measure over the last 5 weeks, from November 2 to 8 through this week. Earlier weeks are shown as last reported, the week before as read again this week, and every short link week as read on December 7. The line shows the shape; the values are in each line’s label and in the detail panels." },
          { q: "Why last week’s figures differ from last week’s report", a: "Instagram, search and website figures for November 23 to 29 were read again on December 7. Instagram posts keep gathering responses for days after they go out, which moved last week’s interactions from 166 to 180. Search appearances moved from 2,684 to 2,685, and website visits from 245 to 246. Short link figures read the same. Podcast downloads are not read again, because they are measured as the change in a lifetime counter between 2 readings." },
          { q: "Why Instagram shows different view counts than this report", a: "Every Instagram figure here comes from Metricool, the same source every week, which is what makes the week-to-week comparisons hold. Instagram’s own app reports its own totals and they do not match: on November 2 the October 28 reel read 12.6K in the app against 11.32K in Metricool. 2 things cause that. The report’s account figures count what happened inside the 7 days, while the app counts everything since a piece went up, so the app climbs away from the report over time. Beyond that the 2 platforms count a view differently, and neither publishes how. The report stays with Metricool rather than mixing sources." },
          { q: "How engagement rate is calculated", a: "Interactions divided by the week’s total reach, meaning the share of people who saw something and responded to it. Total reach is the average daily reach multiplied by 7, so it will not match interactions divided by the daily figure shown on the scoreboard. It is not calculated against follower count, which would make it look higher than it is." },
          { q: "Why visits from Google differ from search clicks", a: "Search clicks come from Search Console and count clicks on Google’s results. Visits from Google search come from Google Analytics, which can also credit Google with a later visit from someone who came from a Google search earlier. The 2 systems count differently, so the figures do not match." },
          { q: "What counts as an engaged visit", a: "Google Analytics counts a visit as engaged if it lasts at least 10 seconds, views a second page, or completes a key action." },
          { q: "How email open and click rates are calculated", a: "On mail that was delivered, not on the number sent, because the 2 differ whenever part of a list no longer reaches people. Opens are reported twice. A confirmed open means someone opened the message. Most mail clients now load images automatically, which registers as an open whether or not anyone read it, and those are counted separately as proxy opens. The confirmed figure is the one to work from." },
          { q: "How search position is calculated", a: "Averaged across the week’s US searches, weighted by how often the site appeared each day. Lower is better: a position of 1 is the top result. When new pages begin to appear in results they usually enter further down, which can raise the average position number in the same week that appearances and clicks rise. Google also releases broad updates to how it ranks results, and positions across many sites move while one rolls out; Google ran one from November 10 to November 24 and recommends judging its effect a full week after it finishes. Google has also announced one for December." },
          { q: "How short link clicks are counted", a: "Clicks on the practice’s named short links. Clicks on addresses that are not one of the practice’s links are left out. Short.io can revise its counts for earlier weeks, so every week in the trend is read on the same day. The booking and homepage links existed in all 5 weeks and compare directly." },
          { q: "What is not in this report", a: "No paid advertising ran this week, and no email campaign went out. Facebook figures are not reported because Meta retired the metric behind post views in June 2026." },
        ],
        note: "Every figure in this report comes straight from the source platforms or is arithmetic on 2 figures already present. Nothing is estimated.",
      },
    ],
  },
};
