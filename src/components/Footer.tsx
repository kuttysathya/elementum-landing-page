import NewsLetter from "./NewsLetter";

const footerLinks = [
  {
    title: "Company",
    items: ["Home", "Studio", "Service", "Blog"],
  },
  {
    title: "Terms & Policies",
    items: ["Privacy Policy", "Terms & Conditions", "Explore", "Accessibility"],
  },
  {
    title: "Follow Us",
    items: ["Instagram", "LinkedIn", "YouTube", "Twitter"],
  },
];

export default function Footer() {
  return (
    <footer className="bg-blue-50 pt-24 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Newsletter */}
        <NewsLetter />

        {/* Divider */}
        <div className="border-t border-gray-300 mt-20" />

        {/* Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 py-16 text-sm text-gray-700">

          {footerLinks.map((section, index) => (
            <div key={index}>
              <h3 className="font-semibold mb-4 text-gray-900">
                {section.title}
              </h3>

              <ul className="space-y-2">
                {section.items.map((item, i) => (
                  <li
                    key={i}
                    className="hover:text-black cursor-pointer transition"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact (kept separate because it's not a list) */}
          <div className="space-y-2">
            <h3 className="font-semibold mb-4 text-gray-900">Contact</h3>
            <p>1498 W Fulton St, Chicago</p>
            <p>(123) 456-7890</p>
            <p>info@elementum.com</p>
          </div>

        </div>

        {/* Copyright */}
        <div className="text-center text-xs text-gray-500 pb-6 pt-10">
          ©2023 Elementum. All rights reserved
        </div>

      </div>
    </footer>
  );
}