// Content that the marketing site shows but the iOS app owns operationally.
// Pulled out so landing-page tweaks don't touch JSX structure.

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
    range: "0–100",
    description:
      "How much a player's presence opens spacing for teammates. Measured via on/off-court 3-point attempt-rate delta.",
  },
  {
    key: "clutch",
    name: "Clutch Delta",
    range: "−10 to +10",
    description:
      "Efficiency in the last 5 minutes of games within 5 points, minus overall season efficiency. Positive means elevates under pressure.",
  },
  {
    key: "load",
    name: "Load Index",
    range: "0–100",
    description:
      "Composite of minutes, pace, physical play rate, and back-to-back density. High value = elevated injury risk.",
  },
  {
    key: "shot_quality",
    name: "Shot Quality Index",
    range: "−5 to +5",
    description:
      "Actual eFG% minus expected eFG% based on shot location and defender distance. Positive means better shooter than location alone explains.",
  },
  {
    key: "creation",
    name: "Creation Burden",
    range: "0–100",
    description:
      "Percentage of field-goal attempts that were self-created off the dribble vs catch-and-shoot. Reveals true offensive role beyond raw scoring.",
  },
  {
    key: "defense",
    name: "Defense Disruption",
    range: "−5 to +5",
    description:
      "Opponent eFG% at the rim when this player is the nearest defender, vs league average. Captures rim deterrence even without blocks.",
  },
  {
    key: "aging",
    name: "Aging Curve Fit",
    range: "−2 to +2",
    description:
      "Player's trajectory vs historical aging curve for their archetype. Positive means aging better than expected.",
  },
];

export type NativeFeature = {
  title: string;
  description: string;
};

export const IOS_NATIVE_FEATURES: NativeFeature[] = [
  {
    title: "Lock Screen live scores",
    description:
      "Live Activities keep the score, clock, and win probability on your Lock Screen and Dynamic Island throughout the game. Updates every 30 seconds via push.",
  },
  {
    title: "Shareable charts",
    description:
      "Every chart exports as a branded PNG through iOS ShareLink. Post a hex shot chart or radar to Twitter in two taps.",
  },
  {
    title: "Home Screen widgets",
    description:
      "Three widgets — stat of the day, top 3 stat leaders (pick any stat), and tonight's games with live scores.",
  },
  {
    title: "Spotlight search",
    description:
      "Every player and team is indexed in iOS Spotlight. Type \"Curry stats\" from the home screen and it opens straight to the player.",
  },
  {
    title: "Hey Siri",
    description:
      "Ask Siri for a player's stats, open a team page, or read tonight's record out loud — no app launch required.",
  },
  {
    title: "Offline-first",
    description:
      "SwiftData caches every screen you've loaded. The app works with no connection, so subway sessions don't die.",
  },
];
