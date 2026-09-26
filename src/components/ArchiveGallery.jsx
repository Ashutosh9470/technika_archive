import { archiveItems } from "../data/archiveData.js";

export default function ArchiveGallery() {
  return (
    <div className="mt-8 grid gap-4 sm:grid-cols-2">
      {archiveItems.map((item) => (
        <article
          key={item.title}
          className="overflow-hidden rounded-3xl border border-white/10 bg-black/40 p-3 transition hover:-translate-y-1 hover:border-red-500/40"
        >
          <div className="grid grid-cols-2 gap-2 overflow-hidden rounded-2xl">
            {item.images.map((image, index) => (
              <img
                key={image}
                src={image}
                alt={`${item.title} archive preview ${index + 1}`}
                className="h-36 w-full object-cover sm:h-44"
                loading="lazy"
              />
            ))}
          </div>
          <div className="flex items-center justify-between gap-4 px-2 pb-1 pt-4">
            <div>
              <h2 className="text-lg font-semibold text-white">{item.title}</h2>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-white/50">
                {item.subtitle}
              </p>
            </div>
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 rounded-full bg-red-600 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-red-500"
            >
              View More
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}