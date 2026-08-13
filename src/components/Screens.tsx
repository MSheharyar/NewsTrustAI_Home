import { PhoneFrame } from '@/components/PhoneFrame'
import { Container, Reveal, Section, SectionHeading } from '@/components/ui/section'

/**
 * Screenshot gallery.
 *
 * Drop PNG/JPG files into `src/assets/screenshots/` and they appear here
 * automatically — no code change needed. Only files that exist are rendered,
 * and the section hides itself entirely while the folder is empty.
 *
 * Captions below describe what is genuinely visible in each capture. If you
 * replace an image with a different screen, update its caption too.
 */
const modules = import.meta.glob<{ default: string }>(
  '../assets/screenshots/*.{png,jpg,jpeg,webp}',
  { eager: true },
)

const CAPTIONS: Record<string, { title: string; body: string }> = {
  home: {
    title: 'Your verification dashboard',
    body: 'Running accuracy and total checks, the three ways in, and a live trending feed — Urdu and English side by side.',
  },
  'verify-text': {
    title: 'Verify a claim',
    body: 'Paste anything. The trending examples underneath are pulled live from the article corpus, so there is always something to test with.',
  },
  result: {
    title: 'The verdict',
    body: 'A confidence gauge, the evidence route that produced it, and whether the model and the evidence agreed.',
  },
  evidence: {
    title: 'Every source, shown',
    body: 'The articles it matched with trust badges and match strength — plus a one-tap handoff to the assistant to explain the result.',
  },
  'verify-link': {
    title: 'Verify by link',
    body: 'Paste a news URL and the article is fetched, parsed and checked like any other claim.',
  },
  'all-news': {
    title: 'Browse by category',
    body: 'Seven topic buckets classified straight from the headline, in both languages, each with a one-tap verify.',
  },
  chatbot: {
    title: 'Ask the assistant',
    body: 'Gemini 2.5 Flash, grounded in the article corpus and aware of the result you are looking at.',
  },
  analytics: {
    title: 'What you have checked',
    body: 'Verdict breakdown and weekly activity, so the app is a record of your habits, not just a one-shot tool.',
  },
  signin: {
    title: 'Sign in',
    body: 'Email, phone OTP, Google or Facebook — all through Firebase Auth.',
  },
  signup: { title: 'Create an account', body: '' },
  profile: { title: 'Your account', body: '' },
  scan: {
    title: 'Scan a screenshot',
    body: 'On-device OCR reads the text without the image ever leaving the phone.',
  },
  splash: { title: 'Verify before you believe', body: '' },
}

/** Showcase order — lead with the product, not the login form. */
const ORDER = [
  'home',
  'verify-text',
  'result',
  'evidence',
  'verify-link',
  'all-news',
  'chatbot',
  'analytics',
  'scan',
  'signin',
  'signup',
  'profile',
  'splash',
]

function stemOf(path: string) {
  return path.split('/').pop()!.replace(/\.(png|jpe?g|webp)$/i, '')
}

function prettify(stem: string) {
  return stem.replace(/[-_]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}

const shots = Object.entries(modules)
  .map(([path, mod]) => {
    const stem = stemOf(path)
    return {
      stem,
      src: mod.default,
      ...(CAPTIONS[stem] ?? { title: prettify(stem), body: '' }),
    }
  })
  .sort((a, b) => {
    const ia = ORDER.indexOf(a.stem)
    const ib = ORDER.indexOf(b.stem)
    return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib)
  })

/**
 * The captures are ~500x992. Feeding the frame that exact ratio keeps the
 * bottom navigation bar visible instead of cropping it off.
 */
const SHOT_ASPECT = '500 / 992'

export function Screens() {
  if (shots.length === 0) return null

  return (
    <Section id="screens" className="bg-[var(--bg-sunken)]">
      <Container>
        <SectionHeading
          align="editorial"
          eyebrow="The app"
          title="What it looks like in your hand"
          lead="Captured from the running build against the live backend — real headlines, real verdicts, real confidence scores."
        />

        <ul className="grid justify-items-center gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {shots.map((s, i) => (
            <Reveal key={s.stem} delay={(i % 3) * 0.07} className="w-full">
              <li className="flex flex-col items-center">
                <PhoneFrame aspect={SHOT_ASPECT}>
                  <img
                    src={s.src}
                    alt={`NewsTrust AI app — ${s.title}`}
                    loading="lazy"
                    className="size-full object-cover object-top"
                  />
                </PhoneFrame>
                <div className="mt-5 max-w-[290px] text-center">
                  <h3 className="font-display text-base font-semibold">
                    {s.title}
                  </h3>
                  {s.body ? (
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {s.body}
                    </p>
                  ) : null}
                </div>
              </li>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  )
}
