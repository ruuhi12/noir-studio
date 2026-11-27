
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <main
      id="home"
      className="min-h-screen bg-[#F7F5EF] text-[#252D23]"
    >
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-6 md:px-16">
        {/* Logo */}
        <a
          href="#home"
          className="text-2xl font-bold tracking-widest"
        >
          NOIR<span className="text-[#A3A878]">.</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden gap-8 text-sm text-[#596451] md:flex">
          <a
            href="#services"
            className="transition hover:text-[#A3A878]"
          >
            Services
          </a>

          <a
            href="#work"
            className="transition hover:text-[#A3A878]"
          >
            Our Work
          </a>

          <a
            href="#contact"
            className="transition hover:text-[#A3A878]"
          >
            Contact
          </a>
        </div>

        {/* Mobile Menu */}
        <details className="relative md:hidden">
          <summary className="cursor-pointer list-none rounded-full border border-[#A3A878] px-4 py-2 text-sm">
            Menu ☰
          </summary>

          <div className="absolute right-0 top-12 z-50 flex min-w-40 flex-col gap-4 rounded-2xl border border-[#E5E2D8] bg-[#F7F5EF] p-5 shadow-lg">
            <a
              href="#services"
              className="transition hover:text-[#A3A878]"
            >
              Services
            </a>

            <a
              href="#work"
              className="transition hover:text-[#A3A878]"
            >
              Our Work
            </a>

            <a
              href="#contact"
              className="transition hover:text-[#A3A878]"
            >
              Contact
            </a>
          </div>
        </details>

        {/* Contact Button */}
        <a
          href="#contact"
          className="hidden rounded-full border border-[#A3A878] px-5 py-2 text-sm transition hover:bg-[#A3A878] hover:text-white sm:inline-flex"
        >
          Let&apos;s Talk
        </a>
      </nav>

      {/* Hero Section */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-8 py-20 md:grid-cols-2 md:px-16 md:py-32">
        <div>
          <p className="mb-6 text-sm uppercase tracking-[0.3em] text-[#8B9565]">
            Creative Digital Agency
          </p>

          <h2 className="text-5xl font-bold leading-tight md:text-7xl">
            We create
            <br />
            digital <span className="text-[#8B9565]">magic.</span>
          </h2>

          <p className="mt-8 max-w-lg text-lg leading-8 text-[#74796D]">
            We help ambitious brands build beautiful digital experiences
            that inspire people and make businesses grow.
          </p>

          <a
            href="#work"
            className="mt-10 inline-block rounded-full bg-[#A3A878] px-8 py-4 font-semibold text-white transition hover:bg-[#87905E]"
          >
            Explore Our Work ↗
          </a>
        </div>

        {/* Hero Visual */}
        <div className="relative flex min-h-[320px] items-center justify-center md:min-h-[450px]">
          <div className="absolute h-64 w-64 rounded-full bg-[#DCDCCB] blur-3xl md:h-96 md:w-96" />

          <div className="relative flex h-72 w-72 -rotate-2 items-center justify-center rounded-[40px] border border-[#DCDCCB] bg-gradient-to-br from-[#A3A878] to-[#344332] shadow-2xl md:h-96 md:w-96">
            <span className="text-8xl font-black text-[#F7F5EF] md:text-9xl">
              N
            </span>
          </div>

          <div className="absolute bottom-8 right-0 rounded-2xl border border-[#E5E2D8] bg-white px-6 py-4 shadow-lg">
            <p className="text-sm text-[#8A8D80]">
              Creative ideas
            </p>

            <p className="text-xl font-bold text-[#344332]">
              Made real.
            </p>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="border-t border-[#E5E2D8] px-8 py-10 text-center">
        <p className="text-sm tracking-widest text-[#8A8D80]">
          DESIGN • DEVELOPMENT • DIGITAL EXPERIENCES
        </p>
      </section>

      {/* Services */}
      <Services />

      {/* Portfolio */}
      <Portfolio />

      {/* Contact */}
      <Contact />

      {/* Footer */}
      <footer className="border-t border-[#E5E2D8] px-8 py-8 text-center">
        <p className="text-sm text-[#8A8D80]">
          © 2026 NOIR Studio. Designed with purpose.
        </p>
      </footer>
    </main>
  );
}
