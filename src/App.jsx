import { weddingData } from './data/wedding.js';

function App() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <section className="max-w-lg text-center">
        <p className="mb-4 text-xs uppercase tracking-[0.3em] text-gold">
          {weddingData.eyebrow}
        </p>
        <h1 className="font-serif text-4xl font-normal tracking-tight text-ink sm:text-5xl">
          {weddingData.couple.partnerOne} &amp; {weddingData.couple.partnerTwo}
        </h1>
        <p className="mt-4 text-sm text-muted">
          {weddingData.date} &middot; {weddingData.location}
        </p>
      </section>
    </main>
  );
}

export default App;
