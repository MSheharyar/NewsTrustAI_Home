import { Bilingual } from '@/components/Bilingual'
import { Engineering } from '@/components/Engineering'
import { Explainability } from '@/components/Explainability'
import { Features } from '@/components/Features'
import { Footer } from '@/components/Footer'
import { Hero } from '@/components/Hero'
import { LiveCorpus } from '@/components/LiveCorpus'
import { Nav } from '@/components/Nav'
import { Pipeline } from '@/components/Pipeline'
import { Problem } from '@/components/Problem'
import { Screens } from '@/components/Screens'

export default function App() {
  return (
    <>
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <LiveCorpus />
        <Problem />
        <Pipeline />
        <Features />
        <Screens />
        <Explainability />
        <Bilingual />
        <Engineering />
      </main>
      <Footer />
    </>
  )
}
