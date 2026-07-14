import Link from "next/link";
import { FaFacebook, FaTwitter, FaInstagram, FaGithub } from "react-icons/fa";
import { PiCpuBold } from "react-icons/pi";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-slate-950 pt-16 pb-12 mt-auto">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-10">
        {/* category section */}
        <div className="space-y-4">
          <h3 className="text-white font-semibold text-sm uppercase tracking-wider">
            Shop Gadgets
          </h3>
          <ul className="space-y-2 text-slate-400 text-sm">
            <li>
              <Link
                href="/products?category=smartphones"
                className="hover:text-blue-500 transition-colors"
              >
                Smartphones & Tablets
              </Link>
            </li>
            <li>
              <Link
                href="/products?category=laptops"
                className="hover:text-blue-500 transition-colors"
              >
                Laptops & Desktops
              </Link>
            </li>
            <li>
              <Link
                href="/products?category=audio"
                className="hover:text-blue-500 transition-colors"
              >
                Audio & Headphones
              </Link>
            </li>
            <li>
              <Link
                href="/products?category=wearables"
                className="hover:text-blue-500 transition-colors"
              >
                Smartwatches & Wearables
              </Link>
            </li>
          </ul>
        </div>

        {/*company info*/}
        <div className="space-y-4">
          <h3 className="text-white font-semibold text-sm uppercase tracking-wider">
            Company
          </h3>
          <ul className="space-y-2 text-slate-400 text-sm">
            <li>
              <Link
                href="/about"
                className="hover:text-blue-500 transition-colors"
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                href="/careers"
                className="hover:text-blue-500 transition-colors"
              >
                Careers
              </Link>
            </li>
            <li>
              <Link
                href="/privacy"
                className="hover:text-blue-500 transition-colors"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                href="/terms"
                className="hover:text-blue-500 transition-colors"
              >
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>

        {/* social media */}
        <div className="space-y-4 sm:col-span-1 md:col-span-2 flex flex-col md:items-end md:text-right">
          <div className="w-full flex flex-col md:items-end gap-3">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="w-8 h-8 bg-linear-to-r from-blue-500 via-indigo-600 to-purple-700 rounded-lg flex items-center justify-center font-bold text-lg shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                <PiCpuBold size="20px" color="white" />
              </div>
              <span className="font-semibold text-2xl text-white tracking-wider">
                GadgetLoop
              </span>
            </Link>

            <p className="text-slate-400 text-sm leading-relaxed max-w-sm md:ml-auto">
              Your ultimate premium digital marketplace for next-gen smart
              devices, gaming gear, and tech accessories directly from top
              global brands.
            </p>
          </div>

          <div className="flex gap-4 text-slate-400 pt-2">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-500 transition-colors"
            >
              <FaFacebook size={18} />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition-colors"
            >
              <FaTwitter size={18} />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-pink-500 transition-colors"
            >
              <FaInstagram size={18} />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              <FaGithub size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* copy right*/}
      <div className="max-w-7xl mx-auto px-6 border-t border-white/5 mt-12 pt-8 text-center text-slate-500 text-xs">
        <p>
          &copy; {new Date().getFullYear()} GadgetLoop Inc. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
