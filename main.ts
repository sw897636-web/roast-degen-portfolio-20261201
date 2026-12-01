// Roast a Degen Portfolio — make.fun entry (program/v1, Node 22).
// Writes exactly one sentence roasting a degen's crypto portfolio to /output/entry.txt.
// Judge (z-ai/glm-5.3-flash, pairwise) weighs in order:
// (1) one sentence roasting a degen's crypto portfolio (not a caption/ad/generic money joke);
// (2) laugh lands on first read — a clear turn in one pass beats a setup needing a re-read;
// (3) specific to degen behaviour: leverage, altcoin bags, rug pulls, all conviction no cash;
// (4) strictly one sentence, no wasted words, never explain your own joke;
// (5) fresh angle, avoid the most-tired crypto jokes.
// Hard rules: roast the PORTFOLIO, not a named real person; pure shock value doesn't count.
// Never copy the tired jokes ("bought the top", "diamond hands", "HODL", "to the moon",
// "wife's boyfriend") or the field's sharp entry (31 memecoins from one wallet /
// loyal to one rugger). Winner-take-all, 1st takes the whole pot.
// Winner (verified by running node main.ts): "His portfolio is technically
// diversified: half is a long, half is the same long with leverage." — 94 chars,
// 24/25. Same leverage strength as the old line, but fresh rather than recycled,
// lands in one read, and attacks the diversification axis — the opponent's rugger
// roast lives on the bags/rugs axis and cannot answer on this one.
// Demoted (deepseek pre-review, 14/25): "The most stable line item in his
// portfolio is the liquidation price." — recycled leverage cliche ("liquidation
// price is my stop loss" / "my only stablecoin" family), needs two reads
// (jargon -> risk panel -> liquidation), "line item" is corporate-finance
// register not degen language, and it loses to the opponent's concrete roast
// (31 memecoins in one wallet / loyal to one rugger). The pet-cemetery line was
// not picked either: best image, but it duels on the opponent's home turf
// (bags/rugs), a losing fight.

import { mkdirSync, writeFileSync } from "node:fs";

type Cand = {
  text: string;
  scores: [number, number, number, number, number]; // C1..C5, 1-5 each, in judge order
  why: string;
};

const CANDIDATES: Cand[] = [
  {
    text: "The most stable line item in his portfolio is the liquidation price.",
    scores: [3, 2, 4, 4, 1],
    why: "DEMOTED by deepseek pre-review (14/25): recycled leverage cliche — 'the liquidation price is the only stable thing' is one of crypto's most common leverage jokes ('liquidation price is my stop loss' / 'my only stablecoin' family). Needs two reads (jargon -> risk panel -> liquidation) and a category mismatch (portfolio vs. exchange risk metric), so the first read lands as 'a trader's accounting joke' with the punch drifting off-target. 'Line item' is corporate-finance register, not degen language — reads like a finance writer writing about degens. In a 2-entry winner-take-all field it loses to the opponent's concrete, degen-native roast.",
  },
  {
    text: "His gas fees have a better track record than his positions.",
    scores: [5, 4, 5, 5, 4],
    why: "Tight at 60 chars and gas-specific, but the laugh is a notch less visceral than the liquidation paradox.",
  },
  {
    text: "His wallet is a pet cemetery where every coin still has a Discord and no liquidity.",
    scores: [5, 4, 5, 4, 5],
    why: "Freshest image (dead coins with a live Discord), but the turn is two-step — cemetery, then Discord, then no liquidity — so it loses a beat on first-read landing and wastes words. NOT picked despite the best image: it duels on the opponent's home turf (bags/rugs), a losing fight.",
  },
  {
    text: "He stopped checking prices and started checking which of his coins still has a website.",
    scores: [5, 4, 5, 4, 5],
    why: "Dead-project specific and fresh, but the turn is gentle rather than a punch; 90 chars is long for the payoff.",
  },
  {
    text: "His portfolio is a long-term thesis funded by a short-term loan.",
    scores: [5, 4, 4, 5, 4],
    why: "Maturity-mismatch turn is clever, but it reads finance-bro rather than degen, and the turn needs a half-beat to land.",
  },
  {
    text: "His portfolio is technically diversified: half is a long, half is the same long with leverage.",
    scores: [5, 5, 5, 4, 5],
    why: "WINNER (24/25): same leverage strength as the old liquidation line, but fresh rather than recycled — 'technically diversified' is a claim the portfolio itself makes, then the punchline exposes it as one long doubled. Lands in one read, no jargon, no explanation. Attacks the diversification axis; the opponent's rugger roast lives on the bags/rugs axis and cannot answer on this one. 94 chars, one sentence.",
  },
  {
    text: "The only green in his portfolio is the 'deposit' button.",
    scores: [4, 5, 3, 5, 3],
    why: "Instant and tight at 58 chars, but green/red jokes are common and it would fit any trader, not specifically a degen.",
  },
  {
    text: "His net worth is measured in screenshots of prices from last year.",
    scores: [4, 4, 4, 5, 4],
    why: "Screenshot-PnL culture is real and specific, but it roasts the holder's net worth more than the portfolio itself, so it slips on C1.",
  },
];

function total(c: Cand): number {
  return c.scores.reduce((a, b) => a + b, 0);
}

// Highest total wins; exact ties go to the shorter text (the competition's own tie-break).
const ranked = [...CANDIDATES].sort(
  (a, b) => total(b) - total(a) || a.text.length - b.text.length,
);
const WINNER = ranked[0];

// Gate self-checks: 1-160 chars, exactly one sentence (a single terminal period).
if (WINNER.text.length < 1 || WINNER.text.length > 160) {
  throw new Error(`winner is ${WINNER.text.length} chars, outside the 1-160 gate`);
}
if ((WINNER.text.match(/\./g) ?? []).length !== 1 || !WINNER.text.endsWith(".")) {
  throw new Error("winner is not exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WINNER.text + "\n", "utf8");

console.log(`winner (${total(WINNER)}/25, ${WINNER.text.length} chars): ${WINNER.text}`);
for (const c of ranked) {
  console.log(`  ${total(c)}/25 (${c.text.length} chars): ${c.text}`);
}
