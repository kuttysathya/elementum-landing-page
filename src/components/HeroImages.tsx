const images = [
  "https://randomuser.me/api/portraits/men/32.jpg",
  "https://randomuser.me/api/portraits/women/44.jpg",
  "https://randomuser.me/api/portraits/men/65.jpg",
  "https://randomuser.me/api/portraits/women/12.jpg",
  "https://randomuser.me/api/portraits/women/22.jpg",
  "https://randomuser.me/api/portraits/men/45.jpg",
  "https://randomuser.me/api/portraits/women/67.jpg",
  "https://randomuser.me/api/portraits/men/88.jpg",
];

export default function HeroImages() {
  return (
    <div className="mt-0 sm:mt-8 lg:mt-16 sm:mb-16 lg:mb-30 relative z-10">
      {/* Large screens */}
      <div className="hidden lg:flex flex-row justify-center items-center gap-28">
        <div className="flex justify-center -space-x-6">
          <img
            src={images[0]}
            alt=""
            className="w-32 h-32 rounded-full object-cover shadow-lg border-4 border-white -mt-10"
          />
          <img
            src={images[1]}
            alt=""
            className="w-32 h-32 rounded-full object-cover shadow-lg border-4 border-white"
          />
        </div>

        <div className="flex justify-center gap-8">
          <img
            src={images[2]}
            alt=""
            className="w-32 h-32 rounded-full object-cover shadow-lg border-4 border-white -mt-6"
          />
          <img
            src={images[3]}
            alt=""
            className="w-32 h-32 rounded-full object-cover shadow-lg border-4 border-white mt-6"
          />
        </div>

        <div className="flex justify-center -space-x-6">
          <img
            src={images[4]}
            alt=""
            className="w-32 h-32 rounded-full object-cover shadow-lg border-4 border-white"
          />
          <img
            src={images[5]}
            alt=""
            className="w-32 h-32 rounded-full object-cover shadow-lg border-4 border-white -mt-10"
          />
        </div>

        <div className="flex justify-center gap-8">
          <img
            src={images[6]}
            alt=""
            className="w-32 h-32 rounded-full object-cover shadow-lg border-4 border-white mt-4"
          />
          <img
            src={images[7]}
            alt=""
            className="w-32 h-32 rounded-full object-cover shadow-lg border-4 border-white -mt-4"
          />
        </div>
      </div>

      {/* Tablet */}
      <div className="hidden sm:flex lg:hidden flex-row justify-center items-center gap-8">
        {[images.slice(0, 4), images.slice(4, 8)].map((group, index) => (
          <div key={index} className="flex justify-center -space-x-6">
            {group.map((src) => (
              <img
                key={src}
                src={src}
                alt=""
                className="w-24 h-24 rounded-full object-cover shadow-lg border-4 border-white"
              />
            ))}
          </div>
        ))}
      </div>

      {/* Mobile */}
      <div className="sm:hidden mb-10 flex justify-center">
        <div className="relative flex -space-x-6">
          {/* show only few avatars */}
          {images.slice(0, 5).map((src) => (
            <img
              key={src}
              src={src}
              alt=""
              className="w-16 h-16 rounded-full object-cover shadow-lg border-2 border-white"
            />
          ))}

          {/* +N glass badge */}
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center 
                    backdrop-blur-md bg-white/30 border border-white/40 shadow-md"
          >
            <span className="text-xs font-semibold text-gray-800">+7</span>
          </div>
        </div>
      </div>
    </div>
  );
}