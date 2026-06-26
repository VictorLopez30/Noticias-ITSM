import NewsFeed from "../features/news-feed/NewsFeed.jsx";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-zinc-50">
      <header className="mx-auto max-w-6xl px-4 py-10">
        <p className="text-sm font-bold uppercase tracking-wide text-rose-700">
          Noticias ITSM
        </p>
        <h1 className="mt-2 max-w-3xl text-4xl font-black text-zinc-950 md:text-6xl">
          Periodismo medio serio para gente nada seria.
        </h1>
      </header>
      <NewsFeed />
    </main>
  );
}
