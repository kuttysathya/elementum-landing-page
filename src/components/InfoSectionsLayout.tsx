import InfoSection from "./InfoSection";

export default function SectionsLayout() {
  return (
    <>
      <InfoSection
        title="Tomorrow should be better than today"
        description="..."
        linkText="Read more"
        linkHref="#"
        imageSrc="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
      />

      {/* Connector */}
      <div className="hidden lg:flex justify-center relative h-0 z-10">
        <svg
          className="absolute -top-50 right-0 w-300 pointer-events-none z-0"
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
      </div>

      <InfoSection
        title="See how we can help you progress"
        description="..."
        linkText="Read more"
        linkHref="#"
        imageSrc="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=80"
        reverse
      />
    </>
  );
}