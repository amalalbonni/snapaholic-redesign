
import { useEffect, useRef, useState } from "react";
import { Plus, Minus } from "lucide-react";

const questions = [
  {
    question: "Do you deliver across Lebanon?",
    answer:
      "Yes! We currently offer delivery across all areas of Lebanon, so you can enjoy your favorite beauty products wherever you are.",
  },
  {
    question: "How much is the delivery fee?",
    answer: "Our delivery fee is $5 across Lebanon.",
  },
  {
    question: "Are all your products authentic?",
    answer:
      "Absolutely! We are committed to providing authentic beauty products from trusted brands.",
  },
  {
    question: "Can I pay when I receive my order?",
    answer:
      "Yes! Cash on Delivery is available, allowing you to pay when your order arrives.",
  },
  {
    question: "How can I contact Beauty Support?",
    answer:
      "Our online support team is here to help you with your shopping and product-related questions.",
  },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(section);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  function toggleQuestion(index) {
    setOpenIndex((current) =>
      current === index ? null : index
    );
  }

  return (
    <section
      ref={sectionRef}
      className="bg-white px-4 py-16 sm:px-8 lg:px-12 lg:py-20"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-10 text-center">
          <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.25em] text-[#A77D91]">
            We're Here to Help
          </span>

          <h2 className="font-heading text-3xl leading-tight text-brand-navy sm:text-4xl lg:text-5xl">
            Frequently Asked
            <span className="ml-2 italic text-brand-yellow">
              Questions
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-text-muted sm:text-base">
            Find helpful answers to make your shopping experience easier.
          </p>

          <div className="mx-auto mt-6 h-[2px] w-14 rounded-full bg-brand-yellow" />
        </div>

        {/* FAQ Content */}
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">

          {/* Accordion - Enter from left */}
          <div
            className={`space-y-3 transform transition-all duration-[800ms] ease-out motion-reduce:transform-none motion-reduce:transition-none ${
              isVisible
                ? "translate-x-0 opacity-100"
                : "-translate-x-12 opacity-0"
            }`}
          >
            {questions.map((item, index) => {
              const isOpen = openIndex === index;
              const answerId = `faq-answer-${index}`;

              return (
                <div
                  key={item.question}
                  className={`overflow-hidden rounded-xl border transition-all duration-300 ${
                    isOpen
                      ? "border-[#D9C5D2] bg-[#FCF9FB] shadow-[0_8px_22px_rgba(7,40,53,0.07)]"
                      : "border-[#EAE4E8] bg-white shadow-[0_2px_8px_rgba(7,40,53,0.035)] hover:border-[#D9C5D2] hover:shadow-md"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleQuestion(index)}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                  >
                    <span className="text-sm font-semibold text-brand-navy sm:text-base">
                      {item.question}
                    </span>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen
                          ? "bg-brand-yellow text-brand-navy"
                          : "bg-[#E9E1E8] text-[#967087]"
                      }`}
                    >
                      {isOpen ? (
                        <Minus size={17} />
                      ) : (
                        <Plus size={17} />
                      )}
                    </span>
                  </button>

                  <div
                    id={answerId}
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm leading-7 text-text-muted sm:px-6">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Image - Enter from right */}
          <div
            className={`relative mx-auto w-full max-w-[560px] transform transition-all duration-[900ms] ease-out delay-150 motion-reduce:transform-none motion-reduce:transition-none motion-reduce:delay-0 ${
              isVisible
                ? "translate-x-0 opacity-100"
                : "translate-x-12 opacity-0"
            }`}
          >
            <div className="absolute -inset-3 -z-10 rounded-2xl bg-[#E9E1E8]/60 blur-xl" />

            <div className="overflow-hidden rounded-xl shadow-[0_4px_14px_rgba(7,40,53,0.06)] transition-all duration-500 ease-out hover:scale-[1.015] hover:shadow-[0_14px_30px_rgba(7,40,53,0.14)]">
              <img
                src="/images/faq-beauty.jpg"
                alt="Luxury beauty products in yellow and soft mauve tones"
                className="h-[420px] w-full object-cover object-center sm:h-[500px] lg:h-[430px]"
                loading="lazy"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default FAQ;
