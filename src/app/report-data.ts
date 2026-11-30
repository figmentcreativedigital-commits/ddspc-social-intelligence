/* ==========================================================================
   REPORT DATA  ·  Edgard El Chaar, DDS, PC
   --------------------------------------------------------------------------
   This is the only file that changes between reporting cycles, unless the
   structure changes. Edit figures and narrative strings below.

   CADENCE — weekly, Monday to Sunday, permanent.
     This report covers November 23 – 29 against November 16 – 22.

   STRUCTURE. page.tsx is server-rendered and reads:
     R.compared, scoreboard.weeks, and per scoreboard row group / trend / fmt;
     R.engagement (visits and engaged visits by source). Trend arrays run
     oldest to newest; the last value is this week. Points older than the
     week before are as last reported (the ledgers); the week before is
     re-read this cycle; short link weeks are all read November 30.

   API PULLS. All 4 figures read through the APIs on November 30, 9:39 –
     9:40 AM New York, by the scripts in the NYCDS repo, each run with
     --client eec. Each pull re-reads November 16 – 22 in the same run, and
     GA4 leaves out our own traffic in every report. Stories, reel retention
     and last week's per-piece Instagram figures from the Metricool connector,
     the same morning.

   COMPARISON COLUMN RESTATED. November 16 – 22 as read on November 30:
     Instagram interactions 38 against the 32 deployed, views 3,865 against
     3,861, engagement rate 2.76% against 2.32%, reach per day unchanged at
     197. Search impressions 2,458 against 2,450, click rate 2.44% against
     2.45%, US position 13.88 against 13.91, clicks unchanged at 60. GA4
     unchanged: sessions 230, new visitors 181, Google 86.

   SHORT LINKS. All 5 weeks read November 30 (the rule since November 9).
     Short.io re-counted October 26 – November 1 again: booking 25 against 21
     and homepage 47 against 39 on November 23. November 2 – 22 read the same
     as on November 23. Both short link rows are flagged by the trend-shift
     guard by design.

   THIS WEEK. Thanksgiving fell on November 26. Google's November 2026 core
     update ran November 10 – 24; the Search Status Dashboard marked it
     complete on November 24. Walter confirmed /our-doctors/ now redirects to
     /doctors/, and that no email or paid advertising ran.

   SOCIAL — drafted by Figment from Metricool in the social team’s voice. The
     social lead’s write-up follows after review; replace it then and re-check
     any figure it changes.

   ENCODING — literal characters for apostrophes, dashes and the minus sign.
     No \u escapes. Mixing the two made string edits fail silently before.

   Nothing here is estimated or inferred. Every value is carried from a source
   pull, or is plain arithmetic on two figures already present.

   SOURCE WINDOWS:
     Instagram (Metricool API)        Nov 23 – 29 and Nov 16 – 22, both read
                                      Nov 30. Points older than Nov 16 from the
                                      Metricool ledger
     Search Console (API)             Nov 23 – 29 and Nov 16 – 22, both read
                                      Nov 30. US position from the US-filtered
                                      daily rows, weighted by impressions
     Website (GA4 Data API)           Nov 23 – 29 and Nov 16 – 22, both read
                                      Nov 30, property 521198918, our own
                                      traffic filtered out
     Short links (Short.io API)       all 5 weeks read Nov 30. Path view, All
                                      clicks, /* filtered out in the query
     Podcast (Buzzsprout)             overview, agent and location CSVs
                                      exported Nov 30, against the Nov 23
                                      baselines, lifetime 5,857 and agent
                                      total 5,851
     Email (Constant Contact)         no campaign sent Nov 23 – 29; the Nov 5
                                      campaign as read Nov 9
     Trend history                    Oct 26 – Nov 15 from the ledgers, as
                                      reported; Nov 16 – 22 re-read Nov 30;
                                      Nov 23 – 29 read Nov 30. Short links: all
                                      weeks Nov 30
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

   This week leads on Instagram, which tripled its reach per day. All 3
   masthead figures are Instagram's. Booking clicks stay out of the masthead
   because Short.io restated an earlier week again (learned, November 23). */
const LEAD = {
  kicker: "Instagram",
  headline: "Instagram reach per day tripled from the week before.",
  deck: "The November 24 reel, a third excerpt from the Beyond the Plate episode, reached 1,682 accounts and was saved 18 times. Dr. El Chaar’s Thanksgiving message drew 81 interactions, 7 of them comments, and his National Flossing Day demonstration reached 1,288 accounts.",
  figures: [
    { v: "591", l: "Accounts reached per day" },
    { v: "166", l: "Instagram interactions" },
    { v: "7,479", l: "Instagram views" },
  ],
  figureNote: "Against 197, 38 and 3,865 the week before.",
  internalNote:
    "Instagram’s highest interactions and reach per day since October 26: reach per day 197 to 591, interactions 38 to 166, views 3,865 to 7,479, accounts engaged 57 to 183, followers up 9. 3 reels did it: the November 24 excerpt 2,028 views and 1,682 reach with 18 saves, the Thanksgiving message 81 interactions at 12.56%, the Flossing Day demonstration 1,288 reach with 59.6% past 3 seconds. Booking short links 7 to 45, Midtown 4 to 38; placement still unknown, and kept out of the masthead because Short.io restated a week again. Search is the concern: US position 13.88 to 29.71, with core pages and name searches slipping too (homepage 2.71 to 5.81, edgard el chaar 1.19 to 16.82) in the week Google’s November core update finished (November 24); the pull cannot separate the update from the restored articles. Clicks 60 to 55, impressions 2,458 to 2,684. New visitors 181 to 210, but the whole rise is direct, averaging 6 seconds, and desktop, and engaged sessions fell 101 to 82. Podcast 7, all through web browsers. No email, no paid advertising.",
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
    role: "Instagram",
    text: "The account reached 591 accounts a day, against 197, and gained 9 followers to reach 3,370. Interactions rose to 166 from 38, and Dr. El Chaar’s Thanksgiving message drew 81 of them.",
  },
  {
    role: "Short links",
    text: "The booking short links took 45 clicks, up from 7 and the most in the 5 weeks shown: 38 for Midtown and 7 for the Upper East Side.",
  },
  {
    role: "Website",
    text: "Visits from Google search averaged 61 seconds on the site, against 52, and 17 of the 43 restored articles now appear in Google results, up from 15. New website visitors rose to 210 from 181.",
  },
];

