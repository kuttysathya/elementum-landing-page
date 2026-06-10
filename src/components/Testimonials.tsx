import TestimonialCard from "./TestimonialCard";

const avatars = [
  "https://randomuser.me/api/portraits/men/32.jpg",
  "https://randomuser.me/api/portraits/women/44.jpg",
  "https://randomuser.me/api/portraits/men/65.jpg",
  "https://randomuser.me/api/portraits/women/12.jpg",
  "https://randomuser.me/api/portraits/women/22.jpg",
  "https://randomuser.me/api/portraits/men/45.jpg",
  "https://randomuser.me/api/portraits/women/67.jpg",
  "https://randomuser.me/api/portraits/men/88.jpg",
];

const leftDesktopAvatars = [
  { i: 0, className: "w-24 h-24 rounded-full border-4 border-white shadow-lg" },
  { i: 1, className: "w-36 h-36 rounded-full border-4 border-white shadow-lg ml-20 mt-6" },
  { i: 2, className: "w-20 h-20 rounded-full border-4 border-white shadow-lg mt-8" },
  { i: 3, className: "w-20 h-20 rounded-full border-4 border-white shadow-lg ml-14 mt-6" },
];

const rightDesktopAvatars = [
  { i: 4, className: "w-14 h-14 rounded-full border-4 border-white shadow-lg mr-14" },
  { i: 5, className: "w-24 h-24 rounded-full border-4 border-white shadow-lg mt-8" },
  { i: 6, className: "w-16 h-16 rounded-full border-4 border-white shadow-lg mr-20 mt-6" },
  { i: 7, className: "w-38 h-38 rounded-full border-4 border-white shadow-lg mt-8" },
];

const mobileTopAvatars = [
  { i: 0, className: "absolute left-10 top-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-white shadow" },
  { i: 1, className: "absolute left-0 top-8 w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-white shadow" },
  { i: 2, className: "absolute left-20 top-8 w-9 h-9 sm:w-11 sm:h-11 rounded-full border-2 border-white shadow" },
];

const mobileBottomAvatars = [
  { i: 4, className: "absolute right-20 top-0 w-9 h-9 sm:w-11 sm:h-11 rounded-full border-2 border-white shadow" },
  { i: 5, className: "absolute right-0 top-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-white shadow" },
  { i: 3, className: "absolute right-10 top-8 w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-white shadow" },
];

export default function Testimonials() {
  return (
    <section className="relative py-24 lg:py-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto relative">
        {/* LEFT AVATARS - DESKTOP */}
        <div className="hidden lg:block absolute left-0 top-[58%] -translate-y-1/2">
          <div className="flex flex-col">
            {leftDesktopAvatars.map((a, idx) => (
              <img
                key={idx}
                src={avatars[a.i]}
                alt=""
                className={a.className}
              />
            ))}
          </div>
        </div>

        {/* CENTER CONTENT */}
        <div className="max-w-3xl mx-auto">
          {/* HEADING */}
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 leading-tight">
              <span className="relative inline-block">
                What
                <span className="absolute left-0 bottom-0 w-full px-16 py-6 bg-pink-100 rounded-full -z-10"></span>
              </span>{" "}
              our customer says
              <br />
              <span className="relative inline-block">
                About Us
                <svg
                  className="absolute left-1/2 -translate-x-1/2 top-full w-24 sm:w-32 md:w-40 lg:w-48 h-auto -z-10"
                  viewBox="0 0 372 33"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M45.0338 1.5H336.4L0.0641479 15.9H371.064L183.066 31.5"
                    stroke="#FFC250"
                    strokeWidth="3"
                  />
                </svg>
              </span>
            </h2>
          </div>

          {/* MOBILE TOP */}
          <div className="lg:hidden relative h-20 mb-4">
            {mobileTopAvatars.map((a, idx) => (
              <img
                key={idx}
                src={avatars[a.i]}
                alt=""
                className={a.className}
              />
            ))}
          </div>

          {/* CARD */}
          <TestimonialCard
            quote="Working with Elementum completely changed the way we approach digital transformation. Their strategic thinking and attention to detail helped us achieve measurable growth in a short time."
            name="Sarah Johnson"
            role="Marketing Director"
          />

          {/* MOBILE BOTTOM */}
          <div className="lg:hidden relative h-20 mt-4">
            {mobileBottomAvatars.map((a, idx) => (
              <img
                key={idx}
                src={avatars[a.i]}
                alt=""
                className={a.className}
              />
            ))}
          </div>
        </div>

        {/* RIGHT AVATARS - DESKTOP */}
        <div className="hidden lg:block absolute right-0 top-[58%] -translate-y-1/2">
          <div className="flex flex-col items-end">
            {rightDesktopAvatars.map((a, idx) => (
              <img
                key={idx}
                src={avatars[a.i]}
                alt=""
                className={a.className}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}