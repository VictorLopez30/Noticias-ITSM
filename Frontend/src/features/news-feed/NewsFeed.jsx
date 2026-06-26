import { news } from "../../entities/news/news.js";

export default function NewsFeed() {
  return (
    <section className="mx-auto grid max-w-6xl gap-4 px-4 pb-10 md:grid-cols-3">
      {news.map((item) => (
        <article
          className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm"
          key={item.id}
        >
          <p className="text-xs font-bold uppercase tracking-wide text-rose-700">
            {item.tag}
          </p>
          <h2 className="mt-3 text-xl font-bold text-zinc-950">{item.title}</h2>
          <p className="mt-3 text-sm leading-6 text-zinc-700">{item.summary}</p>
          <footer className="mt-5 flex items-center justify-between text-xs text-zinc-500">
            <span>{item.author}</span>
            <span>{item.minutes}</span>
          </footer>
        </article>
      ))}
    </section>
  );
}