const BRIEF_INTERNAL: BriefItem[] = [
  {
    role: "What improved",
    text: "Instagram: reach per day 197 to 591, interactions 38 to 166, views 3,865 to 7,479, engagement rate 2.76% to 4.01%, accounts engaged 57 to 183, followers up 9. Booking short links 7 to 45, Midtown 4 to 38. New visitors 181 to 210, though the rise is all direct (below); Locations landings 10 to 16. Search impressions 2,458 to 2,684; 17 restored articles with impressions, 2 of them new. 1 visit from ChatGPT, the first since October 5 – 11.",
  },
  {
    role: "What softened",
    text: "US position 13.88 to 29.71, click rate 2.44% to 2.05%, clicks 60 to 55. Not only article dilution: homepage 2.71 to 5.81, Locations 3.31 to 6.45, Dental Services 4.54 to 7.66, /doctors/ 5.93 to 13.22, and name searches edgard el chaar 1.19 to 16.82 and dr edgard el chaar 1.50 to 20.65, though both still took clicks (4 and 3). Google visits 86 to 79, engaged sessions 101 to 82, doctor page landings 40 to 29. The new-visitor rise is all direct (new users 106 to 142, 6 seconds average, 14.3% engaged) and desktop (117 to 152), while Google’s new users fell 62 to 54. Homepage landings rose 108 to 131 but engaged homepage landings fell 59 to 47. Homepage short link 16 to 9.",
  },
  {
    role: "Next action",
    text: "Check Search Console’s query view for edgard el chaar by page and by date. Google marked the core update complete on November 24 and advises waiting a full week: compare from November 30 – December 6 on with November 2 – 8, the last full week before it. Check whether the desktop direct rise is automated. Ask Walter where the Midtown booking link was posted this week. Unpublish the Hello world post, which now has a Search Console impression, and confirm /copy-of-dr-edgard-el-chaar is unpublished and /author/lbm hidden (carried). Decide on adding serpcraft.online to the GA4 exclusions.",
  },
];

