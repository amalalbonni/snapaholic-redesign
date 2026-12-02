
const brands = [
  {
    name: "Rare Beauty",
    logo: "https://pub-700dbc3b32b34ebebe134ecdb35dfe01.r2.dev/67adb507e632f6cdce32ff44_6391fa862209d8bbd4753936_62b34dfe0247f414ac0d2174_Rare_252520Beauty.jpeg",
    link: "https://snapaholicshop.com/collections/vendors?q=RARE+BEAUTY",
  },
  {
    name: "M·A·C Cosmetics",
    logo: "https://images.squarespace-cdn.com/content/v1/6542a9de4181352daa440fe5/a4a5f3ae-ae86-4de8-9799-5f00f060f00b/mac%2Blogo.png",
    link: "https://snapaholicshop.com/collections/vendors?q=MAC+COSMETICS",
  },
  {
    name: "OLAPLEX",
    logo: "https://cdn.worldvectorlogo.com/logos/olaplex.svg",
    link: "https://snapaholicshop.com/collections/vendors?q=OLAPLEX",
  },
  {
    name: "Benefit Cosmetics",
    logo: "https://originalmakeupro.com/web/image/product.template.attribute.value/167/dr_image/Brand%3A%20Benefit?unique=f8c116b",
    link: "https://snapaholicshop.com/collections/vendors?q=BENEFIT+COSMETICS",
  },
  {
    name: "LANEIGE",
    logo: "https://www.kessence.ca/cdn/shop/collections/laneige1_747716e4-f26c-43b7-bcd1-b889ece31b9c.jpg?v=1742867291",
    link: "https://snapaholicshop.com/collections/vendors?q=LANEIGE",
  },
  {
    name: "MAYBELLINE NEW YORK",
    logo: "https://logos-world.net/wp-content/uploads/2020/12/Maybelline-Logo-2019-present.jpg",
    link: "https://snapaholicshop.com/collections/vendors?q=MAYBELLINE+NEW+YORK",
  },
];

function FeaturedBrands() {
  return (
    <section className="bg-[#FCFAFB] px-4 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">

      <div className="mx-auto max-w-[1200px]">

        {/* Heading */}
        <div className="mb-9 text-center sm:mb-11">

          <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.25em] text-[#A77D91]">
            Beauty Starts With the Best
          </span>

          <h2 className="font-heading text-3xl leading-tight text-brand-navy sm:text-4xl lg:text-5xl">
            Discover the Brands
            <span className="ml-2 italic text-brand-yellow">
              You Love
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-text-muted sm:mt-4 sm:text-base">
            Explore your favorite beauty brands and discover something you'll love.
          </p>

          <div className="mx-auto mt-6 h-[2px] w-14 rounded-full bg-brand-yellow" />

        </div>

        {/* Brands Grid */}
        <div className="mx-auto grid max-w-[900px] grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">

          {brands.map((brand) => (
            <a
              key={brand.name}
              href={brand.link}
              aria-label={`Explore ${brand.name}`}
              className="group flex min-h-[112px] flex-col items-center justify-center rounded-xl border border-[#EAE4E8] bg-white px-3 py-4 shadow-[0_3px_12px_rgba(7,40,53,0.05)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#D9C5D2] hover:bg-[#F6EFF4] hover:shadow-[0_12px_26px_rgba(7,40,53,0.12)] sm:min-h-[145px] sm:px-5 sm:py-6"
            >

               
      
     
{/* Brand Logo */}
<div className="flex h-[65px] w-full items-center justify-center sm:h-[85px]">

  {brand.name === "OLAPLEX" ? (
    <span className="font-sans text-[25px] font-semibold tracking-[0.12em] text-[#231F20] sm:text-[31px]">
      OLAPLEX
    </span>
  ) : (
    <img
      src={brand.logo}
      alt={`${brand.name} logo`}
      loading="lazy"
      className={`h-full w-full object-contain transition-transform duration-300 ${
        brand.name === "LANEIGE"
          ? "max-w-[280px] scale-[1.4] group-hover:scale-[1.5]"
          : "max-w-[175px] group-hover:scale-105"
      }`}
    />
  )}

</div>



              {/* Brand Name */}
              <span className="mt-2 text-center text-[11px] font-semibold tracking-wide text-brand-navy transition-colors duration-300 group-hover:text-[#967087] sm:mt-3 sm:text-sm">
                {brand.name}
              </span>

              {/* Yellow Hover Line */}
              <span className="mt-2 h-[2px] w-0 rounded-full bg-brand-yellow transition-all duration-300 group-hover:w-9" />

            </a>
          ))}

        </div>

        {/* View All */}
        <div className="mt-9 text-center sm:mt-11">

          <a
            href=" "
            className="group inline-flex items-center gap-3 rounded-full border border-brand-navy px-7 py-3 text-xs font-semibold text-brand-navy transition-all duration-300 hover:-translate-y-1 hover:border-[#A77D91] hover:bg-[#E9E1E8] hover:shadow-md sm:px-8 sm:py-3.5 sm:text-sm"
          >
            View All Brands

            <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>

        </div>

      </div>
    </section>
  );
}

export default FeaturedBrands;
