import Quiz from "./components/Quiz";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center bg-cream font-sans">
      {/* Header */}
      <header className="w-full py-6 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-forest">
          Basecamp Coffee
        </p>
      </header>

      {/* Quiz */}
      <main className="flex flex-1 w-full max-w-2xl flex-col items-center justify-center pb-16">
        <Quiz />
      </main>

      {/* Footer */}
      <footer className="w-full py-6 text-center border-t border-cream-dark">
        <p className="text-sm text-brown-light">
          Made with love by Basecamp Coffee
        </p>
      </footer>
    </div>
  );
}
