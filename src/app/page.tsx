export default function PrinceLabsLanding() {
  const apps = [
    {
      name: 'LifeDiary',
      desc: 'Capture thoughts, memories, and your daily journey beautifully.',
    },
    {
      name: 'MergePDF',
      desc: 'Fast and simple PDF merging utility built for productivity.',
    },
    {
      name: 'AI Notes',
      desc: 'AI-powered note summarizer and smart productivity companion.',
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.25),transparent_40%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.2),transparent_35%)]" />

      {/* Navbar */}
      <header className="relative z-10 flex items-center justify-between px-6 md:px-12 py-6 border-b border-white/10 backdrop-blur-sm">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">PrinceLabs</h1>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm text-white/70">
          <a href="#apps" className="hover:text-white transition">Apps</a>
          <a href="#about" className="hover:text-white transition">About</a>
          <a href="#contact" className="hover:text-white transition">Contact</a>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative z-10 px-6 md:px-12 pt-24 pb-24 md:pt-32 md:pb-36">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70 backdrop-blur-md mb-6">
              Building apps, tools & AI experiences
            </div>

            <h2 className="text-5xl md:text-7xl font-black leading-tight tracking-tight">
              Building the next generation of
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"> digital products.</span>
            </h2>

            <p className="mt-8 text-lg text-white/70 max-w-xl leading-relaxed">
              PrinceLabs creates modern Android apps and AI-powered tools focused on productivity, simplicity, and real-world usefulness.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#apps"
                className="rounded-2xl bg-white text-black px-6 py-3 font-semibold hover:scale-105 transition-transform duration-300"
              >
                Explore Apps
              </a>

              <a
                href="mailto:hello@princelabs.in"
                className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 font-semibold hover:bg-white/10 transition"
              >
                Contact Us
              </a>
            </div>
          </div>

          {/* Floating Card */}
          <div className="relative">
            <div className="absolute inset-0 blur-3xl bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-full" />

            <div className="relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 shadow-2xl">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <p className="text-sm text-white/50">Brand</p>
                  <h3 className="text-2xl font-bold">PrinceLabs</h3>
                </div>

                <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-xl font-bold shadow-lg">
                  P
                </div>
              </div>

              <div className="space-y-4">
                {apps.map((app) => (
                  <div
                    key={app.name}
                    className="rounded-2xl border border-white/10 bg-black/30 p-5 hover:translate-x-1 transition-transform"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="text-lg font-semibold">{app.name}</h4>
                      <span className="text-xs px-3 py-1 rounded-full bg-white/10 text-white/60">
                        Live
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-white/60 leading-relaxed">
                      {app.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Apps Section */}
      <section id="apps" className="relative z-10 px-6 md:px-12 py-24 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="mb-14">
            <p className="text-sm uppercase tracking-[0.3em] text-indigo-400 mb-3">
              Products
            </p>
            <h3 className="text-4xl md:text-5xl font-bold">
              Apps designed for real users.
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {apps.map((app) => (
              <div
                key={app.name}
                className="rounded-3xl border border-white/10 bg-white/5 p-7 hover:-translate-y-2 hover:border-indigo-500/40 transition duration-300"
              >
                <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-xl font-bold mb-6">
                  {app.name.charAt(0)}
                </div>

                <h4 className="text-2xl font-bold">{app.name}</h4>
                <p className="mt-4 text-white/65 leading-relaxed">
                  {app.desc}
                </p>

                <button className="mt-8 rounded-xl border border-white/10 px-4 py-2 hover:bg-white/10 transition text-sm">
                  Learn More
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="relative z-10 px-6 md:px-12 py-24 border-t border-white/10">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-purple-400 mb-4">
            Vision
          </p>

          <h3 className="text-4xl md:text-6xl font-black leading-tight">
            From indie projects to a powerful digital ecosystem.
          </h3>

          <p className="mt-8 text-lg text-white/65 max-w-3xl mx-auto leading-relaxed">
            PrinceLabs is focused on building modern apps, AI-powered experiences, and internet products that simplify everyday workflows while delivering beautiful user experiences.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer
        id="contact"
        className="relative z-10 border-t border-white/10 px-6 md:px-12 py-12"
      >
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <h4 className="text-2xl font-bold">PrinceLabs</h4>
            <p className="mt-2 text-white/60 max-w-md">
              Building useful apps and AI-powered tools for the modern internet.
            </p>
          </div>

          <div className="flex flex-col gap-3 text-white/70">
            <a href="mailto:hello@princelabs.in" className="hover:text-white transition">
              hello@princelabs.in
            </a>
            <a href="https://github.com" className="hover:text-white transition">
              GitHub
            </a>
            <a href="https://instagram.com" className="hover:text-white transition">
              Instagram
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
