export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <h1 className="text-xl font-bold">VibeSite</h1>

          <div className="flex gap-6 text-sm font-medium">
            <a
              href="#home"
              className="transition hover:text-blue-600"
            >
              Home
            </a>

            <a
              href="#features"
              className="transition hover:text-blue-600"
            >
              Features
            </a>

            <a
              href="#contact"
              className="transition hover:text-blue-600"
            >
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section
        id="home"
        className="flex min-h-[85vh] items-center"
      >
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-blue-600">
              Modern Web Experience
            </p>

            <h2 className="mb-6 text-5xl font-bold leading-tight tracking-tight sm:text-6xl">
              Build something clean, fast, and production-ready.
            </h2>

            <p className="mb-8 max-w-2xl text-lg text-gray-600">
              A minimalist Next.js starter built with App Router and
              Tailwind CSS. Easy to customize and scale. Also, I edited this part in myself.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="rounded-xl bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
              >
                Get Started
              </a>

              <a
                href="#features"
                className="rounded-xl border border-gray-300 px-6 py-3 font-medium transition hover:bg-gray-100"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section
        id="features"
        className="border-t border-gray-200 bg-gray-50 py-24"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-16 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600">
              Features
            </p>

            <h3 className="text-4xl font-bold">
              Everything you need to start
            </h3>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {/* CARD 1 */}
            <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-2xl">
                ⚡
              </div>

              <h4 className="mb-3 text-xl font-semibold">
                Fast Performance
              </h4>

              <p className="text-gray-600">
                Optimized with Next.js App Router for speed and smooth
                navigation.
              </p>
            </div>

            {/* CARD 2 */}
            <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-2xl">
                🎨
              </div>

              <h4 className="mb-3 text-xl font-semibold">
                Clean Design
              </h4>

              <p className="text-gray-600">
                Minimalist UI built with responsive Tailwind CSS utility
                classes.
              </p>
            </div>

            {/* CARD 3 */}
            <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-2xl">
                🚀
              </div>

              <h4 className="mb-3 text-xl font-semibold">
                Ready to Deploy
              </h4>

              <p className="text-gray-600">
                Structured for real-world production deployment on Vercel.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="py-24"
      >
        <div className="mx-auto max-w-3xl px-6">
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600">
              Contact
            </p>

            <h3 className="text-4xl font-bold">
              Let’s work together
            </h3>
          </div>

          <form className="space-y-6 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
            <div>
              <label className="mb-2 block text-sm font-medium">
                Name
              </label>

              <input
                type="text"
                placeholder="Your name"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Email
              </label>

              <input
                type="email"
                placeholder="you@example.com"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Message
              </label>

              <textarea
                rows={5}
                placeholder="Write your message..."
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-gray-200 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-gray-500 sm:flex-row">
          <p>© 2026 VibeSite. All rights reserved.</p>

          <div className="flex gap-4">
            <a
              href="#"
              className="transition hover:text-gray-900"
            >
              Twitter
            </a>

            <a
              href="#"
              className="transition hover:text-gray-900"
            >
              GitHub
            </a>

            <a
              href="#"
              className="transition hover:text-gray-900"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}