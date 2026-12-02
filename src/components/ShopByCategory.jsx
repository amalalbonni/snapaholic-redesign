
const categories = [
  {
    name: "Makeup",
    subtitle: "Express your beauty",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=900&q=85",
  },
  {
    name: "Skincare",
    subtitle: "Your skin, your ritual",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=900&q=85",
  },
  {
    name: "Haircare",
    subtitle: "Love every strand",
    image:
      "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=900&q=85",
  },
  {
    name: "Fragrance",
    subtitle: "Leave a lasting impression",
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?w=900&q=85",
  },
];

function ShopByCategory({ onSelectCategory }) {
  function handleCategoryClick(category) {
    onSelectCategory(category);

    document
      .getElementById("featured-products")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section
      id="shop-by-category"
      className="overflow-hidden bg-white px-5 py-16 sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-[1500px]">

        {/* Section Heading */}
        <div className="mb-9 text-center sm:mb-12">
          <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#A77D91]">
            Explore our collection
          </p>

          <h2 className="font-heading text-3xl font-normal tracking-tight text-[#171717] sm:text-4xl lg:text-5xl">
            Find Your Beauty{" "}
            <span className="italic text-brand-yellow">
              Essentials
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-[#68777B] sm:text-base">
            Discover your favorite beauty essentials,
            carefully selected to make every moment special.
          </p>
        </div>

        {/* Category Cards */}
        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:pb-0 lg:grid-cols-4 lg:gap-6">

          {categories.map((category) => (
            <button
              key={category.name}
              type="button"
              onClick={() => handleCategoryClick(category.name)}
              aria-label={`Explore ${category.name} products`}
              className="group relative block aspect-[3/4] w-[78%] shrink-0 snap-center overflow-hidden rounded-xl border border-[#E5DFDA] text-left sm:w-full"
            >
              <img
                src={category.image}
                alt={category.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#072835]/75 via-transparent to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100" />

              {/* Category Text */}
              <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
                <p className="mb-2 text-[10px] uppercase tracking-[0.16em] text-white/75">
                  Discover
                </p>

                <h3 className="font-heading text-2xl font-normal sm:text-3xl">
                  {category.name}
                </h3>

                <p className="mt-2 text-xs text-white/85">
                  {category.subtitle}
                </p>

                <span className="mt-4 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider transition-all duration-300 group-hover:gap-4">
                  Explore
                  <span aria-hidden="true">→</span>
                </span>
              </div>
            </button>
          ))}

        </div>
      </div>
    </section>
  );
}

export default ShopByCategory;
