import { useReducedMotion } from 'framer-motion'

import { Container, Reveal, Section, SectionHeading } from '@/components/ui/section'
import { CORPUS_LABEL, pipeline } from '@/data/project'

/**
 * The seven-stage verification pipeline — the technical heart of the project.
 * Stages 2 and 5 are drawn on a split rail because retrieval and NLI genuinely
 * run concurrently in a thread pool; the diagram should show the real mechanism,
 * not a simplified straight line.
 */
export function Pipeline() {
  const reduce = useReducedMotion()

  return (
    <Section id="how" className="bg-[var(--bg-sunken)]">
      <Container>
        <SectionHeading
          eyebrow="How it works"
          title="Seven stages between a claim and a verdict"
          lead="No single model decides anything. Evidence retrieval, semantic inference and a transformer classifier each produce a signal, and a fusion layer reconciles them."
        />

        <Reveal>
          <div className="scroll-x mb-14 max-w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-8">
            <svg
              viewBox="0 0 960 250"
              className="mx-auto h-auto w-full min-w-[760px] max-w-4xl"
              role="img"
              aria-label="Pipeline diagram: a claim is language-detected, then two paths run in parallel — an evidence path of BM25 retrieval, fuzzy matching with an entity-inversion guard and an NER key-facts guard, and a natural language inference path. Both rejoin at a fusion step that adds the BERT signal and produces a verdict with a LIME explanation."
            >
              <defs>
                <marker
                  id="arrow"
                  viewBox="0 0 10 10"
                  refX="9"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M0 0 L10 5 L0 10 z" fill="var(--color-brand-600)" />
                </marker>
              </defs>

              {/* Parallel lane, drawn first so the boxes sit on top of it */}
              <rect
                x={306}
                y={24}
                width={454}
                height={190}
                rx={14}
                fill="none"
                stroke="var(--color-brand-600)"
                strokeOpacity={0.35}
                strokeDasharray="5 5"
              />
              <text
                x={533}
                y={17}
                textAnchor="middle"
                fontSize={11}
                fontWeight={600}
                fill="var(--color-brand-600)"
              >
                run in parallel — wall time is the slower one, not the sum
              </text>

              <PipeBox x={8} y={100} w={100} label="Claim" sub="text · link · OCR" tone="in" />
              <Wire d="M108 122 H150" />
              <PipeBox x={150} y={100} w={108} label="Language" sub="EN / UR / Roman" />

              {/* split into the two lanes */}
              <Wire d="M258 122 H286 V58 H314" />
              <Wire d="M258 122 H286 V186 H450" />

              {/* upper lane — the evidence path */}
              <PipeBox x={314} y={36} w={118} label="BM25 retrieval" sub={`top 150 of ${CORPUS_LABEL}`} tone="alt" />
              <Wire d="M432 58 H450" />
              <PipeBox x={450} y={36} w={110} label="Fuzzy + guard" sub="entity inversion" tone="alt" />
              <Wire d="M560 58 H578" />
              <PipeBox x={578} y={36} w={118} label="NER key facts" sub="who · where · when" tone="alt" />

              {/* lower lane — semantic inference */}
              <PipeBox x={450} y={164} w={132} label="NLI inference" sub="entail / contradict" tone="alt" />

              {/* rejoin */}
              <Wire d="M696 58 H718 V122 H736" />
              <path
                d="M582 186 H718 V126"
                fill="none"
                stroke="var(--color-brand-600)"
                strokeOpacity={0.5}
                strokeWidth={1.6}
              />

              <PipeBox x={736} y={100} w={96} label="Fusion" sub="+ BERT signal" />
              <Wire d="M832 122 H856" />
              <PipeBox x={856} y={100} w={88} label="Verdict" sub="+ LIME" tone="out" />

              {!reduce ? (
                <circle r={4} fill="var(--color-accent-400)" opacity={0}>
                  <animateMotion
                    dur="2.8s"
                    begin="0.4s"
                    fill="freeze"
                    path="M58 122 H150 H258 H286 V58 H432 H450 H560 H578 H696 H718 V122 H736 H832 H900"
                  />
                  <animate
                    attributeName="opacity"
                    values="0;1;1;0"
                    keyTimes="0;0.06;0.9;1"
                    dur="2.8s"
                    begin="0.4s"
                    fill="freeze"
                  />
                </circle>
              ) : null}
            </svg>
          </div>
        </Reveal>

        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pipeline.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.05}>
              <li className="h-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5">
                <div className="mb-3 flex items-center gap-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-brand-600 font-display text-sm font-bold text-white">
                    {s.n}
                  </span>
                  <h3 className="font-display text-[15px] font-semibold">{s.name}</h3>
                </div>
                <p className="text-sm leading-relaxed text-muted">{s.what}</p>
                <p className="mt-3 inline-block rounded-md bg-[var(--bg-sunken)] px-2 py-1 font-mono text-[11px] text-subtle">
                  {s.tech}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Container>
    </Section>
  )
}

function PipeBox({
  x,
  y,
  w,
  label,
  sub,
  tone = 'default',
}: {
  x: number
  y: number
  w: number
  label: string
  sub: string
  tone?: 'default' | 'alt' | 'in' | 'out'
}) {
  const fill =
    tone === 'in'
      ? 'var(--color-brand-900)'
      : tone === 'out'
        ? 'var(--color-verdict-real)'
        : tone === 'alt'
          ? 'var(--bg-sunken)'
          : 'var(--color-brand-600)'
  const textColor = tone === 'alt' ? 'var(--fg)' : '#ffffff'
  const subColor = tone === 'alt' ? 'var(--fg-subtle)' : 'rgba(255,255,255,0.75)'

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={44}
        rx={10}
        fill={fill}
        stroke={tone === 'alt' ? 'var(--border)' : 'none'}
      />
      <text
        x={x + w / 2}
        y={y + 19}
        textAnchor="middle"
        fontSize={12}
        fontWeight={600}
        fill={textColor}
      >
        {label}
      </text>
      <text x={x + w / 2} y={y + 33} textAnchor="middle" fontSize={9.5} fill={subColor}>
        {sub}
      </text>
    </g>
  )
}

function Wire({ d }: { d: string }) {
  return (
    <path
      d={d}
      fill="none"
      stroke="var(--color-brand-600)"
      strokeOpacity={0.5}
      strokeWidth={1.6}
      markerEnd="url(#arrow)"
    />
  )
}
