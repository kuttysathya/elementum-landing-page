export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-40 pb-32 px-6 text-center bg-white overflow-hidden"
    >
      <div className="relative z-10">
        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 leading-tight max-w-5xl mx-auto">
          The thinkers and <br />
          doers were changing <br />
          the <span>status quo</span> with
        </h1>

        {/* Sub-text */}
        <p className="mt-8 text-lg sm:text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto font-light">
          We are a team of strategists, designers, communicators, researchers.
          Together, we believe progress only happens when rules & play bring
          value.
        </p>
      </div>

      {/* Decorative shapes (behind text) */}
      <div className="absolute top-12 left-28 w-12 h-12 bg-blue-100 rounded-full z-0"></div>
      <div className="absolute bottom-10 -right-2 w-28 h-28 bg-blue-100 rounded-full z-0"></div>
      <div className="hidden md:block absolute top-20 md:top-60 right-110 w-44 h-20 bg-pink-100 rounded-full z-0"></div>
      <div className="absolute top-84 left-150 w-26 h-16 bg-green-100 rounded-full z-0"></div>
      {/* Bottom-left decorative squiggle */}
      <div className="absolute bottom-0 left-0 z-0 pointer-events-none">
        {/* BLACK LINE (base) */}
        <svg
          width="65"
          height="290"
          viewBox="0 0 84 355"
          fill="none"
          className="absolute left-14 bottom-4 hidden lg:block"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M3.99996 3.81927C36.9367 14.0704 103.271 45.1331 71.6979 87.3753C32.2314 140.178 4 121.61 4 157.005C4 192.4 57.006 192.4 57.006 267.833C57.006 328.179 15.427 351.389 4 350.809"
            stroke="#0E0E0E"
            strokeWidth="7"
          />
        </svg>

        {/* RED LINE (bigger offset = more space) */}
        <svg
          width="60"
          height="300"
          viewBox="0 0 73 366"
          fill="none"
          className="absolute left-0 bottom-0 hidden lg:block"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M-0.125563 3.81958C32.8912 14.0867 91.0122 45.1979 59.3623 87.5062C19.8 140.391 -8.5 121.794 -8.5 157.245C-8.5 192.696 44.6348 192.696 44.6348 268.246C44.6348 328.686 2.95478 362.393 -8.5 361.812"
            stroke="#FF7171"
            strokeWidth="7"
          />
        </svg>
      </div>
      {/* Zigzag decoration */}
      <svg
        className="absolute top-50 sm:top-52 md:top-55 left-1/2 -translate-x-1/2 w-32 sm:w-45 md:w-75 z-0 pointer-events-none"
        viewBox="0 0 595 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M72.1335 3H538.634L0.133545 27H594.134L293.134 53"
          stroke="#FFC250"
          strokeWidth="6"
        />
      </svg>
    </section>
  );
}