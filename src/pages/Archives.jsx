import ArchiveGallery from "../components/ArchiveGallery.jsx";
import { archiveImages } from "../data/archiveData.js";

export default function Archives() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-[#16060b] to-black px-5 pb-24 pt-32 text-white sm:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-12 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.4em] text-red-300">Technika memories</p>
          <h1 className="mt-4 text-4xl font-semibold uppercase tracking-[0.15em] md:text-6xl">Archives</h1>
          <p className="mt-5 text-sm leading-relaxed text-white/65 md:text-base">
            Revisit the moments, people, and energy that shaped Technika. Browse the previews below or open each album for the complete collection.
          </p>
        </header>

        <ArchiveGallery />

        <section className="mt-16">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-white/45">Memory wall</p>
              <h2 className="mt-2 text-2xl font-semibold uppercase tracking-[0.12em]">All previews</h2>
            </div>
            <span className="text-xs uppercase tracking-[0.2em] text-white/40">{archiveImages.length} images</span>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {archiveImages.map((image, index) => (
              <img
                key={image}
                src={image}
                alt={`Technika archive memory ${index + 1}`}
                className="aspect-[4/3] w-full rounded-2xl border border-white/10 object-cover transition duration-300 hover:-translate-y-1 hover:border-red-500/50"
                loading="lazy"
              />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
