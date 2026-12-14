/* ==========================================================================
   REPORT DATA  ·  Edgard El Chaar, DDS, PC
   --------------------------------------------------------------------------
   This is the only file that changes between reporting cycles, unless the
   structure changes. Edit figures and narrative strings below.

   CADENCE — weekly, Monday to Sunday, permanent.
     This report covers December 7 – 13 against November 30 – December 6.

   STRUCTURE. page.tsx is server-rendered and reads:
     R.compared, scoreboard.weeks, and per scoreboard row group / trend / fmt;
     R.engagement (visits and engaged visits by source). Trend arrays run
     oldest to newest; the last value is this week. Points older than the
     week before are as last reported (the ledgers); the week before is
     re-read this cycle; short link weeks are all read December 14.

   API PULLS. All 4 figures read through the APIs on December 14, 8:58 –
     8:59 AM New York, by the scripts in the NYCDS repo, each run with --client eec.
     Each pull re-reads November 30 – December 6 in the same run, and GA4
     leaves out our own traffic and serpcraft.online in every report. Stories,
     reel retention and last week's per-piece Instagram figures from the
     Metricool connector, the same morning.

   COMPARISON COLUMN RESTATED. November 30 – December 6 as read on December
     14: Instagram interactions 29 against the 22 deployed, views 3,745
     against 3,710, engagement rate 2.35% against 1.79%; reach per day 176
     unchanged. GA4 new visitors 205 against 206 and sessions 268 against
     269, with serpcraft.online now left out (Walter, December 7); Google 88
     unchanged. Search unchanged. Short links unchanged.

   SHORT LINKS. All 5 weeks read December 14 (the rule since November 9).
     November 9 – December 6 read the same as on December 7, so no week was
     restated and both short link rows pass the trend-shift guard.

   COLLAB POST (Walter, December 14). The December 7 veterans giveaway post
     (https://www.instagram.com/p/DgqSmvYJGhl/) is a collab post with NYC
     Dental Smiles. Metricool lists it only under brand NYCDS (6338794), read
     December 14 at 605 views, 287 reach and 7 interactions (4 likes, 3
     shares); DDS PC's posts list is empty for the week. Walter chose to show
     it as a gallery card and a detail row with its own figures and to leave
     the DDS PC totals unchanged (they never include it); the Yomi reel stays
     the hero. The same post leads the NYCDS report.

   THIS WEEK. Google released a spam update December 8, complete December
     9; the December core update, announced November 24, has not started.
     Walter confirmed that no email and no paid advertising ran December 7 –
     13.

   SOCIAL — drafted by Figment from Metricool in the social team’s voice. The
     social lead’s write-up follows after review; replace it then and re-check
     any figure it changes.

   ENCODING — literal characters for apostrophes, dashes and the minus sign.
     No \u escapes. Mixing the two made string edits fail silently before.

   Nothing here is estimated or inferred. Every value is carried from a source
   pull, or is plain arithmetic on two figures already present.

   SOURCE WINDOWS:
     Instagram (Metricool API)        Dec 7 – 13 and Nov 30 – Dec 6, both read
                                      Dec 14. Points older than Nov 30 from the
                                      Metricool ledger
     Search Console (API)             Dec 7 – 13 and Nov 30 – Dec 6, both read
                                      Dec 14. US position from the US-filtered
                                      daily rows, weighted by impressions
     Website (GA4 Data API)           Dec 7 – 13 and Nov 30 – Dec 6, both read
                                      Dec 14, property 521198918, our own
                                      traffic and serpcraft.online filtered out
     Short links (Short.io API)       all 5 weeks read Dec 14. Path view, All
                                      clicks, /* filtered out in the query
     Podcast (Buzzsprout)             overview, agent and location CSVs
                                      exported Dec 14 and the dashboard
                                      (Walter), against the Dec 7 baselines,
                                      lifetime 5,867 and agent total 5,861
     Email (Constant Contact)         no campaign sent Dec 7 – 13; the Nov 5
                                      campaign as read Nov 9
     Trend history                    Nov 9 – 29 from the ledgers, as
                                      reported; Nov 30 – Dec 6 re-read Dec 14;
                                      Dec 7 – 13 read Dec 14. Short links: all
                                      weeks Dec 14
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

   This week leads on search: the site appeared in Google results more than
   in any of the 5 weeks shown. New visitors rose too, but the rise came from
   direct visits with little engagement, so it stays out of the masthead. */
const LEAD = {
  kicker: "Search",
  headline: "Google showed the site 5,504 times, the most of the last 5 weeks.",
  deck: "Searches for Dr. El Chaar by name led to the site: edgard el chaar took 6 clicks at an average position of 1.65. Visits that engaged with the site rose to 91 from 86, and clicks on the homepage short link to 27 from 17.",
  figures: [
    { v: "5,504", l: "Appearances in Google" },
    { v: "91", l: "Visits that engaged" },
    { v: "27", l: "Homepage link clicks" },
  ],
  figureNote: "Against 4,914, 86 and 17 the week before.",
  internalNote:
    "Search leads the masthead: impressions 4,914 to 5,504, the most of the 5 weeks; US position 52.89 to 51.33; name searches at the top (edgard el chaar 6 clicks at 1.65, dr el chaar 3 at 1.33, edgar el chaar 3 at 1.44). But clicks 58 to 49 and click rate 1.18% to 0.89%: by page, the lost clicks were the restored articles (15 to 9, on more impressions, 4,285 to 4,921), the doctor pages (9 to 5) and Locations (10 to 7); the homepage took 28 against 27 though its position slipped 7.06 to 12.89, and Locations 9.80 to 13.20. Google visits 88 to 67. The new-visitor rise, 205 to 257, came from direct (direct new users 143 to 191, 26 of 201 sessions engaged, 5 seconds of engagement on average), mostly desktop; 67 new visitors on December 7; engaged visits 86 to 91. Instagram: 1 reel of its own and no post (the December 7 veterans giveaway post, a collab post with NYC Dental Smiles (605 views, 287 reach, 7 interactions), is counted on that account, not in these totals); interactions 29 to 7, reach per day 176 to 97, views 3,745 to 2,354, followers flat at 3,380. Booking short links 23 to 12, homepage link 17 to 27. Podcast 4, 3 of them to Beyond the Plate. No email, no paid advertising.",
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
    text: "The site appeared in Google results 5,504 times, up from 4,914 and the most of the last 5 weeks. Searches for Dr. El Chaar by name led to the site, with edgard el chaar taking 6 clicks at an average position of 1.65.",
  },
  {
    role: "Website",
    text: "Visits that engaged with the site rose to 91 from 86, and visits from Google search averaged 74 seconds on the site, up from 55. 257 new visitors came to the site, against 205.",
  },
  {
    role: "Instagram",
    text: "The December 9 reel introduced Yomi, the robotic-assisted system the practice uses to plan and place dental implants. It reached 198 accounts with an engagement rate of 3.54%, and the account holds at 3,380 followers.",
  },
];

