
import { useState } from "react";
import {
  ArrowUpRight,
  Heart,
  Sparkles,
  Mail,
  CheckCircle2,
} from "lucide-react";

const exploreLinks = [
  { label: "Shop by Category", href: "#shop-by-category" },
  { label: "Featured Products", href: "#featured-products" },
  { label: "Frequently Asked Questions", href: "#faq" },
];

const shoppingInfo = [
  "Authentic Beauty Products",
  "Delivery Across Lebanon",
  "Cash on Delivery",
];

function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(e) {
    e.preventDefault();
    if (!email.trim()) return;

    setSubscribed(true);
    setEmail("");
  }

  return (
    <footer className="relative overflow-hidden bg-[#072835] text-white">

      {/* Soft decorative background */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#E9E1E8]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 h-80 w-80 rounded-full bg-[#FECA04]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

        {/* Compact Newsletter */}
        <div className="relative isolate py-6">

          {/* Full-width Newsletter Background */}
          <div className="pointer-events-none absolute inset-y-0 left-1/2 z-0 w-screen -translate-x-1/2 border-y border-white/15 bg-gradient-to-r from-[#E9E1E8]/10 via-[#E9E1E8]/[0.07] to-[#FECA04]/[0.08]" />

          {/* Newsletter Content */}
          <div className="relative z-10 flex flex-col items-center justify-between gap-5 lg:flex-row">

            <div className="text-center lg:text-left">
              <h3 className="text-base font-semibold text-brand-yellow sm:text-lg">
                Stay in the Beauty Loop
              </h3>
              <p className="mt-1 text-xs leading-5 text-[#D7DDE0] sm:text-sm">
                Beauty news, new arrivals & exclusive offers.
              </p>
            </div>

            <form
              onSubmit={handleSubscribe}
              className="flex w-full max-w-md flex-col gap-2 min-[450px]:flex-row"
            >
              <div className="flex min-w-0 flex-1 items-center gap-2 rounded-full bg-white px-4 py-2.5">
                <Mail size={16} className="shrink-0 text-[#A77D91]" />

                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setSubscribed(false);
                  }}
                  placeholder="Your email address"
                  aria-label="Your email address"
                  className="w-full min-w-0 bg-transparent text-xs text-brand-navy outline-none placeholder:text-gray-400"
                />
              </div>

              <button
                type="submit"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-brand-yellow px-6 py-2.5 text-xs font-semibold text-brand-navy transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E9E1E8] hover:shadow-md"
              >
                Subscribe
                <ArrowUpRight size={15} />
              </button>
            </form>
          </div>

          {subscribed && (
            <p
              role="status"
              className="relative z-10 mt-3 flex items-center justify-center gap-2 text-xs text-[#E9E1E8]"
            >
              <CheckCircle2 size={15} />
              Thanks for your interest!
            </p>
          )}
        </div>

        {/* Main Footer */}
        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10 lg:py-20">

          {/* Brand */}
          <div className="lg:col-span-1">
            <a
              href="#home"
              className="flex shrink-0 items-center"
              aria-label="Snapaholic Home"
            >
              <img
                src="https://snapaholicshop.com/cdn/shop/files/logo-2.png?v=1780215827&width=360"
                alt="Snapaholic Shop"
                className="bg-amber-50 rounded-sm h-auto w-45 object-contain sm:w-44 lg:w-40"
              />
            </a>

            <p className="mt-5 max-w-xs text-sm leading-7 text-[#D7DDE0]">
              Your beauty, your way. Discover the products you love
              and make every beauty moment special.
            </p>

            <div className="mt-6 flex items-center gap-2 text-sm text-[#E9E1E8]">
              <Sparkles size={16} className="text-brand-yellow" />
              <span>Made for beauty lovers</span>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.16em] text-brand-yellow">
              Explore
            </h3>

            <ul className="space-y-4">
              {exploreLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-sm text-[#D7DDE0] transition-colors duration-300 hover:text-white"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight
                      size={14}
                      className="opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Shopping */}
          <div>
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.16em] text-brand-yellow">
              Shopping with Us
            </h3>

            <ul className="space-y-4">
              {shoppingInfo.map((item) => (
                <li
                  key={item}
                  className="text-sm leading-6 text-[#D7DDE0]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.16em] text-brand-yellow">
              Need Help?
            </h3>

            <p className="max-w-xs text-sm leading-7 text-[#D7DDE0]">
              Have questions about your beauty shopping experience?
              Visit our FAQ section for helpful answers.
            </p>

            <a
              href="#faq"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#E9E1E8]/40 px-5 py-3 text-xs font-semibold text-white transition-all duration-300 hover:border-brand-yellow hover:bg-brand-yellow hover:text-brand-navy"
            >
              Visit FAQ
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">

            <p className="text-xs leading-6 text-[#B9C6CA]">
              © {new Date().getFullYear()} Snapaholic. All rights reserved.
            </p>

            <p className="flex items-center gap-2 text-xs text-[#B9C6CA]">
              Made with
              <Heart
                size={13}
                className="fill-[#FECA04] text-[#FECA04]"
              />
              for beauty lovers
            </p>

          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
