/* ==========================================================================
   REPORT DATA  ·  Edgard El Chaar, DDS, PC
   --------------------------------------------------------------------------
   This is the only file that changes between reporting cycles, unless the
   structure changes. Edit figures and narrative strings below.

   CADENCE — weekly, Monday to Sunday, permanent.
     This report covers November 16 – 22 against November 9 – 15.

   STRUCTURE. page.tsx is server-rendered and reads:
     R.compared, scoreboard.weeks, and per scoreboard row group / trend / fmt;
     R.engagement (visits and engaged visits by source). Trend arrays run
     oldest to newest; the last value is this week. Points older than the
     week before are as first reported (the ledgers); the week before is
     re-read this cycle; short link weeks are all read November 23.

   API PULLS. All 4 figures read through the APIs on November 23, 9:13 –
     9:14 AM New York, by the scripts in the NYCDS repo, each run with
     --client eec. Each pull re-reads November 9 – 15 in the same run, and
     GA4 leaves out our own traffic in every report. Stories, reel retention
     and last week's per-piece Instagram figures from the Metricool connector,
     the same morning.

   COMPARISON COLUMN RESTATED. November 9 – 15 as read on November 23:
     Instagram interactions 66 against the 59 deployed, views 7,359 against
     7,341, reach per day 340 against 339, engagement rate 2.77% against
     2.49%. Search impressions 1,094 against 1,089, click rate 5.30% against
     5.33%, US position 8.23 against 8.24, clicks unchanged at 58. GA4
     unchanged: sessions 306, new visitors 252, Google 78.

   SHORT LINKS. All 5 weeks read November 23 (the rule since November 9).
     Short.io re-counted every week again between November 16 and 23: its
     All-clicks path view now returns what it reported as Human clicks on
     November 16 (November 9 – 15: 74, the Human figure, against 97). Every
     short link point moves, so the trend-shift guard flags both rows by
     design.

   SOCIAL — drafted by Figment from Metricool in the social team’s voice. The
     social lead’s write-up follows after review; replace it then and re-check
     any figure it changes.

   ENCODING — literal characters for apostrophes, dashes and the minus sign.
     No \u escapes. Mixing the two made string edits fail silently before.

   Nothing here is estimated or inferred. Every value is carried from a source
   pull, or is plain arithmetic on two figures already present.

   SOURCE WINDOWS:
     Instagram (Metricool API)        Nov 16 – 22 and Nov 9 – 15, both read
                                      Nov 23. Points older than Nov 9 from the
                                      Metricool ledger
     Search Console (API)             Nov 16 – 22 and Nov 9 – 15, both read
                                      Nov 23. US position from the US-filtered
                                      daily rows, weighted by impressions
     Website (GA4 Data API)           Nov 16 – 22 and Nov 9 – 15, both read
                                      Nov 23, property 521198918, our own
                                      traffic filtered out
     Short links (Short.io API)       all 5 weeks read Nov 23. Path view, All
                                      clicks, /* filtered out in the query
     Podcast (Buzzsprout)             overview, agent and location CSVs
                                      exported Nov 23, against the Nov 16
                                      baselines, lifetime 5,850 and agent
                                      total 5,844
     Email (Constant Contact)         no campaign sent Nov 16 – 22; the Nov 5
                                      campaign as read Nov 9
     Trend history                    Oct 19 – Nov 8 from the ledgers, as
                                      reported; Nov 9 – 15 re-read Nov 23;
                                      Nov 16 – 22 read Nov 23. Short links: all
                                      weeks Nov 23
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

   This week leads on search again: appearances more than doubled for a
   second week as Google showed more of the restored articles and the new
   doctor pages, and visits from Google rose. */
const LEAD = {
  kicker: "Website and search",
  headline: "Search appearances more than doubled again as Google showed more of the new pages.",
  deck: "The site appeared in Google results 2,450 times, against 1,094 the week before. 15 of the 43 restored articles now appear in results, up from 7, and visits from Google search rose to 86, with 64 of them engaging with the site.",
  figures: [
    { v: "2,450", l: "Appearances in Google" },
    { v: "86", l: "Visits from Google search" },
    { v: "15", l: "Restored articles in Google results" },
  ],
  figureNote: "Against 1,094, 78 and 7 the week before.",
  internalNote:
    "Second week of the new pages. Impressions 1,094 to 2,450 and clicks 58 to 60; daily impressions held between 304 and 406 all week, against 94 to 286 the week before. Restored articles: 15 pages with impressions, 1,960 page impressions and 18 clicks, from 7, 574 and 9; dry socket alone 860 and 10. Doctor pages 565 and 9, from 307 and 3. US position 8.23 to 13.91 and click rate 5.30% to 2.45%, diluted again by articles entering far down (desktop 29.95). Google visits 78 to 86, 74.4% engaged. New visitors 252 to 181: the week before carried 97 new users landing on article addresses with 5 engaged and 26 on the 404 page; this week 41 and 7, with some overlap between the 2. Engaged sessions still rose, 97 to 101. Doctor page landings 18 to 40, with /our-doctors/ gone from both GA4 and Search Console. Short.io re-counted every week again and now reports what it called Human clicks; on that basis booking 7, against 6 to 23 in the earlier weeks, and homepage 16, the lowest of the 5. Instagram quiet: interactions 66 to 32, reach per day 340 to 197, Story impressions 2,354 to 542.",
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
    text: "15 of the 43 restored articles now appear in Google results, up from 7, and they drew 18 clicks, against 9. The article on dry socket after a bone graft appeared 860 times and drew 10 clicks.",
  },
  {
    role: "Website",
    text: "Visits from Google search rose to 86 from 78, and 64 of them engaged with the site. Doctor pages were the starting page for 40 visits, against 18, led by the Doctors page with 25 and Dr. Jonathan Shiloah’s profile with 9.",
  },
  {
    role: "Instagram",
    text: "The November 18 reel, a second excerpt from the Beyond the Plate episode with Alexandra Cerone, drew 25 interactions on 476 accounts reached, an engagement rate of 5.25%, and was reposted 4 times.",
  },
];