const BRIEF_INTERNAL: BriefItem[] = [
  {
    role: "What improved",
    text: "Search impressions 4,914 to 5,504, the most of the 5 weeks; US position 52.89 to 51.33. Name searches: edgard el chaar 6 clicks at 1.65, dr el chaar 3 at 1.33, edgar el chaar 3 at 1.44. Restored-article impressions 4,285 to 4,921, still 39 of 43. Engaged visits 86 to 91; Google visitors engaged 60.2% to 70.1%, 55 to 74 seconds. Homepage landings 130 to 134 with 60 engaged, against 47. Article landings 24 to 49 on 26 addresses, against 12. Homepage short link 17 to 27. Other search engines 12 to 17 visits. 1 visit from chatgpt.com. Podcast 3 to 4, 3 of them to Beyond the Plate.",
  },
  {
    role: "What softened",
    text: "Search clicks 58 to 49, click rate 1.18% to 0.89%, Google visits 88 to 67. The homepage 7.06 to 12.89 and Locations 9.80 to 13.20 (all searches), against 3.21 and 3.57 on November 2 – 8. Article clicks 15 to 9. Doctor page landings 42 to 33, doctor titles 122 to 72 views. The new-visitor rise came from direct: direct new users 143 to 191, 26 of 201 sessions engaged, 5 seconds of engagement on average; 67 new visitors on December 7. Instagram: 1 reel of its own and no post (the December 7 veterans giveaway post, a collab post with NYC Dental Smiles (605 views, 287 reach, 7 interactions), is counted on that account, not in these totals); interactions 29 to 7, reach per day 176 to 97, views 3,745 to 2,354, engagement rate 2.35% to 1.03%, followers flat. Booking short links 23 to 12.",
  },
  {
    role: "Next action",
    text: "Plan Instagram through the holidays: 1 reel of its own went out this week, beside the collab giveaway post. Keep reading search against November 2 – 8 by page group; the homepage and Locations slipped again, and the December core update has not started. Look at the direct rise and December 7 by hour, city and browser in GA4. Ask Walter where the booking and homepage links are posted. Fix the Sobol title and confirm the WordPress leftovers.",
  },
];