export const R = {
  client: "Edgard El Chaar, DDS, PC",
  studio: "Figment Creative",
  period: "November 23 – 29, 2026",
  compared: "Compared with November 16 – 22",
  context: "November 23 – 29, 2026 · compared with the week before",

  meta: [
    { k: "This week", v: "November 23 – 29, 2026" },
    { k: "Compared with", v: "November 16 – 22, 2026" },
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
    bandA: "Previous week · Nov 16 – 22",
    bandB: "This week · Nov 23 – 29",
    /* GA4 API pull, both weeks read November 30 with our own traffic filtered
       out. The previous week re-reads unchanged at 181. `shade` marks the
       previous week. */
    daily: [
      { d: "Nov 16", v: 37, shade: true },
      { d: "Nov 17", v: 29, shade: true },
      { d: "Nov 18", v: 35, shade: true },
      { d: "Nov 19", v: 27, shade: true },
      { d: "Nov 20", v: 23, shade: true },
      { d: "Nov 21", v: 13, shade: true },
      { d: "Nov 22", v: 17, shade: true },
      { d: "Nov 23", v: 38 },
      { d: "Nov 24", v: 31 },
      { d: "Nov 25", v: 30 },
      { d: "Nov 26", v: 22 },
      { d: "Nov 27", v: 29 },
      { d: "Nov 28", v: 24 },
      { d: "Nov 29", v: 36 },
    ],
    note:
      "210 new visitors against 181 and sessions 230 to 245, but engaged sessions fell 101 to 82 and engagement time per active user 33.9 to 30.1 seconds. The whole rise is direct: direct new users 106 to 142 while Google’s fell 62 to 54, and desktop new users 117 to 152 while mobile fell 64 to 58. Direct sessions 114 to 147, averaging 6.0 seconds with 21 engaged, so part of the rise may not be people; the pull cannot tell. Homepage landings 108 to 131. Thanksgiving Day had the fewest new visitors, 22, with 3 engaged sessions; November 28 24 and 4. Article landings 37 on 14 addresses, 35 new users, 16 engaged, against 41, 41 and 17. New users on the 404 page 7 to 10, 4 of them from guessed addresses (/contact, /impressum, /kontakt, /lectures-a-interviews, 1 each).",
    noteClient:
      "210 new visitors this week, against 181 the week before, with November 23 the busiest day at 38 and a quieter stretch around Thanksgiving.",
  },

  /* ------------------------------------------------- VISITS THAT ENGAGED */
  engagement: {
    title: "Which visits engaged",
    lede: "Every visit to the website this week, by where it came from. The darker part of each bar is the visits that engaged with the site.",
    /* GA4 API pull, November 23 – 29, our own traffic filtered out. Other
       sources combines 11 sources with 17 sessions and 9 engaged; seconds are
       engagement time divided by sessions, 863 ÷ 17 = 51. 2 sessions with no
       source are left out of the 3 rows. */
    rows: [
      { label: "Direct", sessions: 147, engaged: 21, seconds: 6 },
      { label: "Google search", sessions: 79, engaged: 52, seconds: 61 },
      { label: "Other sources", sessions: 17, engaged: 9, seconds: 51 },
    ],
    note:
      "Direct 147 sessions with 21 engaged, 14.3%, averaging 6.0 seconds, against 114, 18 and 9.5. Google 79 sessions averaging 61.3 seconds against 52.1, 65.8% engaged. Other sources: 11 sources, 17 sessions, 9 engaged: Bing 4, all engaged at 158 seconds on average, m.facebook.com 3, campaignlp.constantcontact.com 2, and 1 each from chatgpt.com, DuckDuckGo, Ecosia, the Instagram bio link, local.yobi.com, serpcraft.online, syf1.lightning.force.com and Yahoo. serpcraft.online is most likely a spam referral and is left in until Walter decides. Our own visits stay filtered out: eec-prototype.vercel.app and figmentcreative.com.",
    noteClient:
      "Google search sent 79 visits, which averaged 61 seconds on the site against 52 the week before, and 52 of them engaged. Bing, Yahoo, DuckDuckGo and Ecosia added 7 more search visits, all of which engaged.",
  },

  /* ------------------------------------------------------------ SCOREBOARD */
  scoreboard: {
    lede: "Each measure this week and the week before, with its trend over the last 5 weeks. This week is the plum dot.",
    weeks: ["Oct 26", "Nov 2", "Nov 9", "Nov 16", "Nov 23"],
    cols: [
      { label: "This week", sub: "Nov 23 – 29" },
      { label: "Previous week", sub: "Nov 16 – 22" },
    ],
    rows: [
      /* Groups render in the order the rows appear. Instagram leads (every
         measure grew), then Short links (booking the most in 5 weeks),
         Website and Search; within each group the rows that grew come first.
         Every row note carries the context that explains the figure. Short
         link weeks are all read November 30 (see the header). */
      {
        k: "Instagram interactions",
        note: "Likes, comments, saves and shares. Dr. El Chaar’s Thanksgiving message drew 81 and the November 24 excerpt 64",
        group: "Instagram", fmt: "int",
        trend: [275, 127, 66, 38, 166],
        cells: [{ v: "166", c: "+336.8%", dir: "up" }, { v: "38", c: "", dir: "flat" }],
      },
      {
        k: "Instagram reach per day",
        note: "Average accounts reached each day. The November 24 reel, a third excerpt from the Beyond the Plate episode, reached 1,682 accounts",
        group: "Instagram", fmt: "int",
        trend: [1396, 388, 340, 197, 591],
        cells: [{ v: "591", c: "+200.0%", dir: "up" }, { v: "197", c: "", dir: "flat" }],
      },
      {
        k: "Instagram views",
        note: "Metricool’s account total for every format. The November 24 excerpt took 2,028 and the National Flossing Day reel 1,582",
        group: "Instagram", fmt: "int",
        trend: [16731, 7580, 7359, 3865, 7479],
        cells: [{ v: "7,479", c: "+93.5%", dir: "up" }, { v: "3,865", c: "", dir: "flat" }],
      },
      {
        k: "Instagram engagement rate",
        note: "Interactions divided by the week’s total reach. On its own reach, the Thanksgiving message came in at 12.56%",
        group: "Instagram", fmt: "pct",
        trend: [2.81, 4.68, 2.77, 2.76, 4.01],
        cells: [{ v: "4.01%", c: "+1.25 points", dir: "up" }, { v: "2.76%", c: "", dir: "flat" }],
      },
      {
        k: "Followers",
        note: "Up 9 on the week, to 3,370",
        group: "Instagram", fmt: "int",
        trend: [3353, 3352, 3362, 3361, 3370],
        cells: [{ v: "3,370", c: "+9", dir: "up" }, { v: "3,361", c: "−1", dir: "flat" }],
      },
      {
        k: "Booking link clicks",
        note: "Midtown 38, up from 4, and Upper East Side 7, up from 3. The most in the 5 weeks shown",
        group: "Short links", fmt: "int",
        trend: [25, 15, 23, 7, 45],
        cells: [{ v: "45", c: "+542.9%", dir: "up" }, { v: "7", c: "", dir: "flat" }],
      },
      {
        k: "Homepage link clicks",
        note: "Clicks on the short link to the homepage. The booking links took most of the week’s short link clicks, 45 of 55",
        group: "Short links", fmt: "int",
        trend: [47, 57, 43, 16, 9],
        cells: [{ v: "9", c: "−43.8%", dir: "down" }, { v: "16", c: "", dir: "flat" }],
      },
      {
        k: "Website new visitors",
        note: "The busiest day was November 23, with 38",
        group: "Website", fmt: "int",
        trend: [156, 218, 252, 181, 210],
        cells: [{ v: "210", c: "+16.0%", dir: "up" }, { v: "181", c: "", dir: "flat" }],
      },
      {
        k: "Visits from Google search",
        note: "Visits from Google averaged 61 seconds on the site, against 52, and 52 of the 79 engaged",
        group: "Website", fmt: "int",
        trend: [64, 83, 78, 86, 79],
        cells: [{ v: "79", c: "−8.1%", dir: "down" }, { v: "86", c: "", dir: "flat" }],
      },
      {
        k: "Search impressions",
        note: "Times the site appeared in Google results. 17 of the 43 restored articles now appear, up from 15",
        group: "Search", fmt: "int",
        trend: [428, 498, 1094, 2458, 2684],
        cells: [{ v: "2,684", c: "+9.2%", dir: "up" }, { v: "2,458", c: "", dir: "flat" }],
      },
      {
        k: "Search clicks",
        note: "Close to the week before, 60. The homepage took 26 clicks and the restored articles 17",
        group: "Search", fmt: "int",
        trend: [41, 48, 58, 60, 55],
        cells: [{ v: "55", c: "−8.3%", dir: "down" }, { v: "60", c: "", dir: "flat" }],
      },
      {
        k: "Search click rate",
        note: "Share of people who saw the site in Google and clicked through. Appearances rose to 2,684 while clicks were 55, against 60, so the share is lower",
        group: "Search", fmt: "pct",
        trend: [9.58, 9.64, 5.30, 2.44, 2.05],
        cells: [{ v: "2.05%", c: "−0.39 points", dir: "down" }, { v: "2.44%", c: "", dir: "flat" }],
      },
      {
        k: "Average search position",
        note: "US searches only, and lower is better. The restored articles now appear for many more searches far down the results, and the main pages also moved further down the results in the week Google finished a broad ranking update, on November 24",
        group: "Search", fmt: "pos",
        trend: [4.79, 4.51, 8.23, 13.88, 29.71],
        cells: [{ v: "29.71", c: "from 13.88", dir: "down" }, { v: "13.88", c: "", dir: "flat" }],
      },
      {
        k: "Podcast downloads",
        note: "No new episode has gone out since October 29. Lifetime downloads now stand at 5,864",
        group: "Podcast", fmt: "int",
        trend: [57, 44, 11, 7, 7],
        cells: [{ v: "7", c: "0.0%", dir: "flat" }, { v: "7", c: "", dir: "flat" }],
      },
    ],
  },

  /* ----------------------------------------------------------- WHAT WORKED */
  worked: {
    lede: "The November 24 excerpt reached 1,682 accounts and drew 64 interactions, among them 18 saves and 9 shares; viewers watched 16.0 of its 106 seconds on average, 15.1%, and 49.9% stayed past 3 seconds. The Thanksgiving message drew 81 on 645 reach, 12.56%, with 7 comments; the Flossing Day reel reached 1,288 and held 59.6% past 3 seconds, averaging 17.5 of its 56 seconds. The TMJ carousel reached 67. The 4 new pieces took 4,914 of the account’s 7,479 views.",
    ledeClient: "The November 24 reel reached 1,682 accounts and was saved 18 times, and Dr. El Chaar’s Thanksgiving message drew 81 interactions from 645 accounts reached, an engagement rate of 12.56%.",
    /* The title is the reel caption's first line, verbatim. */
    hero: {
      url: "https://www.instagram.com/reel/DgJCClEzKUp/",
      title: "When it comes to inflammation, the bigger picture matters.",
      date: "November 24",
      format: "Reel",
      stats: [
        { v: "2,028", l: "Views" },
        { v: "1,682", l: "Reach" },
        { v: "64", l: "Interactions" },
        { v: "3.80%", l: "Engagement" },
      ],
      why:
        "A third excerpt from the latest podcast episode, Beyond the Plate, in which Alexandra Cerone explains why researchers look at overall eating patterns rather than single foods, with the Mediterranean diet offering some of the strongest evidence for healthy inflammatory markers. It reached 1,682 accounts and drew 64 interactions, among them 18 saves and 9 shares, plus 4 reposts. Its engagement rate, interactions divided by reach, was 3.80%.",
    },
    /* Every feed piece of the week gets a card. Titles are verbatim fragments
       of each caption's opening. */
    gallery: [
      {
        url: "https://www.instagram.com/p/DgLX1yfmYiK/",
        title: "Your jaw does a lot for you.",
        date: "November 25", format: "Feed post", views: 209, reach: 67, interactions: 1,
      },
      {
        url: "https://www.instagram.com/reel/DgNe-fjz_Ul/",
        title: "This Thanksgiving, we’re especially grateful for the people who make what we do so meaningful",
        date: "November 26", format: "Reel", views: 1095, reach: 645, interactions: 81,
      },
      {
        url: "https://www.instagram.com/reel/DgQViE_TIcq/",
        title: "Happy National Flossing Day!",
        date: "November 27", format: "Reel", views: 1582, reach: 1288, interactions: 20,
      },
    ],
    galleryNote:
      "The November 25 post marked TMJ Awareness Month with the signs of jaw discomfort and the treatment options the practice offers. In the November 26 reel, Dr. El Chaar shared a Thanksgiving message on behalf of the NYC Dental Smiles and DDS PC teams; it drew 7 comments and an engagement rate of 12.56%. In the November 27 reel, for National Flossing Day, Dr. El Chaar demonstrates how to floss around dental implants, and 59.6% of viewers watched past the first 3 seconds. Engagement is interactions divided by reach.",
  },

  /* ---------------------------------------------------------------- SOCIAL */
  /* Drafted by Figment for November 23 – 29 from the Metricool pull, in the
     social team’s usual voice. The social lead’s write-up follows after
     review: replace it then, and re-check any figure it changes. */
  social: {
    title: "Social",
    lede: "How Instagram performed this week.",
    items: [
      "The account gained 9 followers this week and stands at 3,370. It reached an average of 591 accounts a day, and 183 accounts engaged with the content.",
      "The November 24 reel, a third excerpt from the Beyond the Plate episode with Alexandra Cerone, reached 1,682 accounts and drew 64 interactions, among them 18 saves and 9 shares, plus 4 reposts.",
      "Dr. El Chaar’s Thanksgiving message drew 81 interactions, 7 of them comments, and his National Flossing Day demonstration of flossing around dental implants reached 1,288 accounts. The feed also marked TMJ Awareness Month, and Stories added 825 impressions, reaching 115 accounts on average.",
    ],
    takeaway:
      "Dr. El Chaar on camera and the Beyond the Plate excerpts drew the week’s strongest response: the Thanksgiving message drew the most interactions and comments, and the November 24 excerpt the most reach and saves.",
  },

  /* -------------------------------------------------------- NEEDS ATTENTION */
  attention: {
    lede: "8 things worth a second look, each labeled so it is clear which to act on and which to note.",
    items: [
      {
        tag: "Note",
        title: "Instagram’s highest interactions and reach since October 26",
        body:
          "Interactions 38 to 166 and reach per day 197 to 591, the most since the October 26 week (275 and 1,396); views 3,865 to 7,479, accounts engaged 57 to 183, engagement rate 2.76% to 4.01%. The November 24 excerpt: 2,028 views, 1,682 reach, 64 interactions with 18 saves and 9 shares, 49.9% past 3 seconds. The Thanksgiving message: 81 on 645, 12.56%, 70 likes and 7 comments, a joint NYC Dental Smiles and DDS PC message. The Flossing Day demonstration: 1,288 reach, 59.6% past 3 seconds and 17.5 of 56 seconds watched on average, but 20 interactions. 7 Stories, 825 impressions. Followers up 9; Metricool’s gained and lost series (13 and 3) has no November 29 value, so it does not net to 9.",
      },
      {
        tag: "Real gap",
        title: "Search position fell sharply, and not only from the articles",
        body:
          "US position 13.88 to 29.71. US daily position held near 9 on November 16 – 18, rose to between 13 and 24 from November 19, was 30 on November 25 and between 34 and 41 from November 26. The restored articles, weighted by impressions, went 14.66 to 29.21 on 2,194 impressions and drive most of the rise (sinus lift recovery time 74.95, laser treatment for gum disease 85.62); all other pages together went 5.12 to 8.63 (all searches, page rows, impression-weighted). The core pages slipped too: homepage 2.71 to 5.81, Locations 3.31 to 6.45, Dental Services 4.54 to 7.66, About 3.67 to 6.14, /doctors/ 5.93 to 13.22, Dr. El Chaar’s profile 4.07 to 7.36. Name searches: edgard el chaar 1.19 to 16.82 and dr edgard el chaar 1.50 to 20.65 on 17 impressions each, yet they still took 4 and 3 clicks, so the deep readings are most likely a few impressions far down rather than the practice losing its top result. Google’s November 2026 core update ran November 10 – 24. The first step came during it, from November 19, and the second, November 25 – 26, just after it finished; the pull has no query-by-page split, so the update and the articles cannot be separated. Trade press reports Google pre-announced a December core update on November 24, with no date. Desktop 29.88 to 47.16, mobile 6.33 to 11.12. Clicks held near level, 60 to 55.",
      },
      {
        tag: "Note",
        title: "Booking short links 45, almost all Midtown",
        body:
          "Booking 7 to 45: Midtown 4 to 38, Upper East Side 3 to 7. Short.io’s All and Human counts are equal (55 of 55). Walter has not said where the booking links are placed, so the spike cannot be tied to a post; the November 25 Stories (4) are the only placement this pull could hint at, and that is not evidence. Homepage link 16 to 9; /website 1, /rCm2SW 0.",
      },
      {
        tag: "Measurement",
        title: "Short.io re-counted October 26 – November 1 again",
        body:
          "The November 30 reading has booking 25 and homepage 47 for October 26 – November 1, against 21 and 39 on November 23 (Midtown 10 against 6; the 8 DDS-PC clicks unchanged). November 2 – 22 read the same as on November 23. Restated on the same-day rule; the trend-shift guard flags both rows by design. That is the third revision of earlier weeks in 4 weeks.",
      },
      {
        tag: "Note",
        title: "More visitors, but the rise is brief direct visits",
        body:
          "New visitors 181 to 210 and sessions 230 to 245. All of the rise is direct (new users 106 to 142, sessions 114 to 147 at 6.0 seconds and 14.3% engaged) and desktop (new users 117 to 152); Google’s new users fell 62 to 54 and mobile 64 to 58. Part of it may be automated; the pull cannot separate it. Engaged sessions 101 to 82; Thanksgiving Day had the fewest new visitors, 22, and 3 engaged sessions. Google visits 86 to 79 but averaged 61.3 seconds against 52.1. Doctor page landings 40 to 29 (/doctors 25 to 14); /our-doctors/ now redirects to /doctors/ (Walter), which closes that item. Article landings 37 with 16 engaged, against 41 and 17. Homepage landings 108 to 131.",
      },
      {
        tag: "Real gap",
        title: "WordPress leftovers",
        body:
          "The default Hello world post (/2026/02/09/hello-world/) took a Search Console impression this week, so it was indexed and is most likely still published. The Dr. Vitaliya Sobol profile’s title still has no site name (5 views), even as it took 4 search clicks. Guessed addresses reached the 404 page: /contact, /impressum, /kontakt and /lectures-a-interviews, 1 each; the last most likely an old V1 page worth redirecting to /eec-publications/. /copy-of-dr-edgard-el-chaar took no landing this week, which does not confirm it was unpublished; /author/lbm is unconfirmed too.",
      },
      {
        tag: "Measurement",
        title: "Podcast downloads 7, all through web browsers",
        body:
          "Lifetime 5,857 to 5,864; the agent report agrees, 5,851 to 5,858, and every one of the 7 is Web Browser (1,717 to 1,724) after 2 weeks at 0. The location report adds Paris 5, Boston 1 and Kuala Lumpur 1, and the 7 are spread 1 each across 7 older episodes, so they are most likely automated rather than listeners. Per-episode export 7, 92 and 720; Buzzsprout’s dashboard 7, 80 and 719 (Walter). The 30-day gap of 12 is new (last week they matched); possibly the window edge falling on Beyond the Plate’s release days. Beyond the Plate 29, none this week. No episode since October 29.",
      },
      {
        tag: "Note",
        title: "Last week restated",
        body:
          "November 16 – 22 re-read on November 30. Instagram interactions 38 against 32, views 3,865 against 3,861, engagement rate 2.76% against 2.32%, reach per day 197 unchanged; followers 7 gained and 7 lost. The November 18 reel now reads 783 views, 526 reach and 30 interactions; the November 20 reel 528, 380 and 5; the November 19 post 324, 162 and 3. Search impressions 2,458 against 2,450, US position 13.88 against 13.91, click rate 2.44% against 2.45%, clicks unchanged at 60. GA4 unchanged, Google engagement time 52.1 seconds against 51.8. Short links: October 26 restated (above), later weeks unchanged. Metricool now reads October 26, November 2 and November 9 interactions at 287, 130 and 68, against the 275, 127 and 66 kept in the trend.",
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
        title: "Dr. El Chaar on camera draws the most response",
        body: "The Thanksgiving message drew 81 interactions on 645 reach, 12.56%, and the Flossing Day demonstration held 59.6% of viewers past 3 seconds, the highest view rate this week. The excerpts reach furthest and get saved; his Thanksgiving message drew the most likes and comments of the week, 70 and 7.",
      },
      {
        title: "Read search on core pages and clicks, not the average position alone",
        body: "Position moved this week alongside 2 changes the data cannot yet separate: the restored articles entering far down the results, and Google’s core update, which finished November 24. Clicks held near level (55 against 60) while position doubled, so position alone overstates the change. Compare from November 30 – December 6 on with November 2 – 8.",
      },
      {
        title: "Short.io keeps revising earlier weeks",
        body: "October 26 – November 1 moved again this week, the third revision of earlier weeks in 4 weeks. Read the whole trend on the same day and keep treating any single reading as provisional.",
      },
      {
        title: "Check what drives a direct-traffic rise before crediting it",
        body: "New visitors rose 181 to 210, but all of the rise was direct, averaging 6 seconds, and all of it desktop, while Google’s new users fell. A single week is not a pattern: read the December holiday weeks the same way before drawing one.",
      },
    ] as { title: string; body: string; client?: { title: string; body: string } }[],
  },

  /* ------------------------------------------------------------- NEXT MOVES */
  moves: {
    lede: "8 actions, each with the reason behind it and the number that shows whether it worked.",
    items: [
      {
        action: "Check the name searches and core pages in Search Console",
        owner: "Figment",
        metric: "edgard el chaar back to an average near 1, homepage back inside 3",
        body: "Open the query edgard el chaar in Search Console and look at it by page and by date, to see where the deep impressions come from. Do the same for the homepage. Google marked the core update complete on November 24 and advises waiting a full week, so compare from November 30 – December 6 on with November 2 – 8, the last full week before it. Trade press reports a December core update was pre-announced with no date, which may shorten that window.",
      },
      {
        action: "Find out where the Midtown booking link was posted",
        owner: "Figment",
        metric: "Every booking link placement recorded, so weekly swings can be explained",
        body: "Midtown went 4 to 38 in a week with no email and no paid advertising. Knowing where the link sits (Stories, bio, Google Business Profile) turns a spike into something we can repeat.",
      },
      {
        action: "Unpublish the Hello world post and fix the Sobol title",
        owner: "Figment",
        metric: "No default WordPress content in Search Console or GA4",
        body: "/2026/02/09/hello-world/ took a search impression this week. The Dr. Vitaliya Sobol profile took 4 search clicks with a title that has no site name. Redirect /lectures-a-interviews to /eec-publications/ if it was a V1 page. Confirm /copy-of-dr-edgard-el-chaar is unpublished and /author/lbm hidden, both carried from last week.",
      },
      {
        action: "Watch the restored articles in Search Console",
        owner: "Figment",
        metric: "Article clicks rising week on week from 17",
        body: "Read the Pages tab filtered to the restored addresses on December 2, as planned. 17 of the 43 now appear; symptoms-of-gum-disease and laser-gum-lifts appeared for the first time. Get the doctor review of the Blew Nose aftercare section, which drew 175 impressions this week.",
      },
      {
        action: "Write a title and description for the digital dentistry page",
        owner: "Figment",
        metric: "Digital dentistry back inside the top 5 and above 1 click a week",
        body: "0 clicks on 23 impressions at 15.39, against 10.35 the week before. Carried.",
      },
      {
        action: "Tag the email links and the EEC short links with UTM parameters",
        owner: "Figment",
        metric: "Next campaign's clicks appearing as attributable sessions rather than direct",
        body: "Email traffic to the site still cannot be measured. Tag every link that points at the site before the next send, and route its booking links through Short.io. Ninth cycle asking.",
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
        body: "Downloads were 7, most likely automated, with no episode since October 29. The Beyond the Plate excerpts reached the most accounts of any piece 3 weeks running, and the November 24 excerpt was saved 18 times. Ask Buzzsprout what the browser downloads were.",
      },
    ],
  },

  /* ---------------------------------------------------------------- THE PLAN */
  plan: {
    lede: "What we are doing next.",
    items: [
      {
        action: "Follow the restored articles in Google",
        body: "17 of the 43 articles now appear in Google results. We will follow their clicks through December.",
      },
      {
        action: "Watch search positions as Google’s update settles",
        body: "Google finished a broad ranking update on November 24. We will compare positions with the weeks before it once a full week has passed.",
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
        body: "The Beyond the Plate excerpts reached more people on Instagram than any other piece 3 weeks running. A new episode gives the next set.",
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
          "No campaign went out November 23 – 29 (Walter, November 30). The November 5 figures are as read from the Reporting tab on November 9 and were not re-read. Rates are calculated on delivered mail. Confirmed open rates so far: 12.3% August 1, 11.8% October 19, 11.5% October 28 and 10.0% November 5. GA4 recorded 2 sessions from campaignlp.constantcontact.com, a Constant Contact landing page, 1 engaged. Bounces 408 of 3,376 on November 5, 12.1%, carried in the internal sections rather than shown as a row.",
        noteClient:
          "Constant Contact. No campaign went out this week, so the figures shown are for the most recent campaign, the November 5 Veterans Day email, as reported earlier. Rates are calculated on delivered mail rather than on sends. Confirmed opens, where someone actually opened the message, are the reliable figure; all opens also counts mail clients that load images automatically.",
      },
      {
        id: "links",
        title: "Short links",
        rows: [
          ["Homepage link", "9 · from 16"],
          ["Booking · Midtown", "38 · from 4"],
          ["Booking · Upper East Side", "7 · from 3"],
          ["Booking total", "45 · from 7"],
          ["Other named links", "1 · from 1"],
          ["Named links total", "55 · from 24"],
        ],
        note: "Short.io API pull, November 30, 9:39 AM: the Path view, All clicks, with the catch-all /* filtered out in the query. No /* row came back, and the 4 listed paths sum to 55, which is every click on the domain. All and Human clicks are equal in both weeks. Every week in the trend was read the same morning: October 26 – November 1 now reads booking 25 and homepage 47, against 21 and 39 on November 23; November 2 – 22 unchanged. The 2 DDS-PC booking links took none in either week. Other named links: /website 1; /rCm2SW 0 against 1. No link carries UTM parameters.",
        noteClient:
          "Counts clicks on the practice’s named short links. Short.io can revise its counts for earlier weeks, so all 5 weeks shown were read on the same day and compare directly.",
      },
      {
        id: "website",
        title: "Website",
        rows: [
          ["Sessions", "245 · from 230"],
          ["New visitors", "210 · from 181"],
          ["Visits that engaged", "82 · from 101"],
          ["Direct visits", "147 · from 114"],
          ["Direct visitors engaged", "14.3% · 6 seconds average · from 15.8% and 9 seconds"],
          ["Visits from Google search", "79 · from 86"],
          ["Google visitors engaged", "65.8% · 61 seconds average · from 74.4% and 52 seconds"],
          ["Visits from other search engines", "7 · from 15"],
          ["Visits from the Instagram bio link", "1 · from 2"],
          ["Busiest day", "November 23 · 38 new visitors"],
          ["Landing pages", "43 · from 38"],
          ["Homepage landings", "131 · from 108"],
          ["Locations landings", "16 · from 10"],
          ["Doctor page landings", "29 · from 40"],
          ["Engaged visits starting on a restored article", "16 · from 17"],
          ["Desktop / mobile", "73% / 27% · from 66% / 34%"],
        ],
        note:
          "GA4 Data API pull for the Dr Edgar El Chaar property, November 30, 9:40 AM, with our own traffic filtered out of every report and November 16 – 22 re-read in the same run: unchanged, apart from Google engagement time, 52.1 seconds against 51.8. New users on the 404 page 10 against 7. Article landings 37 sessions on 14 of the 43 article addresses (checked against the Dental Blog index), 35 new users, 16 engaged, against 41, 41 and 17; article titles 38 views against 44. Doctor page landings are /doctors 14, Dr. El Chaar 4, Dr. Sobol 4, Dr. Dinoi 3, Dr. Castillo 2, Dr. Shulman 1 and Dr. Shiloah 1, against 40 led by /doctors 25; doctor titles 72 views against 105. /our-doctors/ now redirects to /doctors/ (Walter). Other search engines: Bing 4, DuckDuckGo 1, Ecosia 1 and Yahoo 1, all engaged, against Bing 12 and Yahoo 3. 1 session came from chatgpt.com, the first since October 5 – 11. Engagement time per active user 30.1 seconds against 33.9. Desktop and mobile shares are of active users. Landings count sessions that started on the page; the printout shows page views, 209 for the homepage. Landing pages are counted without (not set) and the blank row.",
        noteClient:
          "Visits from Google search averaged 61 seconds on the site, against 52, and the restored articles started 37 visits. New visitors rose to 210, and 82 visits engaged with the site, against 101, with the quietest days around Thanksgiving.",
      },
      {
        id: "instagram",
        title: "Instagram",
        rows: [
          ["Interactions", "166 · from 38"],
          ["Reach per day", "591 · from 197"],
          ["Engagement rate", "4.01% · from 2.76%"],
          ["Views", "7,479 · from 3,865"],
          ["Accounts engaged", "183 · from 57"],
          ["Followers", "3,370 · from 3,361"],
          ["Reels", "3 · 4,705 views · 1,205 average reach · 165 interactions"],
          ["Feed posts", "1 · 209 views · 67 reach · 1 interaction"],
          ["Reels, week before", "2 · 1,311 views · 453 average reach · 35 interactions"],
          ["Feed posts, week before", "1 · 324 views · 162 reach · 3 interactions"],
          ["Stories", "7 · 825 impressions · 115 average reach · from 4, 542 and 134"],
          ["Published", "3 reels · 1 feed post · 7 Stories"],
        ],
        note:
          "Metricool API pull for brand DDS PC, November 30, 9:39 AM, with November 16 – 22 re-read and restated in full the same morning. Account figures are window-scoped: 7,479 views covers every piece viewed during the week, against the 4,914 the 4 new pieces took (2,028 + 1,582 + 1,095 + 209). Story impressions are a different unit and are not added in. Engagement rate is interactions on posts and reels divided by reach per day times 7: 166 against 4,137 this week and 38 against 1,379 the week before. Interactions reconcile as 64, 81 and 20 on the reels and 1 on the carousel; the week before as 30 and 5 on the reels and 3 on the post, all read today through the Metricool connector. The November 24 reel ran 106 seconds, held 49.9% of viewers past 3 seconds and averaged 16.0 seconds watched; its 64 interactions are 36 likes, 1 comment, 9 shares and 18 saves, plus 4 reposts. The November 26 reel ran 18 seconds: 70 likes, 7 comments and 4 shares, plus 4 reposts. The November 27 reel ran 56 seconds, 59.6% past 3 seconds, 17.5 seconds watched; 12 likes, 3 shares and 5 saves. Stories: 4 on November 25, 2 on November 26 and 1 on November 27. Followers 3,361 to 3,370; Metricool’s gained and lost series reads 13 and 3 but has no November 29 value. No paid advertising ran (Walter, November 30), and every Metricool paid column is empty.",
        noteClient:
          "Account totals come from Metricool’s account-level figures, the same source every week, which keeps the comparison between weeks consistent. Figures count what happened during the 7 days of the report, and the account’s views cover every piece viewed in the week, not only the pieces published in it. Engagement rate is interactions divided by the week’s total reach, meaning average daily reach multiplied by 7. Figures for the week before were read again this week and include responses that arrived after last week’s report. No paid advertising ran this week.",
      },
      {
        id: "search",
        title: "Search",
        rows: [
          ["Average position", "29.71 · from 13.88 · US only"],
          ["Clicks", "55 · from 60"],
          ["Click rate", "2.05% · from 2.44%"],
          ["Impressions", "2,684 · from 2,458"],
          ["edgard el chaar", "position 16.82 · from 1.19 · 4 clicks"],
          ["dr edgard el chaar", "position 20.65 · from 1.50 · 3 clicks"],
          ["edgar el chaar", "position 1.00 · from 1.50 · 3 clicks"],
          ["dr el chaar", "position 2.21 · from 2.19 · 2 clicks"],
          ["dry socket with bone graft", "position 3.15 · from 2.27 · 1 click"],
          ["edgard el chaar dds pc", "position 1.33 · from 1.00 · 1 click"],
          ["Mobile", "33 clicks · 1,544 impressions · position 11.12 · all searches"],
          ["Desktop", "22 clicks · 1,125 impressions · position 47.16 · all searches"],
          ["Homepage", "26 clicks · 286 impressions · position 5.81"],
          ["Locations", "7 clicks · 177 impressions · position 6.45"],
          ["Article: dry socket with bone graft", "6 clicks · 561 impressions · position 5.48"],
          ["Article: how painful is a sinus lift", "4 clicks · 62 impressions · position 9.60"],
          ["Dr. Vitaliya Sobol", "4 clicks · 10 impressions · position 3.30"],
          ["Restored articles", "17 clicks · 2,194 impressions · 17 of the 43 so far"],
          ["Doctor pages", "10 clicks · 498 impressions"],
        ],
        note:
          "Search Console API pull, November 30, 9:40 AM, with November 16 – 22 re-read the same morning: impressions 2,458 against the 2,450 reported, click rate 2.44% against 2.45%, US position 13.88 against 13.91, clicks unchanged at 60. Totals come from the daily rows, the Chart.csv figures, and the device split confirms them: 33 + 22 + 0 = 55 clicks on 1,544 + 1,125 + 15 = 2,684 impressions. The headline position is weighted by impressions on the US-filtered daily rows, 40 clicks on 1,700 impressions; device and page positions cover all searches. Daily impressions 477, 409, 372, 372, 317, 378 and 359, Monday to Sunday; daily clicks 18, 10, 10, 6, 7, 1 and 3; daily position 15.84, 18.71, 24.80, 33.65, 30.49, 32.47 and 32.39 (all searches; US 16.8, 21.3, 30.1, 40.7, 37.8, 34.4 and 35.6). Page figures are per page and are not summed against the site total: 17 restored articles (checked against the Dental Blog index) took 2,194 and 17 clicks, the 7 doctor pages 498 and 10. The query sample withholds 69% of clicks and 54% of impressions. Query rows are the 6 with the most clicks, ties broken by impressions. Not shown: 3 more 1-click queries on 2 impressions each (dr el chaar nyc 1.00, how painful is a sinus lift 3.50, sinus lift pain 2.00), and edgard el chaar reviews 43.43 from 10.50 with no clicks. el chaar hours 53 impressions at 1.40, no clicks. Digital dentistry 0 clicks on 23 at 15.39. /2026/02/09/hello-world/ took 1 impression.",
        noteClient:
          "Totals come from Search Console’s daily figures. Google keeps processing search data for several days, so the most recent days are the least settled. Average position covers US searches only; lower is better. The restored articles now appear for many more searches, most of them further down the results, which raises the average. Google also finished a broad update to how it ranks results on November 24, and positions moved across the site, the main pages included. Google advises judging an update like this a full week after it finishes, so we will compare in the coming weeks. An average position counts every appearance, so a few appearances far down the results can raise it while searches for the practice name still lead to the site: edgard el chaar took 4 clicks and dr edgard el chaar 3. Page figures are counted per page, so they can add up to more than the site total.",
      },
      {
        id: "podcast",
        title: "Podcast",
        rows: [
          ["Downloads this week", "7"],
          ["Through web browsers", "7 · from 0"],
          ["Through everything else", "0 · from 7"],
          ["The week before", "7"],
          ["Last 30 days", "92"],
          ["Last 90 days", "720"],
          ["Lifetime downloads", "5,864"],
          ["Episodes published", "52"],
          ["Most recent episode", "October 29 · Beyond the Plate · 29 downloads"],
          ["Previous episode", "September 30 · Biology Always Wins · 28 downloads"],
          ["New York share", "551 of 5,858 located downloads · 9.4%"],
        ],
        note:
          "This week’s 7 is lifetime downloads rising from 5,857 on November 23 to 5,864 on November 30, and Buzzsprout’s dashboard shows 5,864 (Walter). The app report agrees: its cumulative total rose 5,851 to 5,858. All 7 are Web Browser (1,717 to 1,724), after 2 weeks at 0; the location report adds Paris 5, Boston 1 and Kuala Lumpur 1, and the 7 are 1 each on 7 older episodes, so they are most likely automated. 30 and 90 days from the per-episode export, 92 and 720; the dashboard reads 80 and 719, a 30-day gap that last week was 0. Beyond the Plate (October 29) is at 29, none this week. New York 551 of 5,858 located downloads. The new per-agent snapshot is in the cycle ledger.",
        noteClient:
          "Buzzsprout reports downloads over the most recent 7, 30 and 90 days. This week’s figure is the change in the lifetime total between 2 readings a week apart. The 30 and 90 day figures are summed from Buzzsprout’s episode report, the same source every week, and can differ from its dashboard. Buzzsprout also splits downloads by the software that requested them; that split varies a lot from week to week, so it is shown here rather than relied on. The most recent episode, Beyond the Plate, went out October 29.",
      },
      {
        id: "method",
        title: "How this was measured",
        rows: [],
        faq: [
          { q: "What the report covers", a: "November 23 to 29, 2026, 7 full days, Monday to Sunday, compared with November 16 to 22. Both weeks are the same length, so every comparison is direct." },
          { q: "What the trend lines show", a: "Each measure over the last 5 weeks, from October 26 to November 1 through this week. Earlier weeks are shown as last reported, the week before as read again this week, and every short link week as read on November 30. The line shows the shape; the values are in each line’s label and in the detail panels." },
          { q: "Why last week’s figures differ from last week’s report", a: "Instagram, search and short link figures for November 16 to 22 were read again on November 30. Instagram posts keep gathering responses for days after they go out, which moved last week’s interactions from 32 to 38. Search appearances moved from 2,450 to 2,458. Short.io revised its count for October 26 to November 1 again, which is why that week reads 25 booking clicks rather than 21; the later weeks read the same. Website figures read the same. Podcast downloads are not read again, because they are measured as the change in a lifetime counter between 2 readings." },
          { q: "Why Instagram shows different view counts than this report", a: "Every Instagram figure here comes from Metricool, the same source every week, which is what makes the week-to-week comparisons hold. Instagram’s own app reports its own totals and they do not match: on November 2 the October 28 reel read 12.6K in the app against 11.32K in Metricool. 2 things cause that. The report’s account figures count what happened inside the 7 days, while the app counts everything since a piece went up, so the app climbs away from the report over time. Beyond that the 2 platforms count a view differently, and neither publishes how. The report stays with Metricool rather than mixing sources." },
          { q: "How engagement rate is calculated", a: "Interactions divided by the week’s total reach, meaning the share of people who saw something and responded to it. Total reach is the average daily reach multiplied by 7, so it will not match interactions divided by the daily figure shown on the scoreboard. It is not calculated against follower count, which would make it look higher than it is." },
          { q: "Why visits from Google differ from search clicks", a: "Search clicks come from Search Console and count clicks on Google’s results. Visits from Google search come from Google Analytics, which can also credit Google with a later visit from someone who came from a Google search earlier. The 2 systems count differently, so the figures do not match." },
          { q: "What counts as an engaged visit", a: "Google Analytics counts a visit as engaged if it lasts at least 10 seconds, views a second page, or completes a key action." },
          { q: "How email open and click rates are calculated", a: "On mail that was delivered, not on the number sent, because the 2 differ whenever part of a list no longer reaches people. Opens are reported twice. A confirmed open means someone opened the message. Most mail clients now load images automatically, which registers as an open whether or not anyone read it, and those are counted separately as proxy opens. The confirmed figure is the one to work from." },
          { q: "How search position is calculated", a: "Averaged across the week’s US searches, weighted by how often the site appeared each day. Lower is better: a position of 1 is the top result. When new pages begin to appear in results they usually enter further down, which can raise the average position number in the same week that appearances and clicks rise. Google also releases broad updates to how it ranks results, and positions across many sites move while one rolls out; Google ran one from November 10 to November 24 and recommends judging its effect a full week after it finishes." },
          { q: "How short link clicks are counted", a: "Clicks on the practice’s named short links. Clicks on addresses that are not one of the practice’s links are left out. Short.io can revise its counts for earlier weeks, so every week in the trend is read on the same day. The booking and homepage links existed in all 5 weeks and compare directly." },
          { q: "What is not in this report", a: "No paid advertising ran this week, and no email campaign went out. Facebook figures are not reported because Meta retired the metric behind post views in June 2026." },
        ],
        note: "Every figure in this report comes straight from the source platforms or is arithmetic on 2 figures already present. Nothing is estimated.",
      },
    ],
  },
};