const BRIEF_INTERNAL: BriefItem[] = [
  {
    role: "What improved",
    text: "Impressions 1,094 to 2,450 and clicks 58 to 60. Restored articles 15 pages, 1,960 page impressions and 18 clicks, from 7, 574 and 9; dry socket 860 and 10. Doctor pages 565 and 9, from 307 and 3; doctor page landings 18 to 40, Dr. Shiloah’s profile 9. Google visits 78 to 86, 74.4% engaged against 69.2%. Bing 4 to 12 sessions, 9 engaged. Engaged sessions 97 to 101 and engagement time 29.1 to 33.9 seconds per active user. Article landings 41 with 17 engaged, against 98 with 5. 404 new users 26 to 7.",
  },
  {
    role: "What softened",
    text: "US position 8.23 to 13.91 and click rate 5.30% to 2.45%, diluted by article pages deep in the results. New visitors 252 to 181 and direct 200 to 114, most likely mostly the old-address and article-landing traffic of launch week (no source-by-landing split to confirm). Short links on Short.io’s new count: booking 23 to 7, homepage 43 to 16. Instagram: interactions 66 to 32, views 7,359 to 3,861, reach per day 340 to 197, accounts engaged 107 to 57, Stories 15 to 4. Followers down 1.",
  },
  {
    role: "Next action",
    text: "Confirm whether /our-doctors/ now redirects to /doctors/ (it vanished from GA4 and Search Console this week). Unpublish /copy-of-dr-edgard-el-chaar, a duplicate doctor page that took a landing. Fix the Dr. Vitaliya Sobol page title and hide /author/lbm. Read the restored articles in Search Console as planned, December 2. Settle the short link basis with Walter.",
  },
];

