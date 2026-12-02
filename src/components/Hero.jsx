
function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#F8F1F5]">

      {/* Background image */}
      <div
        className="absolute inset-0 -z-10 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/hero-floral-bg.jpg')",
        }}
      />

      {/* Soft mauve overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#FFFDFB]/85 via-[#F8F1F5]/45 to-[#E9E1E8]/10" />

      <div className="mx-auto grid min-h-[650px] max-w-[1700px] items-center gap-8 px-5 py-14 sm:px-8 lg:min-h-[690px] lg:grid-cols-2 lg:px-16 lg:py-16">

        {/* Text Content */}
        <div className="max-w-xl hero-content-motion">
          <p className="mb-8 text-[11px] font-medium uppercase tracking-[0.04em] text-brand-navy">
            Welcome to <span className="text-brand-yellow">Snapaholicshop</span>
          </p>

          <h1 className="font-heading text-[44px] font-normal leading-[0.92] tracking-[-0.035em] text-[#171717] sm:text-[56px] lg:text-[68px]">
            Discover Beauty
            <br />
            You’ll <span className="italic text-brand-yellow">Love</span>
          </h1>

          <p className="mt-5 max-w-[470px] text-[16px] font-normal leading-[1.35] text-[#222222] sm:text-[18px]">
            Luxury skincare, makeup & fragrances
            <br className="hidden sm:block" />
            from the world’s most-loved brands.
          </p>

          <a
            href="#shop-by-category"
            className="mt-14 inline-flex items-center gap-3 bg-brand-yellow px-5 py-3 text-[11px] font-medium uppercase text-brand-navy transition-all duration-300 rounded-full hover:bg-[#E9E1E8]"
          >
            Shop Best Sellers
            <span aria-hidden="true">→</span>
          </a>
        </div>

        {/* Product Composition */}
        <div className="relative mx-auto h-[430px] w-full max-w-[570px] sm:h-[500px] lg:h-[550px]">

          {/* Soft decorative circle */}
          <div className="absolute left-1/2 top-1/2 h-[310px] w-[310px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-[#F5EAF0]/80 to-[#E9E1E8]/60 blur-[2px] sm:h-[390px] sm:w-[390px]" />

          {/* Miss Dior */}
          <div
            className="absolute left-[5%] top-[8%] z-20 h-[75%] w-[57%]  transition duration-500 hover:-translate-y-3"
          >
            <img
              src="https://snapaholicshop.com/cdn/shop/files/3floh46sjokl.jpg?v=1795856546&width=1946"
              alt="Christian Dior Miss Dior Blooming Bouquet"
               className="h-full w-full rounded-3xl  object-contain"
               
            />
          </div>

          {/* Dior Lip Maximizer */}
          <div
            className="absolute right-[0%] top-[3%] z-30 h-[48%] w-[42%] transition duration-500 hover:-translate-y-3"
              
          >
            <img
              src="https://snapaholicshop.com/cdn/shop/files/IMG_6481.jpg?v=1795782819&width=1946"
              alt="Christian Dior Addict Lip Maximizer"
              className=" h-full w-full rounded-3xl  object-contain"
            />
          </div>

          {/* Huda Beauty Easy Bake */}
          <div
            className="absolute bottom-[0%] right-[4%] z-30 h-[48%] w-[48%] translate-x-[-140px] transition duration-500 hover:-translate-y-3"
          >
            <img
              src="https://snapaholicshop.com/cdn/shop/files/huda-beauty-easy-bake-loose-baking-setting-powder__1_a3749cb1-0f7c-439e-82b7-52f15c101dcc.jpg?v=1793256705&width=1946"
              alt="Huda Beauty Easy Bake Loose Baking and Setting Powder"
              className="h-full w-full rounded-3xl  object-contain"
            />
          </div>

          {/* Editorial label */}
          <div className="absolute bottom-[7%] left-[0%] z-40 translate-x-[-35px] rounded-full border border-white/80 bg-white/80 px-4 py-2 text-[10px] font-semibold tracking-[0.16em] text-brand-navy shadow-sm backdrop-blur-md hidden md:block">
            <span className="mr-1 text-brand-yellow ">✦</span>
            THE BEAUTY EDIT
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
