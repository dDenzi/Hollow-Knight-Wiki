import Button from '../components/ui/Button';
import Emblem from '../components/ui/Emblem';
import Ornament from '../components/ui/Ornament';
import SectionGate from '../components/SectionGate';
import FeaturedEntry from '../components/FeaturedEntry';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { SECTIONS } from '../config/sections';

export default function Home() {
  useDocumentTitle('');

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="hero-aura" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:py-28">
          <div>
            <h1 className="hero-in text-5xl font-black leading-[1.05] sm:text-7xl" style={{ animationDelay: '0.1s' }}>
              Hallownest Archive
            </h1>
            <p className="hero-in mt-7 max-w-xl text-2xl text-ash" style={{ animationDelay: '0.3s' }}>
              Beneath Dirtmouth lies a bug kingdom that rotted from the inside. This archive follows the Knight through
              it, with every boss, enemy, charm and place read live from the Hollow Knight Wiki.
            </p>
            <div className="hero-in mt-10 flex flex-wrap gap-4" style={{ animationDelay: '0.5s' }}>
              <Button to="/bosses">Meet the bosses</Button>
              <Button to="/wander" variant="ghost">
                Wander at random
              </Button>
            </div>
          </div>

          <div className="hero-in relative mx-auto w-full max-w-sm" style={{ animationDelay: '0.2s' }}>
            <div className="soul-halo" aria-hidden="true" />
            <div className="gable-frame relative aspect-[4/5]" style={{ '--accent': '#86ecff' }}>
              <div className="gable-inner flex items-center justify-center pt-10">
                <Emblem className="w-2/3 text-bone" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <Ornament className="mb-14" />
        <h2 className="text-3xl sm:text-4xl">Choose a way down</h2>
        <p className="mt-3 max-w-xl text-xl text-ash">
          Four ledgers, each filled straight from the wiki. Search them, filter by letter and keep the ones you love.
        </p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SECTIONS.map((section, index) => (
            <SectionGate key={section.id} section={section} className={index % 2 === 1 ? 'lg:mt-12' : ''} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <FeaturedEntry />
      </section>
    </>
  );
}
