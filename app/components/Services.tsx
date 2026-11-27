
const services = [
  {
    number: "01",
    title: "Web Design",
    description:
      "Beautiful, user-friendly websites that make your brand stand out.",
  },
  {
    number: "02",
    title: "Development",
    description:
      "Fast, responsive and reliable websites built with modern technology.",
  },
  {
    number: "03",
    title: "Brand Identity",
    description:
      "Unique visual identities that tell your brand's story.",
  },
  {
    number: "04",
    title: "Digital Marketing",
    description:
      "Creative strategies to help your business reach more people.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="bg-[#EDEDE2] px-8 py-20 md:px-16 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#8B9565]">
          What We Do
        </p>

        <h2 className="mb-12 text-4xl font-bold text-[#344332] md:text-5xl">
          Our Services
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <div
              key={service.number}
              className="rounded-3xl border border-[#DCDCCB] bg-[#F7F5EF] p-7 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <p className="mb-8 text-sm font-semibold text-[#A3A878]">
                {service.number}
              </p>

              <h3 className="mb-4 text-xl font-bold text-[#344332]">
                {service.title}
              </h3>

              <p className="text-sm leading-7 text-[#74796D]">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
