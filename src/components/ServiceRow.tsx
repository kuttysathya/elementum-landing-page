import { MoveRight } from "lucide-react";

interface ServiceRowProps {
  category: string;
  title: string;
}

export default function ServiceRow({ category, title }: ServiceRowProps) {
  return (
    <div className="group cursor-pointer border-b border-gray-300 py-6 sm:py-8 lg:py-10">

      <div className="flex flex-col sm:grid sm:grid-cols-4 sm:items-center gap-4 sm:gap-0">

        {/* Left */}
        <div>
          <p className="text-xs sm:text-sm text-gray-500 max-w-none sm:max-w-45">
            {category}
          </p>
        </div>

        {/* Center */}
        <div className="sm:col-span-2 text-left sm:text-center">
          <h3 className="text-xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-gray-900 leading-tight">
            {title}
          </h3>
        </div>

        {/* Right */}
        <div className="flex sm:justify-end justify-start">
          <MoveRight
            size={24}
            className="transition-transform duration-300 text-blue-700 group-hover:translate-x-2"
          />
        </div>

      </div>
    </div>
  );
}