function AboutSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div
        id="about"
        className="scroll-mt-28 rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-2xl shadow-black/25 sm:p-8"
      >
        <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(280px,0.9fr)] lg:p-14">
          <div className="grid content-center gap-5">
            <p className="text-sm uppercase tracking-[0.3em] text-amber-300">About CineHub</p>
            <h2 className="max-w-3xl text-3xl font-semibold leading-tight text-white sm:text-5xl">
              Your next great night at the movies starts here.
            </h2>
            <p className="max-w-2xl text-base leading-8 text-slate-300">
              CineHub makes cinema feel effortless. Discover what is playing, compare showtimes,
              choose the seats you want, and keep every ticket organized in one elegant experience.
            </p>
            <div className="grid gap-3 pt-2 sm:grid-cols-3">
              <Stat label="Simple" value="Fast booking" />
              <Stat label="Flexible" value="Live seats" />
              <Stat label="Personal" value="Your tickets" />
            </div>
          </div>

          <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-900 shadow-xl shadow-black/20">
            <iframe
              title="CineHub location in Kathmandu"
              src="https://www.openstreetmap.org/export/embed.html?bbox=85.294%2C27.691%2C85.344%2C27.731&layer=mapnik&marker=27.711%2C85.319"
              className="h-72 w-full border-0 grayscale-[0.25] sm:h-80"
              loading="lazy"
            />
            <div className="border-t border-white/10 p-4">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Find us</p>
              <p className="mt-1 text-sm font-medium text-white">Kathmandu, Nepal</p>
              <p className="mt-1 text-xs text-slate-400">Your local home for a better movie night.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Stat({ label, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{label}</p>
      <p className="mt-2 text-sm font-semibold text-white">{value}</p>
    </div>
  )
}

export default AboutSection