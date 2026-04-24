// Marketing copy. Tone: declarative, specific, no em-dashes, no sportswriter
// cliches (no "masterclass" / "suffocating" / "fulcrum" / "impose"), no
// bro-speak ("gonna", "gotta", "cooked"). Matches the voice the AI preview
// scraper uses inside the app. Short sentences, periods not dashes.

export type ProprietaryMetric = {
  key: string;
  name: string;
  range: string;
  description: string;
};

export const PROPRIETARY_METRICS: ProprietaryMetric[] = [
  {
    key: "gravity",
    name: "Gravity Score",
    range: "0 to 100",
    description:
      "How much a player's presence opens spacing for teammates. Derived from the on/off-court 3-point attempt-rate delta across every possession.",
  },
  {
    key: "clutch",
    name: "Clutch Delta",
    range: "minus 10 to plus 10",
    description:
      "True shooting in the final 5 minutes of games within 5 points, minus season true shooting. Positive means the player elevates under pressure.",
  },
  {
    key: "load",
    name: "Load Index",
    range: "0 to 100",
    description:
      "Composite of minutes, pace, physical play rate, and back-to-back density. A leading indicator of injury risk, updated after every game.",
  },
  {
    key: "shot_quality",
    name: "Shot Quality Index",
    range: "minus 5 to plus 5",
    description:
      "Actual eFG percent minus expected eFG percent based on shot location and defender distance. Separates good shooters from good shot locations.",
  },
  {
    key: "creation",
    name: "Creation Burden",
    range: "0 to 100",
    description:
      "Share of field-goal attempts self-created off the dribble versus catch-and-shoot. Reveals the offensive role the box score hides.",
  },
  {
    key: "defense",
    name: "Defense Disruption",
    range: "minus 5 to plus 5",
    description:
      "Opponent eFG percent at the rim with this player as the nearest defender, versus league average. Captures rim deterrence block totals miss.",
  },
  {
    key: "aging",
    name: "Aging Curve Fit",
    range: "minus 2 to plus 2",
    description:
      "Player's trajectory against the historical curve for their archetype. Positive means aging better than the league at the same age.",
  },
];

export type NativeFeature = {
  title: string;
  description: string;
};

// Four strongest iOS-only hooks. Trimmed from six so the page stays focused
// on differentiators a web competitor physically cannot ship.
export const IOS_NATIVE_FEATURES: NativeFeature[] = [
  {
    title: "Lock Screen live scores",
    description:
      "Live Activities keep the score, quarter, clock, and win probability on the Lock Screen and Dynamic Island the entire game. Updates every 30 seconds via push.",
  },
  {
    title: "Home Screen widgets",
    description:
      "Three sizes. Stat of the day. Top 3 leaders for any stat (picker surfaced via App Intents). Tonight's games with live scores.",
  },
  {
    title: "Hey Siri, ask Dime",
    description:
      "Every player and team is indexed in Spotlight. Say 'hey Siri, Curry stats' from any screen and the app opens straight to the player.",
  },
  {
    title: "Shareable charts",
    description:
      "Every chart in the app exports as a branded PNG through iOS ShareLink. Post a hex shot chart or radar to Twitter in two taps.",
  },
];

// Teaser of what's in the app but not on this page. Intentionally concrete
// (names specific screens / numbers) so the reader has a reason to download
// rather than a vague promise.
export type AppTeaser = {
  title: string;
  description: string;
};

export const APP_TEASERS: AppTeaser[] = [
  {
    title: "Live playoff bracket",
    description:
      "Every series, cumulative state, clinch markers, tonight's matchups up top. Updates in real time as games finish.",
  },
  {
    title: "Monte Carlo projections",
    description:
      "10,000 paths per player around aging-drifted current-season means. Low, mid, high cones on the five counting stats plus MVP / DPOY / ROY / MIP probabilities.",
  },
  {
    title: "23-zone hex shot charts",
    description:
      "Volume sized, efficiency colored against league baseline. The chart updates weekly as new shots go up.",
  },
  {
    title: "Radar profiles",
    description:
      "Six-axis breakdown per player. Compare any two side by side. Export to Twitter with one tap.",
  },
  {
    title: "Game detail that does not flinch",
    description:
      "Quarter-by-quarter flow, win probability river, play-by-play, injury report, last-10 per team, division standings, matchup prediction from team net ratings.",
  },
  {
    title: "Explore tab",
    description:
      "Custom leaderboards by any stat and position. Archetype scatter plot for any two metrics. Trend explorer across seasons.",
  },
];

// Sample AI preview used on the landing page to showcase the voice. Real
// output from 2026-04-23 pregame generation; same scraper writes a fresh
// one for every game on the slate, hourly.
export const SAMPLE_PREVIEW = {
  matchup: "DEN at LAL · West First Round Game 3",
  body: "LeBron flips the script on Denver with a six point fourth quarter and the Nuggets title defense hits its first real crack.",
};
