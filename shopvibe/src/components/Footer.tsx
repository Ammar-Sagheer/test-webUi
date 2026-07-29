'use client';

export default function Footer() {
  return (
    <footer className="bg-[#14532D] text-white p-12 mt-16">
      <div className="max-w-7xl mx-auto">
        {/* Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div className="footer-section">
            <h3 className="font-rubik text-lg mb-4">About ShopVibe</h3>
            <ul className="space-y-3 list-none">
              <li>
                <a href="#about" className="text-gray-300 no-underline transition-colors duration-150 hover:text-white">
                  About Us
                </a>
              </li>
              <li>
                <a href="#careers" className="text-gray-300 no-underline transition-colors duration-150 hover:text-white">
                  Careers
                </a>
              </li>
              <li>
                <a href="#press" className="text-gray-300 no-underline transition-colors duration-150 hover:text-white">
                  Press
                </a>
              </li>
              <li>
                <a href="#blog" className="text-gray-300 no-underline transition-colors duration-150 hover:text-white">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="footer-section">
            <h3 className="font-rubik text-lg mb-4">Customer Service</h3>
            <ul className="space-y-3 list-none">
              <li>
                <a href="#contact" className="text-gray-300 no-underline transition-colors duration-150 hover:text-white">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#faq" className="text-gray-300 no-underline transition-colors duration-150 hover:text-white">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#returns" className="text-gray-300 no-underline transition-colors duration-150 hover:text-white">
                  Returns
                </a>
              </li>
              <li>
                <a href="#shipping" className="text-gray-300 no-underline transition-colors duration-150 hover:text-white">
                  Shipping Info
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="footer-section">
            <h3 className="font-rubik text-lg mb-4">Company</h3>
            <ul className="space-y-3 list-none">
              <li>
                <a href="#privacy" className="text-gray-300 no-underline transition-colors duration-150 hover:text-white">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#terms" className="text-gray-300 no-underline transition-colors duration-150 hover:text-white">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#security" className="text-gray-300 no-underline transition-colors duration-150 hover:text-white">
                  Security
                </a>
              </li>
              <li>
                <a href="#sitemap" className="text-gray-300 no-underline transition-colors duration-150 hover:text-white">
                  Sitemap
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div className="footer-section">
            <h3 className="font-rubik text-lg mb-4">Follow Us</h3>
            <ul className="space-y-3 list-none">
              <li>
                <a href="#facebook" className="text-gray-300 no-underline transition-colors duration-150 hover:text-white">
                  Facebook
                </a>
              </li>
              <li>
                <a href="#twitter" className="text-gray-300 no-underline transition-colors duration-150 hover:text-white">
                  Twitter
                </a>
              </li>
              <li>
                <a href="#instagram" className="text-gray-300 no-underline transition-colors duration-150 hover:text-white">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#linkedin" className="text-gray-300 no-underline transition-colors duration-150 hover:text-white">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-gray-400 border-opacity-20 pt-8 text-center text-gray-400">
          <p>&copy; 2024 ShopVibe. All rights reserved. Built with Next.js and UI/UX Pro Max skill.</p>
        </div>
      </div>
    </footer>
  );
}
