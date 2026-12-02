
import {
  Sparkles,
  Heart,
  Gem,
  Gift,
} from "lucide-react";

const benefits = [
  {
    title: "Beauty Essentials",
    description: "Your everyday beauty favorites",
    Icon: Sparkles,
  },
  {
    title: "Customer Favorites",
    description: "Discover beauty bestsellers",
    Icon: Heart,
  },
  {
    title: "Top Beauty Brands",
    description: "Explore your favorite brands",
    Icon: Gem,
  },
  {
    title: "Perfect Beauty Finds",
    description: "Something special for every day",
    Icon: Gift,
  },
];

function BeautyStatement() {
  return (
    <section className="relative isolate flex min-h-[420px] items-center justify-center overflow-hidden px-5 py-20 sm:min-h-[470px] lg:min-h-[500px]">

      {/* Background Image */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/12345.jpg')",
        }}
      />

      {/* Mauve Overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#E9E1E8]/85 via-[#E9E1E8]/70 to-[#E9E1E8]/80" />

      {/* Main Content */}
      <div className="mx-auto w-full max-w-5xl text-center hero-content-motion">

        {/* Small Label */}
        <span className="mb-6 block text-xs font-semibold uppercase tracking-[0.3em] text-brand-navy/70 sm:text-sm">
          A Moment Just For You
        </span>

        {/* Heading */}
        <h2 className="font-heading text-4xl leading-[1.25] text-brand-navy sm:text-5xl lg:text-6xl">
          Take the time you deserve,
          <span className="mt-2 block italic text-brand-yellow">
            and let beauty shine within you.
          </span>
        </h2>

        {/* Yellow Divider */}
        <div className="mx-auto mt-8 h-[2px] w-16 rounded-full bg-brand-yellow" />

        {/* Beauty Highlights */}
        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">

          {benefits.map(({ title, description, Icon }) => (
            <div
              key={title}
              className="group flex min-h-[130px] flex-col items-center justify-center gap-3 rounded-xl border border-white/70 bg-white/40 px-3 py-5 shadow-[0_3px_12px_rgba(7,40,53,0.06)] backdrop-blur-sm transition-all duration-300 ease-out hover:-translate-y-2 hover:border-[#D9C5D2] hover:bg-[#E9E1E8]/90 hover:shadow-[0_12px_25px_rgba(7,40,53,0.14)]"
            >

              {/* Icon */}
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FECA04]/25 text-brand-navy transition-all duration-300 group-hover:scale-110 group-hover:bg-[#FECA04] group-hover:text-[#072835]">
                <Icon size={22} strokeWidth={1.7} />
              </div>

              {/* Benefit Title */}
              <span className="text-xs font-semibold leading-5 text-brand-navy transition-colors duration-300 group-hover:text-[#8F687D] sm:text-sm">
                {title}
              </span>

              {/* Description */}
              <p className="text-[10px] leading-4 text-text-muted sm:text-xs">
                {description}
              </p>

              {/* Yellow Hover Accent */}
              <span className="h-[2px] w-5 rounded-full bg-brand-yellow transition-all duration-300 group-hover:w-10" />

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default BeautyStatement;
