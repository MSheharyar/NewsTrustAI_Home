/**
 * Single source of truth for every claim on this page.
 *
 * Numbers marked VERIFIED were measured against the running backend on
 * 2026-08-13, not copied from documentation. The repo's docs disagree with each
 * other on corpus size (36,000+ / ~38,800 / "55,000+" in the app onboarding).
 *
 * The corpus GROWS — the RSS refresh loop adds articles every 30 minutes
 * (37,989 -> 38,244 observed within one session). So this is deliberately
 * expressed as a floor rather than an exact count that would silently go stale
 * and be wrong in front of an examiner.
 */

export const CORPUS_LABEL = '38,000+' // VERIFIED floor: 38,244 loaded at startup
export const RSS_FEEDS = 26
export const REFRESH_MINUTES = 30

export const metrics = [
  {
    value: CORPUS_LABEL,
    label: 'Articles indexed',
    detail: 'Live corpus, growing every 30 minutes',
  },
  {
    value: '80%',
    label: 'Accuracy',
    detail: 'Hybrid ensemble on a 10-claim labelled set',
  },
  {
    value: '81.8%',
    label: 'F1 score',
    detail: 'vs. 72.7% for the BERT-only baseline',
  },
  {
    value: '2 langs',
    label: 'English + Urdu',
    detail: 'Arabic script and Roman Urdu',
  },
] as const

/** Ablation from the project README — the argument for the hybrid design. */
export const ablation = [
  { name: 'Hybrid ensemble (full pipeline)', accuracy: 80, f1: 81.8, highlight: true },
  { name: 'BERT classifier only', accuracy: 70, f1: 72.7, highlight: false },
  { name: 'Hybrid without BERT', accuracy: 60, f1: 66.7, highlight: false },
] as const

export const pipeline = [
  {
    n: 1,
    name: 'Language detection',
    what: 'Arabic-script Unicode ratio plus a Roman-Urdu wordlist, so "yeh baat nahi hai" routes to the Urdu path.',
    tech: 'Unicode + lexicon',
  },
  {
    n: 2,
    name: 'BM25 retrieval',
    what: `Ranks the top 150 candidate articles out of ${CORPUS_LABEL} by lexical relevance to the claim.`,
    tech: 'rank-bm25',
  },
  {
    n: 3,
    name: 'Fuzzy match + inversion guard',
    what: 'token_set_ratio and token_sort_ratio, with an entity-order check so "India beat Pakistan" cannot verify against "Pakistan beat India".',
    tech: 'RapidFuzz',
  },
  {
    n: 4,
    name: 'Key-facts NER guard',
    what: 'Extracts people, places, dates, numbers and organisations, and rejects the match if the claim has swapped any of them.',
    tech: 'spaCy en_core_web_sm',
  },
  {
    n: 5,
    name: 'Natural language inference',
    what: 'Runs in parallel with retrieval. Decides entailment vs. contradiction, and can override a "real" verdict at high contradiction confidence.',
    tech: 'cross-encoder/nli-MiniLM2',
  },
  {
    n: 6,
    name: 'Transformer classification',
    what: 'A fine-tuned fake-news classifier gives an independent signal that is fused with the evidence verdict, never trusted alone.',
    tech: 'BERT + HF Inference API',
  },
  {
    n: 7,
    name: 'LIME explanation',
    what: 'Perturbs the input to find the words that actually drove the decision, and highlights the top five in the app.',
    tech: 'LIME',
  },
] as const

export const confidenceBands = [
  { pct: 95, when: 'Corroborated by 3 or more main sources' },
  { pct: 88, when: 'Corroborated by 1–2 main sources' },
  { pct: 78, when: 'Other sources, or a classifier-only signal' },
  { pct: 65, when: 'Weak live-lookup evidence only' },
] as const

/**
 * Real verdicts captured from the local backend during testing, so the examples
 * shown on this page are genuine system output rather than mockups.
 */
export const sampleResults = [
  {
    claim: 'Air India mandates drug tests for all pilots after mid-air plunge',
    verdict: 'real' as const,
    confidence: 91,
    source: 'Dawn',
    note: '1 main source matched',
  },
  {
    claim: 'Pakistan, Iran Agree to Expand Cricket Cooperation',
    verdict: 'real' as const,
    confidence: 91,
    source: 'Daily Times',
    note: '1 main source matched',
  },
  {
    claim:
      'NASA confirmed the moon is entirely made of cheddar cheese and hid it for fifty years',
    verdict: 'unverified' as const,
    confidence: 78,
    source: '—',
    note: 'No corroborating evidence found',
  },
] as const

export const features = [
  {
    icon: 'FileText',
    title: 'Verify text',
    body: 'Paste a headline, a WhatsApp forward, or a full paragraph. The pipeline returns a verdict, a confidence score, and the sources it matched.',
  },
  {
    icon: 'Link2',
    title: 'Verify a link',
    body: 'Drop in a news URL. The article is fetched and parsed with site-specific extractors, then verified like any other claim — behind an SSRF guard.',
  },
  {
    icon: 'ScanText',
    title: 'Scan a screenshot',
    body: 'Most misinformation arrives as an image. On-device OCR reads the text without it ever leaving the phone, then verifies it.',
  },
  {
    icon: 'MessageSquare',
    title: 'Ask the assistant',
    body: 'A Gemini 2.5 Flash chatbot grounded in the article corpus, and aware of the result you are looking at, so you can ask follow-up questions.',
  },
  {
    icon: 'TrendingUp',
    title: 'Trending, sorted honestly',
    body: 'A live feed from 26 RSS sources refreshed every 30 minutes, round-robined across outlets so no single publisher dominates.',
  },
  {
    icon: 'BarChart3',
    title: 'History and analytics',
    body: 'Every check is saved to your account, with a breakdown of what you have verified over time and how much of it held up.',
  },
] as const

export const techStack = [
  { group: 'Mobile', items: ['Flutter', 'Dart', 'Material 3', 'Google ML Kit'] },
  { group: 'Backend', items: ['Python 3', 'FastAPI', 'Uvicorn', 'Pydantic v2'] },
  { group: 'ML / NLP', items: ['PyTorch', 'Transformers', 'spaCy', 'BM25', 'RapidFuzz', 'LIME'] },
  { group: 'Cloud', items: ['Firebase Auth', 'Cloud Firestore', 'Gemini 2.5 Flash'] },
  { group: 'Data', items: ['Google Fact Check API', 'GDELT', '26 RSS feeds'] },
] as const

export const engineering = [
  {
    title: 'Parallel by design',
    body: 'Evidence retrieval and NLI run concurrently in a thread pool, so the wall-clock cost is the slower of the two rather than their sum.',
  },
  {
    title: 'Cached for viral claims',
    body: 'A 512-entry LRU with a 6-hour TTL. The first check of a claim takes seconds; every repeat of the same viral message returns in under 100 ms.',
  },
  {
    title: 'Degrades gracefully',
    body: 'Fact Check, GDELT and the Urdu model are all external. Each failure is caught and surfaced as a banner — the verdict still comes back.',
  },
  {
    title: 'Hardened endpoints',
    body: 'Firebase token verification, 10 requests per minute per IP, and an SSRF guard that refuses private and loopback addresses on link fetches.',
  },
  {
    title: 'Tested and automated',
    body: '26 pytest tests covering the fusion rules and the guards, run by GitHub Actions on every push.',
  },
  {
    title: 'Honest about limits',
    body: 'A claim with no matching evidence is reported as unverified, never as false. Evidence older than 18 months is flagged and discounted.',
  },
] as const
