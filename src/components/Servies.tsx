import ServiceRow from "./ServiceRow";

const services = [
  {
    category: "Office of multiple interest content",
    title: "Collaborative & partnership",
  },
  {
    category: "The hanger US Air force digital experimental",
    title: "We talk about our weight",
  },
  {
    category: "Delta faucet content, social, digital",
    title: "Piloting digital confidence",
  },
];

export default function Services() {
  return (
    <section className="relative py-20 sm:py-24 lg:py-32 px-6 overflow-hidden">
      <svg
        className="hidden lg:block absolute -top-45 -right-92 w-225 h-auto z-0 pointer-events-none"
        viewBox="0 0 1483 654"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M1488.65 134.467C1446.64 22.3687 1055.93 -89.3365 963 120.86C835.832 408.503 777.269 398.935 693.689 397.279C610.11 395.623 306.809 225.312 181.153 337.967C41.357 463.299 144.653 654.467 12.6534 618.727"
          stroke="#FF6D6D"
          strokeWidth="5"
        />
      </svg>
      <svg
        className="absolute top-30 sm:top-34 md:top-38 lg:top-48 left-4 sm:left-12 md:left-20 lg:left-40 w-24 sm:w-32 md:w-40 lg:w-48 h-auto z-0 pointer-events-none"
        viewBox="0 0 372 33"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M45.0339 1.5H336.4L0.0641632 15.9H371.064L183.066 31.5"
          stroke="#FFC250"
          strokeWidth="3"
        />
      </svg>
      <div className="relative z-10 max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 leading-tight mb-12 sm:mb-16 lg:mb-20">
          What we can offer you!
        </h2>

        <div className="border-t border-gray-300">
          {services.map((service, index) => (
            <ServiceRow
              key={index}
              category={service.category}
              title={service.title}
            />
          ))}
        </div>
      </div>
    </section>
  );
}