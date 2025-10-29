import { IoLogoGooglePlaystore } from "react-icons/io5";
import { RiAppleFill } from "react-icons/ri";

const Footer = () => {
  return (
    <footer className="bg-transparent text-gray-700 mt-12">
      {/* Top Section: Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-20 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
        
        {/* Column 1 */}
        <div className="flex flex-col space-y-2">
          <h3 className="text-gray-900 font-semibold mb-3">NEWS CATEGORIES</h3>
          {[
            "World",
            "Business",
            "Technology",
            "Science",
            "Health",
            "Sports",
            "Entertainment",
          ].map((link) => (
            <a
              key={link}
              href="#"
              className="hover:text-gray-900 transition-colors duration-200"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Column 2 */}
        <div className="flex flex-col space-y-2">
          <h3 className="text-gray-900 font-semibold mb-3">QUICK LINKS</h3>
          {[
            "About Us",
            "Contact Us",
            "Advertise With Us",
            "Privacy Policy",
            "Terms of Service",
            "Editorial Guidelines",
            "Careers",
          ].map((link) => (
            <a
              key={link}
              href="#"
              className="hover:text-gray-900 transition-colors duration-200"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Column 3 */}
        <div className="flex flex-col space-y-2">
          <h3 className="text-gray-900 font-semibold mb-3">FOLLOW US</h3>
          <a href="#" className="hover:text-gray-900 transition-colors duration-200">
            Facebook
          </a>
          <a href="#" className="hover:text-gray-900 transition-colors duration-200">
            Twitter
          </a>
          <a href="#" className="hover:text-gray-900 transition-colors duration-200">
            Instagram
          </a>
          <a href="#" className="hover:text-gray-900 transition-colors duration-200">
            LinkedIn
          </a>

          <div className="mt-4 flex space-x-3">
            <RiAppleFill className="h-8 w-auto"/>
            <IoLogoGooglePlaystore className="h-8 w-auto" />
          </div>
        </div>
      </div>

      {/* Divider */}
      <hr className="border-gray-300" />

      {/* Bottom Copyright */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-20 py-4 text-xs text-gray-500 text-center">
        © {new Date().getFullYear()} World Around. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