export const R = {
  client: "Edgard El Chaar, DDS, PC",
  studio: "Figment Creative",
  period: "November 16 – 22, 2026",
  compared: "Compared with November 9 – 15",
  context: "November 16 – 22, 2026 · compared with the week before",

  meta: [
    { k: "This week", v: "November 16 – 22, 2026" },
    { k: "Compared with", v: "November 9 – 15, 2026" },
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
    bandA: "Previous week · Nov 9 – 15",
    bandB: "This week · Nov 16 – 22",
    /* GA4 API pull, both weeks read November 23 with our own traffic filtered
       out. The previous week re-reads unchanged at 252. `shade` marks the
       previous week. */
    daily: [
      { d: "Nov 9", v: 43, shade: true },
      { d: "Nov 10", v: 31, shade: true },
      { d: "Nov 11", v: 25, shade: true },
      { d: "Nov 12", v: 68, shade: true },
      { d: "Nov 13", v: 40, shade: true },
      { d: "Nov 14", v: 30, shade: true },
      { d: "Nov 15", v: 15, shade: true },
      { d: "Nov 16", v: 37 },
      { d: "Nov 17", v: 29 },
      { d: "Nov 18", v: 35 },
      { d: "Nov 19", v: 27 },
      { d: "Nov 20", v: 23 },
      { d: "Nov 21", v: 13 },
      { d: "Nov 22", v: 17 },
    ],
    note:
      "181 new visitors against 252, and sessions 306 to 230, yet engaged sessions rose 97 to 101 and engagement time per active user 29.1 to 33.9 seconds. Most of the fall is the launch-week traffic leaving: new users landing on article addresses fell 97 to 41 and on the 404 page 26 to 7. The 2 groups overlap, since some 404 arrivals last week were article addresses hit before launch, so the distinct drop is roughly 60 of the 71. Article landings now engage: 17 of 41, against 5 of 98. Direct 200 to 114, 15.8% engaged against 14.5%. November 16 was the busiest day at 37; the weekend was the quietest, 13 and 17.",
    noteClient:
      "181 new visitors this week, against 252 the week before, when the restored articles first went live and drew many brief visits. More of this week’s visits engaged with the site: 101, against 97.",
  },

  /* ------------------------------------------------- VISITS THAT ENGAGED */
  engagement: {
    title: "Which visits engaged",
    lede: "Every visit to the website this week, by where it came from. The darker part of each bar is the visits that engaged with the site.",
    /* GA4 API pull, November 16 – 22, our own traffic filtered out. Other
       sources combines 9 sources with 30 sessions and 19 engaged; seconds are
       engagement time divided by sessions, 1,131 ÷ 30 = 38. 1 session with no
       source is left out of the 3 rows. */
    rows: [
      { label: "Direct", sessions: 114, engaged: 18, seconds: 9 },
      { label: "Google search", sessions: 86, engaged: 64, seconds: 52 },
      { label: "Other sources", sessions: 30, engaged: 19, seconds: 38 },
    ],
    note:
      "Direct 114 sessions with 18 engaged, 15.8%, averaging 9.5 seconds, against 200, 29 and 6.7. Google 86 at 74.4% engaged, averaging 51.8 seconds against 67.8. Other sources: 9 sources, 30 sessions, 19 engaged, 38 seconds on average: Bing 12 with 9 engaged at 79 seconds, LinkedIn 4, m.facebook.com 3, Yahoo 3, campaignlp.constantcontact.com 2, the Instagram bio link 2, pemphigus.org 2, facebook.com 1 and zocdoc.lightning.force.com 1. Search engines other than Google sent 15. Our own visits stay filtered out: eec-prototype.vercel.app and figmentcreative.com.",
    noteClient:
      "Google search sent 86 visits, up from 78, and 64 of them engaged with the site. Bing and Yahoo added 15 more search visits, 12 of which engaged.",
  },

  /* ------------------------------------------------------------ SCOREBOARD */
  scoreboard: {
    lede: "Each measure this week and the week before, with its trend over the last 5 weeks. This week is the plum dot.",
    weeks: ["Oct 19", "Oct 26", "Nov 2", "Nov 9", "Nov 16"],
    cols: [
      { label: "This week", sub: "Nov 16 – 22" },
      { label: "Previous week", sub: "Nov 9 – 15" },
    ],
    rows: [
      /* Groups render in the order the rows appear. Search leads (appearances
         more than doubled again), then Website, where Google visits grew;
         within each group the rows that grew come first. Every row note
         carries the context that explains the figure. Short link weeks are
         all read November 23 (see the header). */
      {
        k: "Search impressions",
        note: "Times the site appeared in Google results. 15 of the 43 restored articles now appear, up from 7",
        group: "Search", fmt: "int",
        trend: [466, 428, 498, 1094, 2450],
        cells: [{ v: "2,450", c: "+123.9%", dir: "up" }, { v: "1,094", c: "", dir: "flat" }],
      },
      {
        k: "Search clicks",
        note: "Clicks from Google results to the site. The restored articles took 18, up from 9, and the homepage 27",
        group: "Search", fmt: "int",
        trend: [52, 41, 48, 58, 60],
        cells: [{ v: "60", c: "+3.4%", dir: "up" }, { v: "58", c: "", dir: "flat" }],
      },
      {
        k: "Search click rate",
        note: "Share of people who saw the site in Google and clicked through. Appearances more than doubled again while clicks rose, so the share is lower",
        group: "Search", fmt: "pct",
        trend: [11.16, 9.58, 9.64, 5.30, 2.45],
        cells: [{ v: "2.45%", c: "−2.85 points", dir: "down" }, { v: "5.30%", c: "", dir: "flat" }],
      },
      {
        k: "Average search position",
        note: "US searches only, and lower is better. The restored articles enter further down the results than searches for the practice, which raises the average position number, while the homepage held its place",
        group: "Search", fmt: "pos",
        trend: [5.25, 4.79, 4.51, 8.23, 13.91],
        cells: [{ v: "13.91", c: "from 8.23", dir: "down" }, { v: "8.23", c: "", dir: "flat" }],
      },
      {
        k: "Visits from Google search",
        note: "64 of the 86 engaged with the site, against 54 of 78",
        group: "Website", fmt: "int",
        trend: [83, 64, 83, 78, 86],
        cells: [{ v: "86", c: "+10.3%", dir: "up" }, { v: "78", c: "", dir: "flat" }],
      },
      {
        k: "Website new visitors",
        note: "The week before included many brief visits as the restored articles went live. Visits that engaged with the site rose to 101, from 97",
        group: "Website", fmt: "int",
        trend: [294, 156, 218, 252, 181],
        cells: [{ v: "181", c: "−28.2%", dir: "down" }, { v: "252", c: "", dir: "flat" }],
      },
      {
        k: "Booking link clicks",
        note: "Midtown 4 and Upper East Side 3. On Short.io’s new count, applied to every earlier week, the week before was the highest of the 5 weeks shown",
        group: "Short links", fmt: "int",
        trend: [6, 21, 15, 23, 7],
        cells: [{ v: "7", c: "−69.6%", dir: "down" }, { v: "23", c: "", dir: "flat" }],
      },
      {
        k: "Homepage link clicks",
        note: "Clicks on the short link to the homepage. Short.io changed how it counts clicks and applied the change to every earlier week, so all 5 weeks shown use the new count",
        group: "Short links", fmt: "int",
        trend: [56, 39, 57, 43, 16],
        cells: [{ v: "16", c: "−62.8%", dir: "down" }, { v: "43", c: "", dir: "flat" }],
      },
      {
        k: "Followers",
        note: "3,361 followers, steady on the week",
        group: "Instagram", fmt: "int",
        trend: [3267, 3353, 3352, 3362, 3361],
        cells: [{ v: "3,361", c: "−1", dir: "down" }, { v: "3,362", c: "+10", dir: "flat" }],
      },
      {
        k: "Instagram views",
        note: "Metricool’s account total for every format, including earlier posts. The pieces published the week before have taken 2,667 views so far, against 1,422 for this week’s",
        group: "Instagram", fmt: "int",
        trend: [2951, 16731, 7580, 7359, 3861],
        cells: [{ v: "3,861", c: "−47.5%", dir: "down" }, { v: "7,359", c: "", dir: "flat" }],
      },
      {
        k: "Instagram reach per day",
        note: "Average accounts reached each day. The week before included the November 10 excerpt, which has reached 553 accounts; this week’s November 18 excerpt has reached 476",
        group: "Instagram", fmt: "int",
        trend: [136, 1396, 388, 340, 197],
        cells: [{ v: "197", c: "−42.1%", dir: "down" }, { v: "340", c: "", dir: "flat" }],
      },
      {
        k: "Instagram interactions",
        note: "Likes, comments, saves and shares. The week before included the November 10 excerpt, which has drawn 44; this week’s November 18 excerpt has drawn 25",
        group: "Instagram", fmt: "int",
        trend: [31, 275, 127, 66, 32],
        cells: [{ v: "32", c: "−51.5%", dir: "down" }, { v: "66", c: "", dir: "flat" }],
      },
      {
        k: "Instagram engagement rate",
        note: "Interactions divided by the week’s total reach. On its own reach, the November 18 reel came in at 5.25%",
        group: "Instagram", fmt: "pct",
        trend: [3.26, 2.81, 4.68, 2.77, 2.32],
        cells: [{ v: "2.32%", c: "−0.45 points", dir: "down" }, { v: "2.77%", c: "", dir: "flat" }],
      },
      {
        k: "Podcast downloads",
        note: "No new episode has gone out since October 29; Beyond the Plate has taken 29 downloads. Lifetime downloads now stand at 5,857",
        group: "Podcast", fmt: "int",
        trend: [77, 57, 44, 11, 7],
        cells: [{ v: "7", c: "−36.4%", dir: "down" }, { v: "11", c: "", dir: "flat" }],
      },
    ],
  },

  /* ----------------------------------------------------------- WHAT WORKED */
  worked: {
    lede: "The November 18 reel, a second excerpt from the Beyond the Plate conversation with Alexandra Cerone, drew 25 interactions on 476 reach, 5.25%, with 3 comments and 4 reposts; viewers watched 12.8 of its 88 seconds on average, 14.6%, and 38.0% stayed past 3 seconds. The November 20 reel with Dr. Cinzia Dinoi reached 347 and drew 4; the November 19 patient story reached 141 and drew 3. The 3 new pieces took 1,422 of the account’s 3,861 views.",
    ledeClient: "The November 18 reel, a second excerpt from the Beyond the Plate episode, drew 25 interactions from 476 accounts reached, an engagement rate of 5.25%, and was reposted 4 times.",
    /* The title is the reel caption's first line, verbatim. */
    hero: {
      url: "https://www.instagram.com/reel/Df5k5nOBUEs/",
      title: "Changing the way we eat is rarely as simple as knowing what is “healthy.”",
      date: "November 18",
      format: "Reel",
      stats: [
        { v: "695", l: "Views" },
        { v: "476", l: "Reach" },
        { v: "25", l: "Interactions" },
        { v: "5.25%", l: "Engagement" },
      ],
      why:
        "A second excerpt from the latest podcast episode, Beyond the Plate, in which Alexandra Cerone explains that lasting change starts with recognizing what you truly want to change, then moves from awareness to action and on to keeping those changes up over time. It drew 25 interactions, among them 3 comments, plus 4 reposts, and reached 476 accounts. Its engagement rate, interactions divided by reach, was 5.25%.",
    },
    /* Every feed piece of the week gets a card (Walter flagged 2 missing on
       November 16). Titles are each caption's first sentence, verbatim. */
    gallery: [
      {
        url: "https://www.instagram.com/p/Df77hNkB8SG/",
        title: "Sometimes, the hardest part of treatment is simply feeling comfortable enough to take that first step.",
        date: "November 19", format: "Feed post", views: 268, reach: 141, interactions: 3,
      },
      {
        url: "https://www.instagram.com/reel/Df-pqHxB69P/",
        title: "Sometimes, the fear of finding out what’s wrong is what keeps us from seeking care.",
        date: "November 20", format: "Reel", views: 459, reach: 347, interactions: 4,
      },
    ],
    galleryNote:
      "The November 19 post shares a patient’s story of overcoming dental anxiety, crediting Leilani’s warm welcome and Nelly’s gentle approach to treatment. In the November 20 reel, Dr. Cinzia Dinoi reminds viewers that fear does not have to stand in the way of their health. Engagement is interactions divided by reach.",
  },

  /* ---------------------------------------------------------------- SOCIAL */
  /* Drafted by Figment for November 16 – 22 from the Metricool pull, in the
     social team’s usual voice. The social lead’s write-up follows after
     review: replace it then, and re-check any figure it changes. */
  social: {
    title: "Social",
    lede: "How Instagram performed this week, and what we will keep doing.",
    items: [
      "The account stands at 3,361 followers. It reached an average of 197 accounts a day, and 57 accounts engaged with the content.",
      "The November 18 reel, a second excerpt from the Beyond the Plate episode with Alexandra Cerone, reached 476 accounts and drew 25 interactions, among them 3 comments, plus 4 reposts. Its engagement rate was 5.25%.",
      "The November 19 post shared a patient’s story of overcoming dental anxiety, and the November 20 reel featured Dr. Cinzia Dinoi on not letting fear stand in the way of care. Stories added 542 impressions, reaching 134 accounts on average.",
    ],
    takeaway:
      "The Beyond the Plate excerpts drew the strongest response in both weeks they ran: the November 10 excerpt has now drawn 44 interactions and the November 18 excerpt 25. Patient stories and doctor-led reels round out the mix.",
  },

  /* -------------------------------------------------------- NEEDS ATTENTION */
  attention: {
    lede: "8 things worth a second look, each labeled so it is clear which to act on and which to note.",
    items: [
      {
        tag: "Note",
        title: "Second week of the new pages: appearances more than doubled again",
        body:
          "Impressions 1,094 to 2,450 and clicks 58 to 60, with daily impressions between 304 and 406 all week against 94 to 286 the week before. The restored articles took 1,960 page impressions and 18 clicks on 15 pages, from 574 and 9 on 7: dry-socket-with-bone-graft 860 and 10 at 5.12, signs-of-failed-gum-graft 401 and 3 at 10.52, accidentally-blew-nose-after-sinus-lift 224 and 3 at 10.40, sinus-lift-long-term-side-effects 133 and 2. 8 articles appear for the first time, most of them far down: sinus-lift-recovery-experience 95 at 69.18, soft-tissue-graft 58 at 63.10, laser-treatment-for-gum-disease 22 at 71.68, how-painful-is-a-sinus-lift 20 at 14.15. Doctor pages 565 and 9, from 307 and 3: Dr. Edgard El Chaar’s profile 221 and 3 at 4.07, Dr. Shiloah’s 54 and 3.",
      },
      {
        tag: "Measurement",
        title: "Position and click rate fell again for the same reason",
        body:
          "US position 8.23 to 13.91 and click rate 5.30% to 2.45%. Desktop went 14.11 to 29.95 while mobile held, 5.98 to 6.33, so the deep article appearances are mostly on desktop. Core pages: homepage 2.74 to 2.71, About 3.99 to 3.67, Locations 2.94 to 3.31, Dental Services 3.56 to 4.54 (page positions cover all searches). Core pages took 877 page impressions and 33 clicks against 1,343 and 47, but 260 and 8 of last week’s were /our-doctors/, which has none this week. Keep reading position and click rate on the core pages until the articles settle.",
      },
      {
        tag: "Real gap",
        title: "/our-doctors/ has dropped out of GA4 and Search Console",
        body:
          "No landings, no views and no impressions this week, against 4 landings, 17 views and 260 impressions. /doctors/ landings rose 8 to 25 and the 404 page had only 7 new users, which fits a redirect to /doctors/. If it was unpublished without a redirect instead, its search history is being lost. Confirm, then close the doctor-hub item.",
      },
      {
        tag: "Measurement",
        title: "Short.io re-counted every week again",
        body:
          "The All-clicks path view now returns what Short.io called Human clicks on November 16: November 9 – 15 reads 74, its Human figure then, against the 97 published, and Human share is 100% in both weeks. Every earlier week moved: booking 13 to 6, 27 to 21, 19 to 15 and 31 to 23 for October 19 to November 9; homepage 98 to 56, 55 to 39, 68 to 57 and 58 to 43. Restated on the same-day rule, so the trend-shift guard flags both rows by design. The locked rule to report Total rather than Human clicks is moot while the 2 are equal. This week booking 7 (Midtown 4, Upper East Side 3), above only October 19 at 6, and homepage 16, the lowest of the 5 weeks; other named links 1 (/rCm2SW, a second Website link created July 21). DDS-PC links 0.",
      },
      {
        tag: "Real gap",
        title: "WordPress leftovers",
        body:
          "/copy-of-dr-edgard-el-chaar took a landing: a live duplicate of the El Chaar profile. The Dr. Vitaliya Sobol profile’s title still has no site name (9 views). /terms-of-service (1 landing) and /pros-and-cons-of-all-on-4-dental-implants-and-factors-to-consider (3) took landings with no page title of their own, so they most likely show the 404 page. Last week’s old addresses (/covid-19-precautions-and-preventions, /services/10/ridgepreservation, /dental-implant-services, the /contact guesses and /author/lbm) took no landings this week.",
      },
      {
        tag: "Note",
        title: "Instagram had a quiet week",
        body:
          "Interactions 66 to 32, views 7,359 to 3,861, reach per day 340 to 197, accounts engaged 107 to 57. 2 reels, 1 post and 4 Stories went out, against 1 reel, 3 posts and 15 Stories, and Story impressions fell 2,354 to 542. The November 18 excerpt drew 25; the November 20 Dinoi reel 4, with 30.5% of viewers past 3 seconds and 4.85 seconds watched of 32. Followers down 1: 5 gained, 6 lost.",
      },
      {
        tag: "Measurement",
        title: "Podcast downloads 7, with no episode since October 29",
        body:
          "Lifetime 5,850 to 5,857, and the agent report agrees, 5,844 to 5,851. Exact split against the November 16 snapshot: Spotify 3, Apple Podcasts 2, Unknown 1, Amazon Echo 1, Web Browser 0. The per-episode export sums to 7, 124 and 728 for 7, 30 and 90 days; Buzzsprout’s dashboard reads 7, 124 and 727 (Walter). Beyond the Plate is at 29, 1 this week. No episode in the 3 full report weeks since October 29.",
      },
      {
        tag: "Note",
        title: "Last week restated",
        body:
          "November 9 – 15 re-read on November 23. Instagram interactions 66 against 59, views 7,359 against 7,341, reach per day 340 against 339, engagement rate 2.77% against 2.49%; followers 14 gained and 7 lost against 12 and 6. The November 10 reel now reads 981 views, 553 reach and 44 interactions (view rate 39.4%); the posts 730, 330 and 12 (November 13), 576, 216 and 7 (November 14) and 380, 163 and 3 (November 15). Search impressions 1,094 against 1,089, US position 8.23 against 8.24, click rate 5.30% against 5.33%, clicks unchanged at 58. GA4 unchanged. Short links: every week on Short.io’s new count (above). Metricool now reads October 26 and November 2 interactions at 285 and 130 against the 275 and 127 kept in the trend. The November 5 email was not re-read.",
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
        title: "The restored articles keep widening the site’s reach in search",
        body: "15 articles now appear, against 7, with 1,960 page impressions and 18 clicks. Clicks come from the articles in the top 11 positions: dry socket at 5.12 took 10 on 860, and failed gum graft, blew nose and sinus lift side effects took 2 or 3 each at about 10.5. Of the 8 appearing for the first time, 6 enter beyond position 14, and none has a click yet.",
      },
      {
        title: "Launch-week traffic was mostly passing through",
        body: "In launch week 97 new users landed on article addresses and 5 engaged; this week 41 did and 17 engaged. New visitors fell 71 while engaged sessions rose 4. Read the website on engaged visits and Google visits while that settles.",
      },
      {
        title: "Short.io’s counts are not stable enough to lead on",
        body: "It has re-counted every earlier week twice in 3 weeks, between November 3 and 9 and again between November 16 and 23, and now reports only what it used to call Human clicks. Read the whole trend on the same day and treat any single reading as provisional.",
      },
      {
        title: "The new doctor pages are becoming an entry point",
        body: "Doctor page landings went 18 to 40: the /doctors/ page 8 to 25 and Dr. Shiloah’s profile 2 to 9, and a search for his reviews took a click. The 18 includes the old /our-doctors/ page’s 4, and if /our-doctors/ now redirects, part of the hub’s rise is that traffic moving over. When a doctor features on Instagram, as Dr. Dinoi did on November 20, linking to their profile gives the post somewhere to send people.",
      },
    ] as { title: string; body: string; client?: { title: string; body: string } }[],
  },

  /* ------------------------------------------------------------- NEXT MOVES */
  moves: {
    lede: "8 actions, each with the reason behind it and the number that shows whether it worked.",
    items: [
      {
        action: "Confirm /our-doctors/ redirects to /doctors/",
        owner: "Figment",
        metric: "/our-doctors/ ends on /doctors/ in 1 hop",
        body: "It took no landings, views or impressions this week, against 4, 17 and 260. If it redirects, close the doctor-hub item; if it was unpublished, add the 301 in the Redirection plugin today so its search history carries over.",
      },
      {
        action: "Unpublish the duplicate El Chaar page and fix the Sobol title",
        owner: "Figment",
        metric: "No copy-of or untitled doctor pages in GA4 next week",
        body: "/copy-of-dr-edgard-el-chaar is live and took a landing. The Dr. Vitaliya Sobol profile’s title has no site name. Check /terms-of-service and /pros-and-cons-of-all-on-4-dental-implants-and-factors-to-consider, which took landings with no page title; redirect the second to the All-on-4 service page if it has no restored article.",
      },
      {
        action: "Watch the restored articles in Search Console",
        owner: "Figment",
        metric: "Article clicks rising week on week from 18",
        body: "Read the Pages tab filtered to the restored addresses on December 2, as planned. Of the high-traffic 4, how-painful-is-a-sinus-lift appeared for the first time this week, at 14.15. Get the doctor review of the Blew Nose aftercare section, which now draws 224 impressions.",
      },
      {
        action: "Write a title and description for the digital dentistry page",
        owner: "Figment",
        metric: "Digital dentistry back inside the top 5 and above 1 click a week",
        body: "0 clicks on 23 impressions at 10.35, against 0 on 63 at 3.41. Carried; the Our Doctors half of this item is overtaken by the /our-doctors/ change.",
      },
      {
        action: "Tag the email links and the EEC short links with UTM parameters",
        owner: "Figment",
        metric: "Next campaign's clicks appearing as attributable sessions rather than direct",
        body: "Email traffic to the site still cannot be measured. Tag every link that points at the site before the next send, and route its booking links through Short.io. Eighth cycle asking.",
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
        body: "Downloads were 7 with no episode since October 29. The Beyond the Plate excerpts drew the strongest Instagram response 2 weeks running, 44 and 25 interactions. Ask Buzzsprout what the browser downloads were; they have been 0 for 2 weeks.",
      },
      {
        action: "Settle how short links are read",
        owner: "Figment",
        metric: "A short link basis that does not move between readings",
        body: "Short.io’s All clicks now equals its Human clicks after a second re-count in 3 weeks. Decide with Walter whether to keep the same-day rule, and note where the booking and homepage links are placed so their weekly swings can be explained.",
      },
    ],
  },

  /* ---------------------------------------------------------------- THE PLAN */
  plan: {
    lede: "What we are doing next.",
    items: [
      {
        action: "Follow the restored articles in Google",
        body: "15 of the 43 articles now appear in Google results. We will follow their clicks through December.",
      },
      {
        action: "Tidy the doctor pages",
        body: "We are confirming the older Our Doctors page now leads to the new Doctors section, and removing a duplicate page.",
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
        body: "The Beyond the Plate excerpts drew the strongest response on Instagram 2 weeks running. A new episode gives the next set.",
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
          "No campaign went out November 16 – 22 (Walter, November 23: the last email was November 5). The November 5 figures are as read from the Reporting tab on November 9 and were not re-read. Rates are calculated on delivered mail. Confirmed open rates so far: 12.3% August 1, 11.8% October 19, 11.5% October 28 and 10.0% November 5. GA4 recorded 2 sessions from campaignlp.constantcontact.com, a Constant Contact landing page, both engaged, and none from app.constantcontact.com (6 the week before). The screenshot Walter sent on November 23 was the NYCDS Veterans Day email (3,768 sends, 32 clicks, 242 bounces), not EEC’s. Bounces 408 of 3,376 on November 5, 12.1%, carried in the internal sections rather than shown as a row.",
        noteClient:
          "Constant Contact. No campaign went out this week, so the figures shown are for the most recent campaign, the November 5 Veterans Day email, as reported earlier. Rates are calculated on delivered mail rather than on sends. Confirmed opens, where someone actually opened the message, are the reliable figure; all opens also counts mail clients that load images automatically.",
      },
      {
        id: "links",
        title: "Short links",
        rows: [
          ["Homepage link", "16 · from 43"],
          ["Booking · Midtown", "4 · from 12"],
          ["Booking · Upper East Side", "3 · from 11"],
          ["Booking total", "7 · from 23"],
          ["Other named links", "1 · from 8"],
          ["Named links total", "24 · from 74"],
        ],
        note: "Short.io API pull, November 23, 9:13 AM: the Path view, All clicks, with the catch-all /* filtered out in the query. No /* row came back, and the 4 listed paths sum to 24, which is every click on the domain. Short.io re-counted every earlier week between November 16 and 23, and its All clicks now equal what it reported as Human clicks: November 9 – 15 reads 74 against the 97 published (booking 23 against 31, homepage 43 against 58), which was exactly its Human figure on November 16. Human share is 100% in both weeks. Every week in the trend was read the same morning. The 2 DDS-PC booking links took none in either week. Other named links: /rCm2SW, a second Website link created July 21, 1; /OvWrQg, /website and /ddspc 0, against 5, 2 and 1. No link carries UTM parameters.",
        noteClient:
          "Counts clicks on the practice’s named short links. Short.io changed how it counts clicks and applied the change to every earlier week, which lowered each week’s figure, so all 5 weeks shown were read on the same day and compare directly.",
      },
      {
        id: "website",
        title: "Website",
        rows: [
          ["Sessions", "230 · from 306"],
          ["New visitors", "181 · from 252"],
          ["Visits that engaged", "101 · from 97"],
          ["Direct visits", "114 · from 200"],
          ["Direct visitors engaged", "15.8% · 9 seconds average · from 14.5% and 7 seconds"],
          ["Visits from Google search", "86 · from 78"],
          ["Google visitors engaged", "74.4% · 52 seconds average · from 69.2% and 68 seconds"],
          ["Visits from Bing and Yahoo", "15 · from 4"],
          ["Visits from the Instagram bio link", "2 · from 4"],
          ["Busiest day", "November 16 · 37 new visitors"],
          ["Landing pages", "38 · from 60"],
          ["Homepage landings", "108 · from 112"],
          ["Doctor page landings", "40 · from 18"],
          ["Engaged visits starting on a restored article", "17 · from 5"],
          ["Desktop / mobile", "66% / 34% · from 77% / 23%"],
        ],
        note:
          "GA4 Data API pull for the Dr Edgar El Chaar property, November 23, 9:14 AM, with our own traffic filtered out of every report and November 9 – 15 re-read in the same run: unchanged. New users on the 404 page 7 against 26. Article landings 41 sessions on 18 addresses, 41 new users, 17 engaged, against 98, 97 and 5 on the same basis (99, 98 and 5 as reported last week); the article titles took 44 views against 86. /pros-and-cons-of-all-on-4-dental-implants-and-factors-to-consider took 3 landings with no page title of its own, so it is counted out of the articles. Doctor page landings are /doctors/ 25 and 4 of its profiles 15 (Dr. Shiloah 9, Dr. El Chaar 4, Dr. Castillo 1, Dr. Sobol 1), against 18 including /our-doctors/ 4; /our-doctors/ has no landings or views this week. The doctor titles took 105 views, the hub 63, Dr. Shiloah 18. Bing 12 sessions with 9 engaged at 79 seconds, Yahoo 3; the week before Bing 4. Engaged-visit seconds are engagement time divided by sessions: direct 9.5, Google 51.8. Engagement time per active user 33.9 seconds against 29.1. Desktop and mobile shares are of active users. Landings count sessions that started on the page; the pull’s printout still shows page views, 204 for the homepage. Landing pages are counted without (not set) and the blank row. Spam referrals are excluded.",
        noteClient:
          "Visits from Google search rose to 86, and 74% of them engaged with the site. Doctor pages were the starting page for 40 visits, against 18, with the Doctors page at 25, and visits that began on a restored article were more engaged: 17, against 5. Bing and Yahoo sent 15 search visits, up from 4.",
      },
      {
        id: "instagram",
        title: "Instagram",
        rows: [
          ["Interactions", "32 · from 66"],
          ["Reach per day", "197 · from 340"],
          ["Engagement rate", "2.32% · from 2.77%"],
          ["Views", "3,861 · from 7,359"],
          ["Accounts engaged", "57 · from 107"],
          ["Followers", "3,361 · from 3,362"],
          ["Reels", "2 · 1,154 views · 412 average reach · 29 interactions"],
          ["Feed posts", "1 · 268 views · 141 reach · 3 interactions"],
          ["Reels, week before", "1 · 981 views · 553 reach · 44 interactions"],
          ["Feed posts, week before", "3 · 1,686 views · 236 average reach · 22 interactions"],
          ["Stories", "4 · 542 impressions · 134 average reach · from 15, 2,354 and 154"],
          ["Published", "2 reels · 1 feed post · 4 Stories"],
        ],
        note:
          "Metricool API pull for brand DDS PC, November 23, 9:14 AM, with November 9 – 15 re-read and restated in full the same morning. Account figures are window-scoped: 3,861 views covers every piece viewed during the week, against the 1,422 the 3 new pieces took (695 + 459 + 268). Story impressions are a different unit and are not added in. Engagement rate is interactions on posts and reels divided by daily reach summed over the week: 32 against 1,381 this week and 66 against 2,379 the week before. Interactions reconcile as 25 and 4 on the reels and 3 on the post; the week before as 44 on the November 10 reel and 12, 7 and 3 on the posts, all read today through the Metricool connector. The November 18 reel ran 88 seconds, held 38.0% of viewers past 3 seconds and averaged 12.8 seconds watched, 14.6% of its length; its 25 interactions are 22 likes and 3 comments, plus 4 reposts. The November 20 reel ran 32 seconds, 30.5% past 3 seconds, 4.85 seconds watched; 3 likes and 1 share. Stories from the Metricool connector: 1 each on November 17, 18, 19 and 20. Followers 3,362 to 3,361, 5 gained and 6 lost. No paid advertising ran (Walter, November 23), and every Metricool paid column is empty.",
        noteClient:
          "Account totals come from Metricool’s account-level figures, the same source every week, which keeps the comparison between weeks consistent. Figures count what happened during the 7 days of the report, and the account’s views cover every piece viewed in the week, not only the pieces published in it. Engagement rate is interactions divided by the week’s total reach, meaning average daily reach multiplied by 7. Figures for the week before were read again this week and include responses that arrived after last week’s report. No paid advertising ran this week.",
      },
      {
        id: "search",
        title: "Search",
        rows: [
          ["Average position", "13.91 · from 8.23 · US only"],
          ["Clicks", "60 · from 58"],
          ["Click rate", "2.45% · from 5.30%"],
          ["Impressions", "2,450 · from 1,094"],
          ["edgard el chaar", "position 1.19 · from 1.65 · 5 clicks"],
          ["edgard el chaar dds pc", "position 1.00 · from 1.50 · 1 click"],
          ["dry socket with bone graft", "position 2.27 · 3 clicks"],
          ["dry socket after tooth extraction and bone graft", "position 2.50 · 2 clicks"],
          ["sinus lift long-term side effects", "position 8.40 · 1 click"],
          ["jonathan shiloah, dds reviews", "position 6.00 · 1 click"],
          ["Mobile", "25 clicks · 1,736 impressions · position 6.33 · all searches"],
          ["Desktop", "35 clicks · 701 impressions · position 29.95 · all searches"],
          ["Homepage", "27 clicks · 308 impressions · position 2.71"],
          ["Article: dry socket with bone graft", "10 clicks · 860 impressions · position 5.12"],
          ["Locations", "5 clicks · 200 impressions · position 3.31"],
          ["Dr. Edgard El Chaar", "3 clicks · 221 impressions · position 4.07"],
          ["Dr. Jonathan Shiloah", "3 clicks · 54 impressions · position 6.83"],
          ["Doctors", "2 clicks · 205 impressions · position 5.93"],
          ["Restored articles", "18 clicks · 1,960 impressions · 15 of the 43 so far"],
          ["Doctor pages", "9 clicks · 565 impressions"],
        ],
        note:
          "Search Console API pull, November 23, 9:14 AM, with November 9 – 15 re-read the same morning: impressions 1,094 against the 1,089 reported, click rate 5.30% against 5.33%, US position 8.23 against 8.24, clicks unchanged at 58. Totals come from the daily rows, the Chart.csv figures, and the device split confirms them: 35 + 25 + 0 = 60 clicks on 701 + 1,736 + 13 = 2,450 impressions, tablets included. The headline position is weighted by impressions on the US-filtered daily rows, 52 clicks on 1,819 impressions; device and page positions cover all searches. Daily impressions 351, 406, 334, 354, 346, 304 and 355, Monday to Sunday; daily clicks 16, 12, 8, 8, 8, 4 and 4. Page figures are per page and are not summed against the site total: 15 restored articles took 1,960 and 18 clicks, the 7 doctor pages 565 and 9. The query sample withholds 70% of clicks and 63% of impressions. Name searches not shown as rows: dr el chaar 2.19 from 1.71 with 2 clicks, edgar el chaar 1.50 with 0 clicks against 4, jonathan shiloah 24 impressions at 6.79 with 0 clicks against 2. el chaar hours 48 impressions at 1.67, no clicks. /our-doctors/ has no impressions this week, against 260. Digital dentistry 0 clicks on 23 at 10.35.",
        noteClient:
          "Totals come from Search Console’s daily figures. Google keeps processing search data for several days, so the most recent days are the least settled. Average position covers US searches only; lower is better. 15 of the 43 restored articles and all of the new doctor pages now appear in results, so the site showed up far more often. New pages usually enter further down the results than searches for the practice name, which is why the average position number is higher this week. Page figures are counted per page, so they can add up to more than the site total.",
      },
      {
        id: "podcast",
        title: "Podcast",
        rows: [
          ["Downloads this week", "7"],
          ["Through web browsers", "0 · from 0"],
          ["Through everything else", "7 · from 11"],
          ["The week before", "11"],
          ["Last 30 days", "124"],
          ["Last 90 days", "728"],
          ["Lifetime downloads", "5,857"],
          ["Episodes published", "52"],
          ["Most recent episode", "October 29 · Beyond the Plate · 29 downloads"],
          ["Previous episode", "September 30 · Biology Always Wins · 28 downloads"],
          ["New York share", "551 of 5,851 located downloads · 9.4%"],
        ],
        note:
          "This week’s 7 is lifetime downloads rising from 5,850 on November 16 to 5,857 on November 23, the same method as previous weeks, and Buzzsprout’s dashboard shows 5,857 (Walter). The app report agrees: its cumulative total rose 5,844 to 5,851, also 7. Against the November 16 per-agent snapshot the split is exact: Spotify 3, Apple Podcasts 2, Unknown 1, Amazon Echo 1, Web Browser 0. 30 and 90 days from the per-episode export, 124 and 728; the dashboard reads 124 and 727. No new episode: 52 published, with Beyond the Plate (October 29) at 29 all time and 1 in the last 7 days. New York 551 of 5,851 located downloads. The new per-agent snapshot is in the cycle ledger.",
        noteClient:
          "Buzzsprout reports downloads over the most recent 7, 30 and 90 days. This week’s figure is the change in the lifetime total between 2 readings a week apart. The 30 and 90 day figures are summed from Buzzsprout’s episode report, the same source every week, and can differ a little from its dashboard. Buzzsprout also splits downloads by the software that requested them; that split varies a lot from week to week, so it is shown here rather than relied on. The most recent episode, Beyond the Plate, went out October 29.",
      },
      {
        id: "method",
        title: "How this was measured",
        rows: [],
        faq: [
          { q: "What the report covers", a: "November 16 to 22, 2026, 7 full days, Monday to Sunday, compared with November 9 to 15. Both weeks are the same length, so every comparison is direct." },
          { q: "What the trend lines show", a: "Each measure over the last 5 weeks, from October 19 to 25 through this week. Earlier weeks are shown as last reported, the week before as read again this week, and every short link week as read on November 23. The line shows the shape; the values are in each line’s label and in the detail panels." },
          { q: "Why last week’s figures differ from last week’s report", a: "Instagram, search and short link figures for November 9 to 15 were read again on November 23. Instagram posts keep gathering responses for days after they go out, which moved last week’s interactions from 59 to 66 and views from 7,341 to 7,359. Search appearances moved from 1,089 to 1,094. Short.io changed how it counts clicks and applied the change to every earlier week, which lowered each week’s figure; all 5 weeks shown use the new count and were read on the same day. The week before now reads 23 booking clicks rather than 31, and 43 homepage clicks rather than 58. Website figures read the same. Podcast downloads are not read again, because they are measured as the change in a lifetime counter between 2 readings." },
          { q: "Why Instagram shows different view counts than this report", a: "Every Instagram figure here comes from Metricool, the same source every week, which is what makes the week-to-week comparisons hold. Instagram's own app reports its own totals and they do not match: on November 2 the October 28 reel read 12.6K in the app against 11.32K in Metricool. 2 things cause that. The report’s account figures count what happened inside the 7 days, while the app counts everything since a piece went up, so the app climbs away from the report over time. Beyond that the 2 platforms count a view differently, and neither publishes how. The report stays with Metricool rather than mixing sources." },
          { q: "How engagement rate is calculated", a: "Interactions divided by the week’s total reach, meaning the share of people who saw something and responded to it. Total reach is the average daily reach multiplied by 7, so it will not match interactions divided by the daily figure shown on the scoreboard. It is not calculated against follower count, which would make it look higher than it is." },
          { q: "Why visits from Google differ from search clicks", a: "Search clicks come from Search Console and count clicks on Google’s results. Visits from Google search come from Google Analytics, which can also credit Google with a later visit from someone who came from a Google search earlier. The 2 systems count differently, so the figures do not match." },
          { q: "What counts as an engaged visit", a: "Google Analytics counts a visit as engaged if it lasts at least 10 seconds, views a second page, or completes a key action." },
          { q: "How email open and click rates are calculated", a: "On mail that was delivered, not on the number sent, because the 2 differ whenever part of a list no longer reaches people. Opens are reported twice. A confirmed open means someone opened the message. Most mail clients now load images automatically, which registers as an open whether or not anyone read it, and those are counted separately as proxy opens. The confirmed figure is the one to work from." },
          { q: "How search position is calculated", a: "Averaged across the week’s US searches, weighted by how often the site appeared each day. Lower is better: a position of 1 is the top result. When new pages begin to appear in results they usually enter further down, which can raise the average position number in the same week that appearances and clicks rise." },
          { q: "How short link clicks are counted", a: "Clicks on the practice’s named short links. Clicks on addresses that are not one of the practice’s links are left out. Short.io can revise its counts for earlier weeks, so every week in the trend is read on the same day. The booking and homepage links existed in all 5 weeks and compare directly." },
          { q: "What is not in this report", a: "No paid advertising ran this week, and no email campaign went out. Facebook figures are not reported because Meta retired the metric behind post views in June 2026." },
        ],
        note: "Every figure in this report is carried from a source pull or is arithmetic on 2 figures already present. Nothing is estimated.",
      },
    ],
  },
};
