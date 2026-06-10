interface TestimonialCardProps {
  quote: string;
  name: string;
  role: string;
}

export default function TestimonialCard({
  quote,
  name,
  role,
}: TestimonialCardProps) {
  return (
    <div className="relative bg-green-50 rounded-4xl px-8 py-14 md:px-12 md:py-16 max-w-2xl mx-auto overflow-hidden">
      {/* Opening Quote */}
      <div className="absolute top-4 left-6 text-[120px] text-gray-300 leading-none font-serif">
        “
      </div>

      {/* Closing Quote */}
      <div className="absolute bottom-4 right-6 text-[120px] text-gray-300 leading-none font-serif rotate-180">
        “
      </div>

      <div className="relative z-10 px-12 md:px-16">
        <p className="text-base md:text-lg text-gray-700 leading-relaxed text-center">
          {quote}
        </p>

        <div className="mt-8 text-center">
          <h4 className="font-bold text-gray-900">{name}</h4>
          <p className="text-sm text-gray-500 mt-1">{role}</p>
        </div>
      </div>
    </div>
  );
}
