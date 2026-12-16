import {
  FiArrowUpRight,
  FiFacebook,
  FiInstagram,
  FiTwitter,
} from "react-icons/fi";
import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="bg-[#171717] text-white">
      <div className="max-w-8xl mx-auto px-8 md:px-16 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="text-3xl font-bold tracking-tight">
              Abode<span className="text-primary">.</span>
            </Link>

            <p className="text-neutral-400 leading-7 mt-5 max-w-xs">
              Discover a place to call home. Find properties that fit your
              lifestyle, budget, and next chapter.
            </p>

            <div className="flex items-center gap-5 mt-7">
              <a
                href="#"
                aria-label="Instagram"
                className="text-neutral-400 hover:text-white transition-colors"
              >
                <FiInstagram size={20} />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="text-neutral-400 hover:text-white transition-colors"
              >
                <FiFacebook size={20} />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="text-neutral-400 hover:text-white transition-colors"
              >
                <FiTwitter size={20} />
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-semibold text-lg mb-6">Explore</h3>
            <ul className="space-y-4 text-neutral-400">
              <li>
                <Link
                  to="/properties?listingType=BUY"
                  className="hover:text-white transition-colors"
                >
                  Buy a property
                </Link>
              </li>
              <li>
                <Link
                  to="/properties?listingType=RENT"
                  className="hover:text-white transition-colors"
                >
                  Rent a property
                </Link>
              </li>
              <li>
                <Link
                  to="/cities"
                  className="hover:text-white transition-colors"
                >
                  Popular locations
                </Link>
              </li>
              <li>
                <Link
                  to="/favorites"
                  className="hover:text-white transition-colors"
                >
                  Saved properties
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-lg mb-6">Company</h3>
            <ul className="space-y-4 text-neutral-400">
              <li>
                <Link
                  to="/about"
                  className="hover:text-white transition-colors"
                >
                  About Abode
                </Link>
              </li>
              <li>
                <Link
                  to="/agents"
                  className="hover:text-white transition-colors"
                >
                  Our agents
                </Link>
              </li>
              <li>
                <a
                  href="mailto:hello@abode.com"
                  className="hover:text-white transition-colors"
                >
                  Contact us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-6">Get in touch</h3>
            <p className="text-neutral-400 leading-7 mb-5">
              Have questions about finding your next home? We'd love to hear
              from you.
            </p>

            <a
              href="mailto:hello@abode.com"
              className="inline-flex items-center gap-2 text-white font-medium hover:text-primary transition-colors"
            >
              hello@abode.com
              <FiArrowUpRight size={18} />
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-neutral-800 flex flex-col md:flex-row justify-between items-center gap-5">
          <p className="text-sm text-neutral-500">
            © {new Date().getFullYear()} Abode. All rights reserved.
          </p>

          <div className="flex items-center gap-6 text-sm text-neutral-500">
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms of service
            </Link>
          </div>

          <p className="text-sm text-neutral-500">Made for better living.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
