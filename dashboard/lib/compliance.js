// OpenReal legal/compliance engine.
// Each rule scans the day's published copy for forbidden patterns. A rule
// PASSES when no forbidden pattern is found. This runs live against whatever
// text the dashboard extracted from outputs/, so it reflects real content.

export const LEGAL_RULES = [
  {
    id: "guaranteed-returns",
    rule: "No guaranteed returns",
    severity: "high",
    patterns: [
      /\bguarantee(d|s)?\b/i,
      /\b(guaranteed|assured|risk[\s-]?free)\s+returns?\b/i,
      /\b\d+%\s*(returns?|yield|apy|roi)\b/i,
      /\bget\s+rich\b/i,
    ],
    rationale: "Promising or implying returns is prohibited in regulated positioning.",
  },
  {
    id: "broker-exchange",
    rule: "No broker / exchange / marketplace wording",
    severity: "high",
    patterns: [
      /\bbroker(age)?\b/i,
      /\bexchange\b/i,
      /\bmarketplace\b/i,
      /\btrading\s+(venue|platform|desk)\b/i,
      /\bbuy\s+and\s+sell\b/i,
    ],
    rationale: "OpenReal is infrastructure, not a trading venue or intermediary.",
  },
  {
    id: "unrealistic-claims",
    rule: "No unrealistic investment claims",
    severity: "high",
    patterns: [
      /\b(double|triple|10x|moon|skyrocket)\b/i,
      /\b(huge|massive|explosive)\s+(gains?|profits?|upside)\b/i,
      /\bcan'?t\s+lose\b/i,
    ],
    rationale: "Investment claims must be measured and operational, never hyperbolic.",
  },
  {
    id: "sensitive-assets",
    rule: "No public sensitive asset details",
    severity: "high",
    patterns: [
      /\bvaluation\s+of\s+\$?\d/i,
      /\b(account|wallet)\s+(number|address)\b/i,
      /\bholder\s+(name|identity|ssn)\b/i,
      /\bprivate\s+key\b/i,
    ],
    rationale: "No named assets, valuations, holder identities, or credentials in public copy.",
  },
  {
    id: "tokenization-language",
    rule: "No misleading tokenization language",
    severity: "medium",
    patterns: [
      /\btokeniz/i,
      /\bcrypto(currency)?\b/i,
      /\b(mint|minting)\s+(tokens?|nfts?)\b/i,
      /\bnft\b/i,
    ],
    rationale: "Avoid implying speculative tokenization; framing is record infrastructure.",
  },
  {
    id: "institutional-tone",
    rule: "Institutional & controlled brand tone",
    severity: "medium",
    patterns: [
      /\b(amazing|insane|crazy|🚀|🔥|💰|🤑)\b/i,
      /\b(don'?t\s+miss\s+out|act\s+now|limited\s+time|hurry)\b/i,
      /!{2,}/,
    ],
    rationale: "Tone must stay measured, controlled, and free of hype or urgency.",
  },
];

export const BRAND_RULES = [
  {
    id: "controlled-tone",
    rule: "Measured, non-promotional tone",
    severity: "info",
    patterns: [/\b(best|#1|number\s+one|world[\s-]?class)\b/i, /!{2,}/],
    rationale: "Brand voice is understated and credibility-first.",
  },
  {
    id: "no-casual",
    rule: "No casual phrasing / emoji in core copy",
    severity: "low",
    patterns: [/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u, /\b(lol|omg|btw|gonna|wanna)\b/i],
    rationale: "Professional register across all platforms.",
  },
  {
    id: "voice-consistency",
    rule: "Approved vocabulary (infrastructure, integrity, governance)",
    severity: "info",
    // Positive signal: at least one anchor term should appear.
    requireAny: [/infrastructure/i, /integrity/i, /governance/i, /verification/i, /record/i, /administration/i],
    rationale: "Core copy should anchor to OpenReal's institutional vocabulary.",
  },
];

function runRule(rule, text) {
  const t = text || "";
  if (rule.requireAny) {
    const hit = rule.requireAny.some((re) => re.test(t));
    return {
      passed: hit,
      evidence: hit ? "Anchor vocabulary present." : "No anchor vocabulary found.",
    };
  }
  for (const re of rule.patterns || []) {
    const m = t.match(re);
    if (m) {
      return { passed: false, evidence: `Matched forbidden pattern: “${m[0]}”` };
    }
  }
  return { passed: true, evidence: "No forbidden patterns found." };
}

export function evaluate(rules, text) {
  return rules.map((r) => {
    const { passed, evidence } = runRule(r, text);
    return {
      id: r.id,
      rule: r.rule,
      severity: r.severity,
      rationale: r.rationale,
      passed,
      evidence,
    };
  });
}

export function summarize(results) {
  const total = results.length;
  const passed = results.filter((r) => r.passed).length;
  const failures = results.filter((r) => !r.passed);
  const highFailures = failures.filter((r) => r.severity === "high").length;
  let status = "pass";
  if (highFailures > 0) status = "fail";
  else if (failures.length > 0) status = "warn";
  return { total, passed, failed: total - passed, status, highFailures };
}
