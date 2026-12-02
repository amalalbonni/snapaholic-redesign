
import {
  ShieldCheck,
  Truck,
  Banknote,
  Headset,
} from "lucide-react";

const benefits = [
  {
    icon: ShieldCheck,
    title: "100% Authentic",
    description: "Genuine beauty products",
  },
  {
    icon: Truck,
    title: "$5 Delivery",
    description: "Across Lebanon",
  },
  {
    icon: Banknote,
    title: "Cash on Delivery",
    description: "Pay when you receive",
  },
  {
    icon: Headset,
    title: "Customer Support",
    description: "We're here to help",
  },
];

function TrustBar() {
  return (
    <section className="relative overflow-hidden border-y border-[#E9E1E8] bg-gradient-to-r from-white via-[#FAF7F9] to-white">
      <div className="mx-auto grid max-w-[1500px] grid-cols-2 gap-x-3 gap-y-6 px-3 py-7 min-[480px]:gap-x-5 min-[480px]:px-5 sm:gap-x-8 sm:px-8 sm:py-8 lg:grid-cols-4 lg:gap-6 lg:px-12 lg:py-9">

        {benefits.map((benefit) => {
          const Icon = benefit.icon;

          return (
            <div
              key={benefit.title}
              className="flex min-w-0 items-center justify-center gap-2 min-[480px]:gap-3"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-brand-yellow transition-colors duration-300 hover:bg-[#E9E1E8]/60 sm:h-11 sm:w-11">
                <Icon
                  size={20}
                  strokeWidth={1.5}
                  className="sm:h-[22px] sm:w-[22px]"
                />
              </div>

              <div className="min-w-0">
                <h3 className="text-[11px] font-semibold leading-snug text-brand-navy min-[480px]:text-xs sm:text-sm">
                  {benefit.title}
                </h3>

                <p className="mt-1 text-[10px] leading-snug text-[#68777B] min-[480px]:text-[11px] sm:text-xs">
                  {benefit.description}
                </p>
              </div>
            </div>
          );
        })}

      </div>
    </section>
  );
}

export default TrustBar;
