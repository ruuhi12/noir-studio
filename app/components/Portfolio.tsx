
const projects = [
  {
    number: "01",
    title: "Maison Living",
    category: "E-commerce Website",
    style: "bg-[#DCDCCB]",
    letter: "M",
  },
  {
    number: "02",
    title: "Bloom & Co.",
    category: "Brand Identity",
    style: "bg-[#E8E5D8]",
    letter: "B",
  },
  {
    number: "03",
    title: "Forma Studio",
    category: "Creative Portfolio",
    style: "bg-[#D4DDCF]",
    letter: "F",
  },
];

export default function Portfolio() {
  return (
    <section id="work" className="bg-[#F7F5EF] px-8 py-20 md:px-16 md:py-28">
      <div className="mx-auto max-w-7xl">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#8B9565]">
          Selected Projects
        </p>

        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="text-4xl font-bold text-[#344332] md:text-5xl">
            Our Work
          </h2>

          <p className="max-w-md text-[#74796D]">
            A collection of ideas transformed into meaningful digital
            experiences.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article key={project.number} className="group">
              <div
                className={`${project.style} flex h-64 items-center justify-center overflow-hidden rounded-3xl transition duration-300 group-hover:shadow-xl md:h-72`}
              >
                <span className="text-8xl font-black text-[#344332]/70 transition duration-300 group-hover:scale-110">
                  {project.letter}
                </span>
              </div>

              <div className="mt-5 flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-bold text-[#344332]">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#74796D]">
                    {project.category}
                  </p>
                </div>

                <span className="text-sm text-[#A3A878]">
                  {project.number}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
