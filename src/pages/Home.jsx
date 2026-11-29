import Button from '../components/ui/Button';
import Emblem from '../components/ui/Emblem';
import Ornament from '../components/ui/Ornament';
import Sticker from '../components/ui/Sticker';
import SectionGate from '../components/SectionGate';
import FeaturedEntry from '../components/FeaturedEntry';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { SECTIONS } from '../config/sections';

export default function Home() {
  useDocumentTitle('');

  return (
    <>
      <section>
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 pb-24 pt-24 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p
              className="hero-in blink -rotate-2 font-marker text-xl text-geo"
              style={{ animationDelay: '0.05s' }}
            >
              ★ Welcome, wanderer! ★
            </p>
            <h1 className="hero-in mt-5 text-5xl font-black leading-[1.08] sm:text-7xl" style={{ animationDelay: '0.15s' }}>
              Hallownest <span className="marker">Archive</span>
            </h1>
            <p className="hero-in mt-8 max-w-xl text-2xl text-ash" style={{ animationDelay: '0.3s' }}>
              Beneath Dirtmouth lies a bug kingdom that rotted from the inside. This archive follows the Knight through
              it, with every boss, enemy, charm and place read live from the Hollow Knight Wiki.
            </p>
            <div className="hero-in mt-10 flex flex-wrap gap-5" style={{ animationDelay: '0.45s' }}>
              <Button to="/bosses">Meet the bosses</Button>
              <Button to="/wander" variant="ghost">
                Wander at random
              </Button>
            </div>
          </div>

          <div className="hero-in relative mx-auto w-full max-w-sm" style={{ animationDelay: '0.2s' }}>
            <span className="tape -top-3 left-1/2 -translate-x-1/2 -rotate-3" aria-hidden="true" />
            <div className="arch aspect-[4/5] -rotate-2" style={{ '--accent': '#8fc0d2' }}>
              <div className="flex h-full items-center justify-center pt-10">
                <Emblem className="w-2/3 text-ink" eye="var(--color-paper)" />
              </div>
            </div>
            <Sticker text="WOW!" angle="12deg" className="-right-6 -top-5" />
            <p className="absolute -bottom-10 -left-2 rotate-3 font-marker text-lg text-geo" aria-hidden="true">
              psst… that’s you!
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-28 sm:px-8">
        <Ornament className="mb-16" />
        <h2 className="text-3xl font-bold sm:text-4xl">
          Choose a <span className="marker">way down</span>
        </h2>
        <p className="mt-5 max-w-xl text-xl text-ash">
          Four ledgers, each filled straight from the wiki. Search them, filter by letter and keep the ones you love.
        </p>
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {SECTIONS.map((section, index) => (
            <SectionGate key={section.id} section={section} className={index % 2 === 1 ? 'lg:mt-14' : ''} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-6 sm:px-8">
        <FeaturedEntry />
      </section>
    </>
  );
}