export const R = {
  client: "Edgard El Chaar, DDS, PC",
  studio: "Figment Creative",
  period: "December 7 – 13, 2026",
  compared: "Compared with November 30 – December 6",
  context: "December 7 – 13, 2026 · compared with the week before",

  meta: [
    { k: "This week", v: "December 7 – 13, 2026" },
    { k: "Compared with", v: "November 30 – December 6, 2026" },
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
    bandA: "Previous week · Nov 30 – Dec 6",
    bandB: "This week · Dec 7 – 13",
    /* GA4 API pull, both weeks read December 14 with our own traffic and
       serpcraft.online filtered out. The previous week re-reads at 205
       (reported 206, with serpcraft's 1). `shade` marks the previous week. */
    daily: [
      { d: "Nov 30", v: 21, shade: true },
      { d: "Dec 1", v: 21, shade: true },
      { d: "Dec 2", v: 32, shade: true },
      { d: "Dec 3", v: 47, shade: true },
      { d: "Dec 4", v: 37, shade: true },
      { d: "Dec 5", v: 18, shade: true },
      { d: "Dec 6", v: 29, shade: true },
      { d: "Dec 7", v: 67 },
      { d: "Dec 8", v: 50 },
      { d: "Dec 9", v: 28 },
      { d: "Dec 10", v: 31 },
      { d: "Dec 11", v: 24 },
      { d: "Dec 12", v: 41 },
      { d: "Dec 13", v: 16 },
    ],
    note:
      "257 new visitors against 205, sessions 268 to 293, engaged sessions 86 to 91, engagement time per active user 34.1 to 29.8 seconds. The rise is direct: direct new users 143 to 191, Google’s 48 to 53; desktop new users 158 to 202, mobile 46 to 55. December 7 had 67 new visitors and 73 sessions with 11 engaged; December 8 had 50. Direct sessions averaged 5 seconds, 26 of 201 engaged. Article landings 49 on 26 addresses, 48 new users, 12 engaged, against 24, 22 and 12. Doctor page landings 33 against 42. 1 new user reached the 404 page, against 0; /contact took 1 landing.",
    noteClient:
      "257 new visitors this week, against 205 the week before, with December 7 the busiest day at 67.",
  },

  /* ------------------------------------------------- VISITS THAT ENGAGED */
  engagement: {
    title: "Which visits engaged",
    lede: "Every visit to the website this week, by where it came from. The darker part of each bar is the visits that engaged with the site.",
    /* GA4 API pull, December 7 – 13, our own traffic and serpcraft.online
       filtered out. Other sources combines 10 sources with 25 sessions and
       18 engaged; seconds are engagement time divided by sessions,
       1,985 ÷ 25 = 79. No session without a source this week. */
    rows: [
      { label: "Direct", sessions: 201, engaged: 26, seconds: 5 },
      { label: "Google search", sessions: 67, engaged: 47, seconds: 74 },
      { label: "Other sources", sessions: 25, engaged: 18, seconds: 79 },
    ],
    note:
      "Direct 201 sessions with 26 engaged, 12.9%, averaging 5.0 seconds, against 154, 20 and 9.0. Google 67 sessions averaging 74.1 seconds against 55.4, 70.1% engaged against 60.2%. Other sources: 10 sources, 25 sessions, 18 engaged: Bing 7 (5 engaged), DuckDuckGo 5 (4 engaged, 144.4 seconds on average), universe-static.elfsightcdn.com 4 (1 returning user, 3 engaged; Elfsight runs the virtual assistant and the homepage reviews widget), later-linkinbio 2 (1 returning user), Yahoo 2, and 1 each from app.constantcontact.com, chatgpt.com (an AI assistant, 95 seconds), cn.bing.com, uk.search.yahoo.com and us.search.yahoo.com. Our own visits and serpcraft.online stay filtered out.",
    noteClient:
      "Google search sent 67 visits, which averaged 74 seconds on the site, and 47 of them engaged. Bing, DuckDuckGo and Yahoo added 17 more search visits, 12 of which engaged.",
  },

  /* ------------------------------------------------------------ SCOREBOARD */
  scoreboard: {
    lede: "Each measure this week and the week before, with its trend over the last 5 weeks. This week is the plum dot.",
    weeks: ["Nov 9", "Nov 16", "Nov 23", "Nov 30", "Dec 7"],
    cols: [
      { label: "This week", sub: "Dec 7 – 13" },
      { label: "Previous week", sub: "Nov 30 – Dec 6" },
    ],
    rows: [
      /* Groups render in the order the rows appear. Search leads (appearances
         were the most of the 5 weeks and the US position improved), then
         Website, Short links, Instagram and Podcast; within each group the
         rows that grew come first. Every row note carries the context that
         explains the figure. Short link weeks are all read December 14. */
      {
        k: "Search impressions",
        note: "Times the site appeared in Google results, the most of the 5 weeks shown. The restored articles appeared 4,921 times, up from 4,285",
        group: "Search", fmt: "int",
        trend: [1094, 2458, 2685, 4914, 5504],
        cells: [{ v: "5,504", c: "+12.0%", dir: "up" }, { v: "4,914", c: "", dir: "flat" }],
      },
      {
        k: "Average search position",
        note: "US searches only, and lower is better. Improved slightly from 52.89. Many restored articles still sit far down the results for broad searches such as all on 6 dental implants, which keeps the average high",
        group: "Search", fmt: "pos",
        trend: [8.23, 13.88, 29.71, 52.89, 51.33],
        cells: [{ v: "51.33", c: "from 52.89", dir: "up" }, { v: "52.89", c: "", dir: "flat" }],
      },
      {
        k: "Search clicks",
        note: "Clicks from Google results to the site. The homepage took 28, up from 27, and the restored articles 9, against 15, though they appeared more often. Searches for Dr. El Chaar by name lead to the site: edgard el chaar took 6, and dr el chaar and edgar el chaar 3 each",
        group: "Search", fmt: "int",
        trend: [58, 60, 55, 58, 49],
        cells: [{ v: "49", c: "−15.5%", dir: "down" }, { v: "58", c: "", dir: "flat" }],
      },
      {
        k: "Search click rate",
        note: "Share of people who saw the site in Google and clicked through. Appearances rose 12% to 5,504 while clicks came in at 49, so the share is lower",
        group: "Search", fmt: "pct",
        trend: [5.30, 2.44, 2.05, 1.18, 0.89],
        cells: [{ v: "0.89%", c: "−0.29 points", dir: "down" }, { v: "1.18%", c: "", dir: "flat" }],
      },
      {
        k: "Website new visitors",
        note: "The busiest day was December 7, with 67",
        group: "Website", fmt: "int",
        trend: [252, 181, 210, 205, 257],
        cells: [{ v: "257", c: "+25.4%", dir: "up" }, { v: "205", c: "", dir: "flat" }],
      },
      {
        k: "Visits from Google search",
        note: "Visits from Google averaged 74 seconds on the site, up from 55, and 47 of the 67 engaged. The week before, 88, was the most of the 5 weeks shown",
        group: "Website", fmt: "int",
        trend: [78, 86, 79, 88, 67],
        cells: [{ v: "67", c: "−23.9%", dir: "down" }, { v: "88", c: "", dir: "flat" }],
      },
      {
        k: "Homepage link clicks",
        note: "Clicks on the short link to the homepage, up from 17",
        group: "Short links", fmt: "int",
        trend: [43, 16, 9, 17, 27],
        cells: [{ v: "27", c: "+58.8%", dir: "up" }, { v: "17", c: "", dir: "flat" }],
      },
      {
        k: "Booking link clicks",
        note: "Midtown 8 and Upper East Side 4, against 12 and 11 the week before",
        group: "Short links", fmt: "int",
        trend: [23, 7, 45, 23, 12],
        cells: [{ v: "12", c: "−47.8%", dir: "down" }, { v: "23", c: "", dir: "flat" }],
      },
      {
        k: "Followers",
        note: "Holding at 3,380",
        group: "Instagram", fmt: "int",
        trend: [3362, 3361, 3370, 3380, 3380],
        cells: [{ v: "3,380", c: "0", dir: "flat" }, { v: "3,380", c: "+10", dir: "flat" }],
      },
      {
        k: "Instagram interactions",
        note: "Likes, comments, saves and shares. The Yomi reel drew 7. The December 4 reel and post, from the week before, now read 25 and 4",
        group: "Instagram", fmt: "int",
        trend: [66, 38, 180, 29, 7],
        cells: [{ v: "7", c: "−75.9%", dir: "down" }, { v: "29", c: "", dir: "flat" }],
      },
      {
        k: "Instagram reach per day",
        note: "Average accounts reached each day. The December 9 reel reached 198 accounts. The December 4 reel, from the week before, has now reached 535",
        group: "Instagram", fmt: "int",
        trend: [340, 197, 592, 176, 97],
        cells: [{ v: "97", c: "−44.9%", dir: "down" }, { v: "176", c: "", dir: "flat" }],
      },
      {
        k: "Instagram views",
        note: "Metricool’s account total for every format. The December 9 reel took 300. The December 4 reel and post, from the week before, now read 750 and 515",
        group: "Instagram", fmt: "int",
        trend: [7359, 3865, 7495, 3745, 2354],
        cells: [{ v: "2,354", c: "−37.1%", dir: "down" }, { v: "3,745", c: "", dir: "flat" }],
      },
      {
        k: "Instagram engagement rate",
        note: "Interactions divided by the week’s total reach. On its own reach, the December 9 reel came in at 3.54%",
        group: "Instagram", fmt: "pct",
        trend: [2.77, 2.76, 4.34, 2.35, 1.03],
        cells: [{ v: "1.03%", c: "−1.32 points", dir: "down" }, { v: "2.35%", c: "", dir: "flat" }],
      },
      {
        k: "Podcast downloads",
        note: "Beyond the Plate, the October 29 episode, took 3 of the 4. Lifetime downloads now stand at 5,871",
        group: "Podcast", fmt: "int",
        trend: [11, 7, 7, 3, 4],
        cells: [{ v: "4", c: "+33.3%", dir: "up" }, { v: "3", c: "", dir: "flat" }],
      },
    ],
  },

  /* ----------------------------------------------------------- WHAT WORKED */
  worked: {
    lede: "The account’s own feed piece was the December 9 reel on Yomi, the robotic-assisted system the practice uses to plan and place dental implants. It reached 198 accounts and drew 7 interactions, 6 likes and 1 share, 3.54% of its reach. 19.5% of plays went past 3 seconds and the average watch was 4.4 seconds. 3 Stories added 279 impressions. The reel took 300 of the account’s 2,354 views. The December 7 veterans giveaway post, a collab post with NYC Dental Smiles, drew 605 views, 287 reach and 7 interactions (4 likes, 3 shares), 2.44%; Metricool counts it on the NYC Dental Smiles account, so it is shown with its own figures and not added to these totals (Walter, December 14).",
    ledeClient: "The December 9 reel introduced Yomi, the robotic-assisted system the practice uses for dental implants. It reached 198 accounts, with an engagement rate of 3.54%. On December 7, a post shared with NYC Dental Smiles extended the veterans smile makeover giveaway through December 31, with 605 views and 287 accounts reached.",
    /* The title is the reel caption's first line, verbatim. */
    hero: {
      url: "https://www.instagram.com/reel/Dgvee4xhWfu/",
      title: "Meet Yomi, where advanced technology meets clinical expertise.",
      date: "December 9",
      format: "Reel",
      stats: [
        { v: "300", l: "Views" },
        { v: "198", l: "Reach" },
        { v: "7", l: "Interactions" },
        { v: "3.54%", l: "Engagement" },
      ],
      why:
        "A reel on Yomi, a robotic-assisted dental implant system that helps the practice’s surgeons plan and place implants with accuracy and precision. Combining 3D imaging with real-time robotic guidance, it lets the team tailor each implant to the patient’s own anatomy. It reached 198 accounts and drew 7 interactions, among them 1 share. Its engagement rate, interactions divided by reach, was 3.54%.",
    },
    /* Every feed piece of the week gets a card. Titles are verbatim fragments
       of each caption's opening. The Yomi reel is the hero; the collab post
       with NYC Dental Smiles gets a card with its own figures (Walter, Dec 14),
       read from Metricool brand NYCDS, which is the only brand that lists it. */
    gallery: [
      {
        url: "https://www.instagram.com/p/DgqSmvYJGhl/",
        title: "Our gratitude for those who have served extends far beyond Veterans Day.",
        date: "December 7", format: "Collab post with NYC Dental Smiles", views: 605, reach: 287, interactions: 7,
      },
    ] as { url: string; title: string; date: string; format: string; views: number; reach: number; interactions: number }[],
    galleryNote:
      "On December 7, NYC Dental Smiles and DDS PC extended the veterans smile makeover giveaway: 1 veteran will receive a complimentary smile restoration, including a full upper-arch reconstruction with dental implants. As a veteran himself, Dr. El Chaar holds the initiative close to his heart. Nominations are open through December 31, and the recipient will be announced January 6, 2027. The post was shared with NYC Dental Smiles and is counted on that account, so its figures are shown here on their own and are not part of this account’s totals. Stories ran alongside the reel on December 7 and 9.",
  },

  /* ---------------------------------------------------------------- SOCIAL */
  /* Drafted by Figment for December 7 – 13 from the Metricool pull,
     in the social team’s usual voice. The social lead’s write-up follows
     after review: replace it then, and re-check any figure it changes. */
  social: {
    title: "Social",
    lede: "How Instagram performed this week.",
    items: [
      "The account holds at 3,380 followers, and 26 accounts engaged with the content this week.",
      "The December 9 reel introduced Yomi, the robotic-assisted system the practice uses to plan and place dental implants, tailored to each patient’s anatomy. It reached 198 accounts with an engagement rate of 3.54%.",
      "On December 7, a post shared with NYC Dental Smiles extended the veterans smile makeover giveaway through December 31. It drew 605 views and reached 287 accounts.",
      "Stories added 279 impressions.",
    ],
    takeaway:
      "The Yomi reel showed the practice’s implant technology and reached 198 accounts, an engagement rate of 3.54%.",
  },

  /* -------------------------------------------------------- NEEDS ATTENTION */
  attention: {
    lede: "8 things worth a second look, each labeled so it is clear which to act on and which to note.",
    items: [
      {
        tag: "Real gap",
        title: "Instagram ran 1 reel of its own and no post",
        body:
          "The Yomi reel on December 9 was the account’s only feed piece of its own, against a reel and a post the week before; the December 7 veterans giveaway post, a collab post with NYC Dental Smiles (605 views, 287 reach, 7 interactions), is counted on that account. This account: interactions 29 to 7, reach per day 176 to 97, views 3,745 to 2,354, engagement rate 2.35% to 1.03%, accounts engaged 65 to 26. The reel: 300 views, 198 reach, 7 interactions (6 likes, 1 share), 3.54%; 19.5% of plays past 3 seconds, 80.5% skipped, 4.4 seconds watched on average (Metricool gives no duration for it). Stories 3, 279 impressions, 93 average reach, against 4, 620 and 154. Followers flat at 3,380; Metricool’s gained and lost series reads 11 and 10.",
      },
      {
        tag: "Real gap",
        title: "Search clicks fell on the articles, doctor pages and Locations; the homepage and Locations slipped further",
        body:
          "Clicks 58 to 49, click rate 1.18% to 0.89%, Google visits 88 to 67, while impressions rose to 5,504 and US position improved, 52.89 to 51.33. By page the lost clicks were the restored articles 15 to 9, the doctor pages 9 to 5, Locations 10 to 7 and /eec-publications 1 to 0; the homepage took 28 against 27. The homepage 7.06 to 12.89 (28 clicks, from 27) and Locations 9.80 to 13.20 (7, from 10), all searches; on November 2 – 8 they read 3.21 and 3.57. Week on week: Dental Services 4.85 to 5.50, About 4.10 to 4.05, /doctors/ 9.17 to 15.57, Dr. El Chaar’s profile 5.86 to 6.18. Name searches hold at the top: edgard el chaar 1.65 (6 clicks), dr el chaar 1.33 (3), edgar el chaar 1.44 (3). Desktop 66.49 to 64.91, mobile 19.53 to 19.55. Google released a spam update December 8, complete December 9; the December core update has not started. The pull cannot separate either from the site’s own changes.",
      },
      {
        tag: "Note",
        title: "Restored articles: more impressions, fewer clicks",
        body:
          "Still 39 of 43 in results, the same 39 as the week before. Impressions 4,285 to 4,921, clicks 15 to 9; weighted by impressions 52.73 to 51.15, and 21 of the 39 sit past position 50. dry-socket-with-bone-graft 4 clicks on 806 at 6.50 (6 on 671 at 6.22), accidentally-blew-nose 2 on 192 at 13.36 (6 at 17.21), signs-of-failed-gum-graft 2 on 226 at 16.61. Broad searches stay far down: all on 6 dental implants 198 at 83.17, periodontal therapy 173 at 95.94. Still missing: all-on-4-vs-all-on-6-dental-implants, how-often-should-you-get-teeth-cleaned, laser-gum-lifts and symptoms-of-gum-disease. Every other page together 9.04 to 12.60. Article landings 24 to 49 on 26 addresses, but engaged sessions on them held at 12.",
      },
      {
        tag: "Measurement",
        title: "The new-visitor rise came from direct visits with little engagement",
        body:
          "New visitors 205 to 257: direct new users 143 to 191 and desktop new users 158 to 202. Direct sessions 154 to 201, 26 engaged (12.9%), 5.0 seconds on average, against 9.0. December 7 had 67 new visitors and 73 sessions, 11 engaged; December 8 had 50. Homepage landings 130 to 134, with 60 engaged against 47. Engaged sessions overall 86 to 91. Possibly automated or accidental visits; the pull has no source by day, so GA4’s own reports are needed to tie December 7 to direct and to see the hour, city and browser.",
      },
      {
        tag: "Note",
        title: "Booking short links 12, homepage link 27",
        body:
          "Booking 23 to 12: Midtown 12 to 8, Upper East Side 11 to 4. Homepage link 17 to 27. Other named links 5: /qXg05i 2 (the Veterans Giveaway form), /ddspc 1, /OvWrQg 1 (a YouTube video) and /LxYgHg 1 (a Quintessence Publishing book page). All and Human counts are equal (44 of 44). November 9 – December 6 read the same as on December 7. Walter has not said where the booking or homepage links are placed.",
      },
      {
        tag: "Real gap",
        title: "WordPress leftovers",
        body:
          "The Dr. Vitaliya Sobol profile’s title still has no site name (5 views; 11 search impressions at 7.64, 1 click). The Hello world post took no view this week and is out of Search Console, which does not confirm it was unpublished. /copy-of-dr-edgard-el-chaar and /author/lbm are unconfirmed. /contact took 1 landing (a guessed address), and 1 new user reached the 404 page, against 0.",
      },
      {
        tag: "Measurement",
        title: "Podcast downloads 4",
        body:
          "Lifetime 5,867 to 5,871; the agent report agrees, 5,861 to 5,865: Apple Podcasts 3 and Web Browser 1. By episode, Beyond the Plate 3 (now 32) and A Frank conversation with the legend of Implant Dentistry Dr. Gerald Niznick 1. Buzzsprout’s dashboard reads 4, 22 and 620 for 7, 30 and 90 days (Walter), against the export’s 4, 23 and 622. No episode since October 29.",
      },
      {
        tag: "Note",
        title: "Last week restated",
        body:
          "November 30 – December 6 re-read on December 14. Instagram interactions 29 against 22, views 3,745 against 3,710, engagement rate 2.35% against 1.79%, accounts engaged 65 against 64: the December 4 reel now reads 750 views, 535 reach and 25 interactions, the December 4 post 515, 139 and 4. GA4 new visitors 205 against 206, sessions 268 against 269, other sources 25 sessions against 26, with serpcraft.online now left out (Walter, December 7). Search and short links unchanged.",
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
        title: "More appearances are not bringing more clicks",
        body: "Impressions reached 5,504, the most of the 5 weeks shown, but clicks fell to 49: the restored articles took more impressions and fewer clicks (9 against 15), the doctor pages 5 against 9 and Locations 7 against 10. The homepage held its clicks while its position slipped to 12.89. Read search by page group, against November 2 – 8, not by the site total.",
      },
      {
        title: "Name searches are steady at the top",
        body: "edgard el chaar, dr el chaar and edgar el chaar all sit between 1.33 and 1.65 and took 12 clicks between them. The practice name is not the problem; the general pages are.",
      },
      {
        title: "Instagram needs a steady rhythm",
        body: "With 1 reel of its own and no post, reach per day fell to 97, the lowest of the 5 weeks shown; the week before, with a reel and a post, reached 176 a day. The collab giveaway post reached 287 on the NYC Dental Smiles account.",
      },
      {
        title: "Count new visitors with their engagement",
        body: "This week’s rise in new visitors was direct, desktop and short. Engaged visits, 91 against 86, are the steadier measure of real interest.",
      },
    ] as { title: string; body: string; client?: { title: string; body: string } }[],
  },

  /* ------------------------------------------------------------- NEXT MOVES */
  moves: {
    lede: "10 actions, each with the reason behind it and the number that shows whether it worked.",
    items: [
      {
        action: "Plan Instagram through the holidays",
        owner: "Figment",
        metric: "Reach per day back above 200",
        body: "1 reel of its own and no post went out, beside the collab giveaway post counted on NYC Dental Smiles, and reach per day fell to 97. Plan 2 or 3 pieces a week through the holidays, with Beyond the Plate excerpts, which reached the most accounts in November, and Dr. El Chaar’s own messages, which drew the most interactions. The Yomi reel lost 80.5% of plays in the first 3 seconds, so open with the point.",
      },
      {
        action: "Read search against November 2 – 8 by page group",
        owner: "Figment",
        metric: "Homepage back inside 4 and Locations inside 5",
        body: "The homepage reads 12.89 against 3.21 on November 2 – 8 and Locations 13.20 against 3.57. Check both in Search Console by query and by date. Google released a spam update December 8 – 9; watch for the December core update, still not started.",
      },
      {
        action: "Look at the direct rise and December 7 in GA4",
        owner: "Figment",
        metric: "Source of the direct rise identified, and a filter if it is automated",
        body: "Direct new users rose 143 to 191, with 5 seconds of engagement per session on average, and December 7 had 67 new visitors. GA4’s source, hour, city and browser reports show where they came from and whether the visits are automated.",
      },
      {
        action: "Find out where the booking and homepage links are posted",
        owner: "Figment",
        metric: "Every booking link placement recorded, so weekly swings can be explained",
        body: "Booking went 23 to 12 with no email and no paid advertising: Midtown 12 to 8, Upper East Side 11 to 4, while the homepage link rose 17 to 27.",
      },
      {
        action: "Fix the Sobol title and clear the WordPress leftovers",
        owner: "Figment",
        metric: "No default WordPress content in Search Console or GA4",
        body: "The Dr. Vitaliya Sobol profile still has no site name in its title. Confirm the Hello world post, /copy-of-dr-edgard-el-chaar and /author/lbm are unpublished or hidden, and redirect /lectures-a-interviews to /eec-publications/ if it was a V1 page.",
      },
      {
        action: "Watch the restored articles in Search Console",
        owner: "Figment",
        metric: "Article clicks back to 15 a week or more",
        body: "39 of the 43 appear, the same 39 as the week before, on more impressions (4,921) and fewer clicks (9). Still missing: all-on-4-vs-all-on-6-dental-implants, how-often-should-you-get-teeth-cleaned, laser-gum-lifts and symptoms-of-gum-disease. Get the doctor review of the Blew Nose aftercare section.",
      },
      {
        action: "Write a title and description for the digital dentistry page",
        owner: "Figment",
        metric: "Digital dentistry inside the top 5 and above 1 click a week",
        body: "0 clicks on 66 impressions at 7.89, against 70 at 8.47 the week before. Carried.",
      },
      {
        action: "Tag the email links and the EEC short links with UTM parameters",
        owner: "Figment",
        metric: "Next campaign's clicks appearing as attributable sessions rather than direct",
        body: "Email traffic to the site still cannot be measured. Tag every link that points at the site before the next send, and route its booking links through Short.io. Eleventh cycle asking.",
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
        body: "Downloads were 4, 3 of them to Beyond the Plate, with no episode since October 29. The Beyond the Plate excerpts reached the most accounts of any piece each week they ran.",
      },
    ],
  },

  /* ---------------------------------------------------------------- THE PLAN */
  plan: {
    lede: "What we are doing next.",
    items: [
      {
        action: "Follow the restored articles in Google",
        body: "39 of the 43 articles appear in Google results, and they appeared 4,921 times this week. We will follow their clicks through December.",
      },
      {
        action: "Watch search positions as Google’s updates settle",
        body: "Google finished a broad ranking update on November 24, released a smaller update December 8 – 9, and has announced another broad update for December. We are comparing positions with the week before the first one began, and will keep watching through December.",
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
          "No campaign went out December 7 – 13 (Walter, December 14). The November 5 figures are as read from the Reporting tab on November 9 and were not re-read. Rates are calculated on delivered mail. Confirmed open rates so far: 12.3% August 1, 11.8% October 19, 11.5% October 28 and 10.0% November 5. GA4 recorded 1 session from app.constantcontact.com, engaged, from 1 returning user. Bounces 408 of 3,376 on November 5, 12.1%, carried in the internal sections rather than shown as a row.",
        noteClient:
          "Constant Contact. No campaign went out this week, so the figures shown are for the most recent campaign, the November 5 Veterans Day email, as reported earlier. Rates are calculated on delivered mail rather than on sends. Confirmed opens, where someone actually opened the message, are the reliable figure; all opens also counts mail clients that load images automatically.",
      },
      {
        id: "links",
        title: "Short links",
        rows: [
          ["Homepage link", "27 · from 17"],
          ["Booking · Midtown", "8 · from 12"],
          ["Booking · Upper East Side", "4 · from 11"],
          ["Booking total", "12 · from 23"],
          ["Other named links", "5 · from 3"],
          ["Named links total", "44 · from 43"],
        ],
        note: "Short.io API pull, December 14, 8:58 AM: the Path view, All clicks, with the catch-all /* filtered out in the query. No /* row came back, and the 7 listed paths sum to 44, which is every click on the domain. All and Human clicks are equal in both weeks. Every week in the trend was read the same morning, and November 9 – December 6 read the same as on December 7. The 2 DDS-PC booking links took none in either week. Other named links: /qXg05i 2 (the Veterans Giveaway nomination form), /ddspc 1, /OvWrQg 1 (a YouTube video) and /LxYgHg 1 (a Quintessence Publishing book page); /fJsak1 0 against 1. No link to the site carries UTM parameters; /LxYgHg’s destination carries utm_source=ig.",
        noteClient:
          "Counts clicks on the practice’s named short links. Short.io can revise its counts for earlier weeks, so all 5 weeks shown were read on the same day and compare directly.",
      },
      {
        id: "website",
        title: "Website",
        rows: [
          ["Sessions", "293 · from 268"],
          ["New visitors", "257 · from 205"],
          ["Visits that engaged", "91 · from 86"],
          ["Direct visits", "201 · from 154"],
          ["Direct visitors engaged", "12.9% · 5 seconds average · from 13.0% and 9 seconds"],
          ["Visits from Google search", "67 · from 88"],
          ["Google visitors engaged", "70.1% · 74 seconds average · from 60.2% and 55 seconds"],
          ["Visits from other search engines", "17 · from 12"],
          ["Busiest day", "December 7 · 67 new visitors"],
          ["Landing pages", "61 · from 36"],
          ["Homepage landings", "134 · from 130"],
          ["Locations landings", "16 · from 18"],
          ["Doctor page landings", "33 · from 42"],
          ["Engaged visits starting on a restored article", "12 · from 12"],
          ["Desktop / mobile", "78% / 22% · from 77% / 23%"],
        ],
        note:
          "GA4 Data API pull for the Dr Edgar El Chaar property, December 14, 8:59 AM, with our own traffic and serpcraft.online filtered out of every report and November 30 – December 6 re-read in the same run: new visitors 205 against 206, sessions 268 against 269, homepage landings 130 against 131 and Locations 18 against 19, with serpcraft.online now left out. 1 new user reached the 404 page, against 0; /contact took 1 landing. Article landings 49 sessions on 26 of the 43 article addresses, 48 new users, 12 engaged, against 24, 22 and 12; article titles 52 views against 50. Doctor page landings are /doctors 13, Dr. El Chaar 7, Dr. Castillo 3, Dr. Dinoi 3, Dr. Sobol 3, Dr. Shulman 2 and Dr. Shiloah 2, 12 engaged, against 42; doctor titles 72 views against 122. /eec-publications took 1 landing against 11. Other search engines: Bing 7, DuckDuckGo 5, Yahoo 2, and 1 each from cn.bing.com, uk.search.yahoo.com and us.search.yahoo.com, 12 engaged, against Bing 8, Yahoo 2, DuckDuckGo 1 and Brave 1. 1 visit came from chatgpt.com. Engagement time per active user 29.8 seconds against 34.1. Desktop and mobile shares are of active users; no tablet this week. Landings count sessions that started on the page; the printout shows page views, 240 for the homepage. Landing pages are counted without (not set) and the blank row.",
        noteClient:
          "257 new visitors came to the site, and 91 visits engaged with it, against 86. Visits from Google search averaged 74 seconds on the site, up from 55, and December 7 was the busiest day.",
      },
      {
        id: "instagram",
        title: "Instagram",
        rows: [
          ["Interactions", "7 · from 29"],
          ["Reach per day", "97 · from 176"],
          ["Engagement rate", "1.03% · from 2.35%"],
          ["Views", "2,354 · from 3,745"],
          ["Accounts engaged", "26 · from 65"],
          ["Followers", "3,380 · from 3,380"],
          ["Reels", "1 · 300 views · 198 reach · 7 interactions"],
          ["Collab post with NYC Dental Smiles", "1 · 605 views · 287 reach · 7 interactions · not in the totals"],
          ["Reels, week before", "1 · 750 views · 535 reach · 25 interactions"],
          ["Feed posts, week before", "1 · 515 views · 139 reach · 4 interactions"],
          ["Stories", "3 · 279 impressions · 93 average reach · from 4, 620 and 154"],
          ["Published", "1 reel · 3 Stories · 1 collab post with NYC Dental Smiles"],
        ],
        note:
          "Metricool API pull for brand DDS PC, December 14, 8:58 AM, with November 30 – December 6 re-read and restated in full the same morning. Account figures are window-scoped: 2,354 views covers every piece viewed during the week, against the 300 the 1 new reel took. Story impressions are a different unit and are not added in. Engagement rate is interactions on posts and reels divided by reach per day times 7: 7 against 679 this week and 29 against 1,232 the week before. Interactions reconcile as 7 on the reel (6 likes, 1 share); the December 7 veterans giveaway collab post with NYC Dental Smiles (https://www.instagram.com/p/DgqSmvYJGhl/) is listed only under brand NYCDS, read December 14 at 605 views, 287 reach and 7 interactions (4 likes, 3 shares), so it is shown in its own row and not added to these totals (Walter, December 14); the week before as 25 on the reel and 4 on the post, read today through the Metricool connector. The December 9 reel: 19.5% of plays went past 3 seconds, 80.5% skipped, 4.4 seconds watched on average; Metricool gives no duration or retention for it. Stories: 1 on December 7 and 2 on December 9. Followers 3,380 both Sundays; Metricool’s gained and lost series reads 11 and 10. No paid advertising ran (Walter, December 14), and every Metricool paid column is empty.",
        noteClient:
          "Account totals come from Metricool’s account-level figures, the same source every week, which keeps the comparison between weeks consistent. Figures count what happened during the 7 days of the report, and the account’s views cover every piece viewed in the week, not only the pieces published in it. Engagement rate is interactions divided by the week’s total reach, meaning average daily reach multiplied by 7. Figures for the week before were read again this week and include responses that arrived after last week’s report. The December 7 giveaway post was shared with NYC Dental Smiles and is counted on that account, so its figures are shown in their own row and are not added to this account’s totals. No paid advertising ran this week.",
      },
      {
        id: "search",
        title: "Search",
        rows: [
          ["Average position", "51.33 · from 52.89 · US only"],
          ["Clicks", "49 · from 58"],
          ["Click rate", "0.89% · from 1.18%"],
          ["Impressions", "5,504 · from 4,914"],
          ["edgard el chaar", "position 1.65 · from 1.50 · 6 clicks"],
          ["dr el chaar", "position 1.33 · from 2.50 · 3 clicks"],
          ["edgar el chaar", "position 1.44 · from 1.71 · 3 clicks"],
          ["dry socket with bone graft", "position 5.43 · from 4.56 · 2 clicks"],
          ["dr edgard el chaar", "position 1.36 · from 1.33 · 1 click"],
          ["el chaar", "position 1.50 · from 1.73 · 1 click"],
          ["Mobile", "27 clicks · 2,062 impressions · position 19.55 · all searches"],
          ["Desktop", "22 clicks · 3,382 impressions · position 64.91 · all searches"],
          ["Homepage", "28 clicks · 330 impressions · position 12.89 · from 7.06"],
          ["Locations", "7 clicks · 199 impressions · position 13.20 · from 9.80"],
          ["Article: dry socket with bone graft", "4 clicks · 806 impressions · position 6.50 · from 6.22"],
          ["Article: signs of failed gum graft", "2 clicks · 226 impressions · position 16.61 · from 17.51"],
          ["Doctors", "2 clicks · 216 impressions · position 15.57 · from 9.17"],
          ["Restored articles", "9 clicks · 4,921 impressions · 39 of the 43"],
          ["Doctor pages", "5 clicks · 515 impressions"],
        ],
        note:
          "Search Console API pull, December 14, 8:59 AM, with November 30 – December 6 re-read the same morning, unchanged. Totals come from the daily rows, the Chart.csv figures, and the device split confirms them: 27 + 22 + 0 = 49 clicks on 2,062 + 3,382 + 60 = 5,504 impressions. The headline position is weighted by impressions on the US-filtered daily rows, 45 clicks on 4,219 impressions; device and page positions cover all searches (47.82 against 47.90). Daily impressions 994, 993, 1,058, 817, 507, 600 and 535, Monday to Sunday; daily clicks 5, 12, 14, 7, 5, 4 and 2; daily position 53.72, 49.48, 53.42, 46.61, 31.86, 39.73 and 48.78 (all searches; US 58.3, 53.2, 57.1, 51.0, 32.5, 41.1 and 52.1). Page figures are per page and are not summed against the site total: the 39 restored articles took 4,921 and 9 clicks, the 7 doctor pages 515 and 5. The query sample withholds 65% of clicks and 34% of impressions. Query rows are the 6 with the most clicks, ties broken by impressions; page rows the 5 with the most clicks, ties broken by impressions (accidentally-blew-nose 2 clicks on 192 at 13.36, from 17.21, is the 6th). Not shown: dr el chaar nyc 1 click at 1.33. Broad article searches: all on 6 dental implants 198 impressions at 83.17, periodontal therapy 173 at 95.94. el chaar hours 22 impressions at 2.09, no clicks. Digital dentistry 0 clicks on 66 at 7.89. Hello world took no impression.",
        noteClient:
          "Totals come from Search Console’s daily figures. Google keeps processing search data for several days, so the most recent days are the least settled. Average position covers US searches only; lower is better. The site appeared 5,504 times, the most of the last 5 weeks, and the average position improved slightly, to 51.33. Many of the restored articles still appear far down the results for broad searches, which keeps the average high. The homepage and the Locations page moved down, to 12.89 and 13.20 from 7.06 and 9.80, and took 28 and 7 clicks, against 27 and 10. Searches for the practice name lead to the site: edgard el chaar took 6 clicks at an average position of 1.65. Page figures are counted per page, so they can add up to more than the site total.",
      },
      {
        id: "podcast",
        title: "Podcast",
        rows: [
          ["Downloads this week", "4"],
          ["Through web browsers", "1 · from 1"],
          ["Through everything else", "3 · from 2"],
          ["The week before", "3"],
          ["Last 30 days", "23"],
          ["Last 90 days", "622"],
          ["Lifetime downloads", "5,871"],
          ["Episodes published", "52"],
          ["Most recent episode", "October 29 · Beyond the Plate · 32 downloads"],
          ["Previous episode", "September 30 · Biology Always Wins · 28 downloads"],
          ["New York share", "551 of 5,865 located downloads · 9.4%"],
        ],
        note:
          "This week’s 4 is lifetime downloads rising from 5,867 on December 7 to 5,871 on December 14, and Buzzsprout’s dashboard shows 5,871 (Walter). The app report agrees: its cumulative total rose 5,861 to 5,865, Apple Podcasts 3 and Web Browser 1. The 4 went to Beyond the Plate 3, now at 32, and A Frank conversation with the legend of Implant Dentistry Dr. Gerald Niznick 1. 30 and 90 days from the per-episode export, 23 and 622; the dashboard reads 22 and 620, and 4 for the last 7 days. New York 551 of 5,865 located downloads. The new per-agent snapshot is in the cycle ledger.",
        noteClient:
          "Buzzsprout reports downloads over the most recent 7, 30 and 90 days. This week’s figure is the change in the lifetime total between 2 readings a week apart. The 30 and 90 day figures are summed from Buzzsprout’s episode report, the same source every week, and can differ from its dashboard. Buzzsprout also splits downloads by the software that requested them; that split varies a lot from week to week, so it is shown here rather than relied on. The most recent episode, Beyond the Plate, went out October 29 and took 3 of this week’s 4 downloads.",
      },
      {
        id: "method",
        title: "How this was measured",
        rows: [],
        faq: [
          { q: "What the report covers", a: "December 7 to 13, 2026, 7 full days, Monday to Sunday, compared with November 30 to December 6. Both weeks are the same length, so every comparison is direct." },
          { q: "What the trend lines show", a: "Each measure over the last 5 weeks, from November 9 to 15 through this week. Earlier weeks are shown as last reported, the week before as read again this week, and every short link week as read on December 14. The line shows the shape; the values are in each line’s label and in the detail panels." },
          { q: "Why last week’s figures differ from last week’s report", a: "Instagram, search and website figures for November 30 to December 6 were read again on December 14. Instagram posts keep gathering responses for days after they go out, which moved last week’s interactions from 22 to 29. New website visitors moved from 206 to 205. Search and short link figures read the same. Podcast downloads are not read again, because they are measured as the change in a lifetime counter between 2 readings." },
          { q: "Why Instagram shows different view counts than this report", a: "Every Instagram figure here comes from Metricool, the same source every week, which is what makes the week-to-week comparisons hold. Instagram’s own app reports its own totals and they do not match: on November 2 the October 28 reel read 12.6K in the app against 11.32K in Metricool. 2 things cause that. The report’s account figures count what happened inside the 7 days, while the app counts everything since a piece went up, so the app climbs away from the report over time. Beyond that the 2 platforms count a view differently, and neither publishes how. The report stays with Metricool rather than mixing sources." },
          { q: "How engagement rate is calculated", a: "Interactions divided by the week’s total reach, meaning the share of people who saw something and responded to it. Total reach is the average daily reach multiplied by 7, so it will not match interactions divided by the daily figure shown on the scoreboard. It is not calculated against follower count, which would make it look higher than it is." },
          { q: "Why visits from Google differ from search clicks", a: "Search clicks come from Search Console and count clicks on Google’s results. Visits from Google search come from Google Analytics, which can also credit Google with a later visit from someone who came from a Google search earlier. The 2 systems count differently, so the figures do not match." },
          { q: "What counts as an engaged visit", a: "Google Analytics counts a visit as engaged if it lasts at least 10 seconds, views a second page, or completes a key action." },
          { q: "How email open and click rates are calculated", a: "On mail that was delivered, not on the number sent, because the 2 differ whenever part of a list no longer reaches people. Opens are reported twice. A confirmed open means someone opened the message. Most mail clients now load images automatically, which registers as an open whether or not anyone read it, and those are counted separately as proxy opens. The confirmed figure is the one to work from." },
          { q: "How search position is calculated", a: "Averaged across the week’s US searches, weighted by how often the site appeared each day. Lower is better: a position of 1 is the top result. When new pages begin to appear in results they usually enter further down, which can raise the average position number in the same week that appearances and clicks rise. Google also releases broad updates to how it ranks results, and positions across many sites move while one rolls out; Google ran one from November 10 to November 24 and recommends judging its effect a full week after it finishes. Google has also announced one for December, which had not started by December 13." },
          { q: "How short link clicks are counted", a: "Clicks on the practice’s named short links. Clicks on addresses that are not one of the practice’s links are left out. Short.io can revise its counts for earlier weeks, so every week in the trend is read on the same day. The booking and homepage links existed in all 5 weeks and compare directly." },
          { q: "What is not in this report", a: "No paid advertising ran this week, and no email campaign went out. Facebook figures are not reported because Meta retired the metric behind post views in June 2026." },
        ],
        note: "Every figure in this report comes straight from the source platforms or is arithmetic on 2 figures already present. Nothing is estimated.",
      },
    ],
  },
};
