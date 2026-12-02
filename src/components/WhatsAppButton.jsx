
function WhatsAppButton() {
  const whatsappLink =
    "https://wa.me/96170950686?text=Hello%20Snapaholic%2C%20I%20need%20help%20with%20a%20product.";

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Snapaholic on WhatsApp"
      title="Chat with us"
      className="group fixed bottom-5 right-5 z-[60] flex h-14 w-14 items-center justify-center rounded-full border border-[#F2C000]/40 bg-brand-yellow text-brand-navy shadow-[0_5px_18px_rgba(254,202,4,0.30)] transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:bg-[#E9E1E8] hover:shadow-[0_10px_25px_rgba(167,125,145,0.30)] sm:bottom-7 sm:right-7 sm:h-16 sm:w-16"
    >
      <svg
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-7 w-7 sm:h-8 sm:w-8"
        aria-hidden="true"
      >
        <path
          d="M16 3.2C8.93 3.2 3.2 8.93 3.2 16c0 2.27.6 4.49 1.74 6.45L3.2 29l6.72-1.77A12.7 12.7 0 0 0 16 28.8c7.07 0 12.8-5.73 12.8-12.8S23.07 3.2 16 3.2Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M11.05 9.35c-.34-.76-.7-.78-1.03-.79h-.88c-.3 0-.8.12-1.22.58-.42.46-1.6 1.56-1.6 3.8s1.64 4.42 1.87 4.72c.23.3 3.18 5.1 7.86 6.94 3.9 1.54 4.7 1.23 5.55 1.15.85-.08 2.75-1.12 3.14-2.2.39-1.07.39-1.99.27-2.18-.12-.19-.43-.3-.9-.54l-3.04-1.5c-.42-.15-.73-.23-1.04.24-.31.47-1.2 1.5-1.47 1.8-.27.3-.54.34-1 .11-.46-.23-1.94-.72-3.7-2.29-1.37-1.22-2.3-2.73-2.57-3.2-.27-.46-.03-.71.2-.94.2-.2.46-.54.7-.81.23-.27.3-.46.46-.77.15-.31.08-.58-.04-.81l-1.56-3.31Z"
          fill="currentColor"
        />
      </svg>
    </a>
  );
}

export default WhatsAppButton;
