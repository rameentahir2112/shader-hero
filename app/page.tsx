import ShaderHero from "./components/ShaderHero";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-black">
      
      {/* Fullscreen shader background */}
      <div className="absolute inset-0">
        <ShaderHero />
      </div>

      {/* Hero content */}
      <section className="relative z-10 flex min-h-screen items-center justify-center px-6 text-center">
        <div className="max-w-4xl">

          <p className="mb-6 text-sm font-medium uppercase tracking-[0.4em] text-cyan-200/80">
            Creative Developer
          </p>

          <h1 className="text-5xl font-bold tracking-tight text-white sm:text-7xl lg:text-8xl">
            Rameen Tahir
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl">
            Building thoughtful digital experiences with code, AI,
            and a little bit of creative chaos.
          </p>

          <div className="mt-10 flex justify-center gap-4">
            <a
              href="#projects"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-white/90"
            >
              View Projects
            </a>

            <a
              href="#about"
              className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/10"
            >
              About Me
            </a>
          </div>

        </div>
      </section>
    </main>
  );
}