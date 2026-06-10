interface SectionProps {
  title: string;
  description: string;
  linkText: string;
  linkHref: string;
  imageSrc?: string;
  reverse?: boolean;
}

export default function InfoSection({
  title,
  description,
  linkText,
  linkHref,
  imageSrc,
  reverse = false,
}: SectionProps) {
  return (
    <section
      className={`relative px-6 py-12 sm:py-16 lg:py-20 ${
        imageSrc ? "bg-white" : "bg-gray-50"
      }`}
    >
      <div
        className={`relative max-w-7xl mx-auto flex flex-col ${
          reverse ? "lg:flex-row-reverse" : "lg:flex-row"
        } items-center gap-16 md:gap-24`}
      >
        {imageSrc && !reverse && (
          <div className="hidden lg:block absolute left-1/2 top-4 -translate-x-1/2 -translate-y-1/2 w-30 h-30 bg-red-600 opacity-60 blur-[80px] rounded-full pointer-events-none" />
        )}

        {/* Text */}
        <div className="relative z-10 flex-1 text-center lg:text-left">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 leading-tight">
            {title}
          </h2>
          {/* Zigzag decoration - ONLY for first (non-reverse) section */}
          {!reverse && (
            <div className="relative w-full h-0 -z-10">
              <svg
                className="absolute left-12 translate-x-[-20%] -top-10 sm:-top-1 md:-top-16 lg:-top-18 w-32 sm:w-35 md:w-54 z-0 pointer-events-none"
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
            </div>
          )}
          {reverse && (
            <div className="relative w-full h-0 -z-10">
              <svg
                className="absolute right-12 translate-x-[-20%] -top-10 sm:-top-1 md:-top-16 lg:-top-18 w-32 sm:w-35 md:w-54 z-0 pointer-events-none"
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
            </div>
          )}
          <p className="mt-6 text-base sm:text-lg lg:text-xl text-gray-600 leading-relaxed">
            {description}
          </p>
          <a
            href={linkHref}
            className="mt-8 inline-block text-blue-600 hover:text-blue-800 font-medium transition-colors"
          >
            {linkText} →
          </a>
        </div>

        {/* Image (optional) */}
        {imageSrc && (
          <div className="flex-1 flex justify-center relative z-20">
            {!reverse && (
              <div className="hidden lg:block absolute top-10 right-28 w-20 h-20 bg-red-400 opacity-80 rotate-18 blur-[0px] z-0 pointer-events-none" />
            )}
            {reverse && (
              <svg
                className="hidden lg:block absolute left-28 top-2 w-28 h-auto z-0 pointer-events-none"
                viewBox="0 0 238 201"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M118.645 0L237.291 200.25H0L118.645 0Z"
                  fill="#FF7171"
                />
              </svg>
            )}
            {reverse && (
              <svg
                className="hidden lg:block absolute right-30 bottom-0 w-28 h-auto z-20 pointer-events-none"
                viewBox="0 0 238 201"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M118.645 0L237.291 200.25H0L118.645 0Z"
                  fill="#FF7171"
                />
              </svg>
            )}

            <img
              src={imageSrc}
              alt={title}
              className="relative z-10 w-56 h-56 sm:w-64 sm:h-64 lg:w-78 lg:h-78 rounded-full shadow-lg object-cover object-center"
            />
          </div>
        )}
      </div>
    </section>
  );
}