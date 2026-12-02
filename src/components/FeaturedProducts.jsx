
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ShoppingBag } from "lucide-react";
import { products } from "../data/products";
import LovedProducts from "./LovedProducts";

const tabs = [
  { id: "picked", label: "Picked for You" },
  { id: "featured", label: "Featured Products" },
  { id: "trending", label: "Trending This Week" },
  { id: "loved", label: "Loved By Our Clients" },
];

function FeaturedProducts({
  selectedCategory,
  onClearCategory,
  onShowAllProducts,
  onAddToCart,
}) {
  const sliderRef = useRef(null);

  const dragRef = useRef({
    isDragging: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });

  const [activeTab, setActiveTab] = useState("picked");
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // تحديد المنتجات حسب التصنيف أو التبويبة.
  const activeProducts =
    selectedCategory === "all"
      ? products
      : selectedCategory
        ? products.filter(
            (product) => product.category === selectedCategory
          )
        : products.filter(
            (product) => product.tab === activeTab
          );

  // تكرار المنتجات لإنشاء حركة دائرية مستمرة.
  const sliderProducts = [
    ...activeProducts,
    ...activeProducts,
    ...activeProducts,
  ];

  // إعادة السلايدر إلى النسخة الوسطى عند تبديل المنتجات.
  useEffect(() => {
    setActiveSlide(0);

    if (activeTab === "loved" && !selectedCategory) return;

    const slider = sliderRef.current;

    if (!slider || activeProducts.length < 2) return;

    const frame = requestAnimationFrame(() => {
      const firstCard = slider.children[0];
      const middleCycleCard = slider.children[activeProducts.length];

      if (!firstCard || !middleCycleCard) return;

      slider.scrollLeft =
        middleCycleCard.offsetLeft - firstCard.offsetLeft;
    });

    return () => cancelAnimationFrame(frame);
  }, [activeTab, activeProducts.length, selectedCategory]);

  // التشغيل التلقائي.
  useEffect(() => {
    const slider = sliderRef.current;

    if (
      !slider ||
      (activeTab === "loved" && !selectedCategory) ||
      isPaused ||
      isDragging ||
      activeProducts.length < 2
    ) {
      return;
    }

    const interval = setInterval(() => {
      const firstCard = slider.children[0];

      if (!firstCard) return;

      const cardWidth = firstCard.getBoundingClientRect().width;

      slider.scrollBy({
        left: cardWidth + 18,
        behavior: "smooth",
      });
    }, 3200);

    return () => clearInterval(interval);
  }, [
    activeTab,
    activeProducts.length,
    isPaused,
    isDragging,
    selectedCategory,
  ]);

  // تحديث النقاط وإدارة الحركة الدائرية.
  function handleScroll() {
    const slider = sliderRef.current;
    const count = activeProducts.length;

    if (!slider || count < 2) return;

    const firstCard = slider.children[0];
    const middleCycleCard = slider.children[count];

    if (!firstCard || !middleCycleCard) return;

    const loopWidth =
      middleCycleCard.offsetLeft - firstCard.offsetLeft;

    if (loopWidth <= 0) return;

    if (slider.scrollLeft < loopWidth) {
      slider.scrollLeft += loopWidth;
    } else if (slider.scrollLeft >= loopWidth * 2) {
      slider.scrollLeft -= loopWidth;
    }

    const cardWidth = firstCard.getBoundingClientRect().width;
    const step = cardWidth + 18;

    const currentPosition = slider.scrollLeft - loopWidth;
    const nearestIndex = Math.round(currentPosition / step);

    const normalizedIndex =
      ((nearestIndex % count) + count) % count;

    setActiveSlide(normalizedIndex);
  }

  // الانتقال إلى نقطة معينة.
  function goToSlide(index) {
    const slider = sliderRef.current;

    if (!slider) return;

    const targetCard =
      slider.children[activeProducts.length + index];

    if (!targetCard) return;

    const sliderLeft = slider.getBoundingClientRect().left;
    const cardLeft = targetCard.getBoundingClientRect().left;

    slider.scrollTo({
      left: slider.scrollLeft + cardLeft - sliderLeft,
      behavior: "smooth",
    });
  }

  // تحريك السلايدر بالأسهم.
  function moveSlider(direction) {
    const slider = sliderRef.current;

    if (!slider) return;

    const firstCard = slider.children[0];

    if (!firstCard) return;

    const cardWidth = firstCard.getBoundingClientRect().width;

    slider.scrollBy({
      left: direction * (cardWidth + 18),
      behavior: "smooth",
    });
  }

  // تغيير التبويبة وإلغاء فلتر التصنيف.
  function handleTabChange(tab) {
    dragRef.current.isDragging = false;
    dragRef.current.moved = false;

    onClearCategory();

    setIsDragging(false);
    setIsPaused(false);
    setActiveTab(tab);
    setActiveSlide(0);
  }

  // عرض كل المنتجات.
  function handleShowAllProducts() {
    dragRef.current.isDragging = false;
    dragRef.current.moved = false;

    onShowAllProducts();

    setIsDragging(false);
    setIsPaused(false);
    setActiveTab("picked");
    setActiveSlide(0);
  }

  // بدء السحب بالماوس.
  function handlePointerDown(e) {
    if (e.pointerType !== "mouse" || e.button !== 0) return;

    const slider = sliderRef.current;

    if (!slider) return;

    dragRef.current = {
      isDragging: true,
      startX: e.clientX,
      startScrollLeft: slider.scrollLeft,
      moved: false,
    };

    setIsDragging(true);
    setIsPaused(true);

    slider.setPointerCapture(e.pointerId);
  }

  // تحريك المنتجات مع الماوس.
  function handlePointerMove(e) {
    const slider = sliderRef.current;
    const drag = dragRef.current;

    if (!slider || !drag.isDragging) return;

    const distance = e.clientX - drag.startX;

    if (Math.abs(distance) > 5) {
      drag.moved = true;
    }

    slider.scrollLeft = drag.startScrollLeft - distance;
  }

  // إنهاء السحب.
  function handlePointerUp() {
    if (!dragRef.current.isDragging) return;

    dragRef.current.isDragging = false;

    setIsDragging(false);
    setIsPaused(false);
  }

  // منع فتح المنتج عند السحب.
  function preventClickAfterDrag(e) {
    if (dragRef.current.moved) {
      e.preventDefault();
      e.stopPropagation();

      dragRef.current.moved = false;
    }
  }

  return (
    <section
      id="featured-products"
      className="overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1500px] px-4 sm:px-8 lg:px-12">

        {/* Section Heading */}
        <div className="mb-9 text-center sm:mb-12">
          <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#A77D91]">
            The Beauty Edit
          </span>

          <h2 className="font-heading text-3xl leading-tight text-brand-navy sm:text-4xl lg:text-5xl">
            Discover Your Beauty  <span className="ml-2 italic text-brand-yellow">Favorites</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#64747A] sm:text-base">
            Discover the beauty essentials everyone is talking about.
          </p>
        </div>

{/* Product Tabs */}
<div
  role="tablist"
  aria-label="Product collections"
  className="mb-9 flex w-full min-w-0 flex-nowrap items-center justify-start gap-2 overflow-x-auto overscroll-x-contain pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mb-10 sm:flex-wrap sm:justify-center sm:gap-3 sm:overflow-visible sm:pb-0"
>
  {/* All Products */}
  <button
    type="button"
    onClick={handleShowAllProducts}
    aria-pressed={selectedCategory === "all"}
    className={`relative w-auto shrink-0 whitespace-nowrap rounded-full border px-4 py-2.5 text-[11px] font-semibold transition-all duration-300 sm:px-6 sm:py-3 sm:text-sm ${
      selectedCategory === "all"
        ? "border-[#D9C5D2] bg-[#E9E1E8] text-brand-navy shadow-sm"
        : "border-[#E8E2E5] bg-white text-brand-navy hover:border-[#D9C5D2] hover:bg-[#F7F1F5]"
    }`}
  >
    All Products

    {selectedCategory === "all" && (
      <span className="absolute bottom-0 left-1/2 h-[2px] w-7 -translate-x-1/2 rounded-full bg-brand-yellow" />
    )}
  </button>

  {tabs.map((tab) => (
    <button
      key={tab.id}
      type="button"
      role="tab"
      aria-selected={activeTab === tab.id && !selectedCategory}
      onClick={() => handleTabChange(tab.id)}
      className={`relative w-auto shrink-0 whitespace-nowrap rounded-full border px-4 py-2.5 text-[11px] font-semibold transition-all duration-300 sm:px-6 sm:py-3 sm:text-sm ${
        activeTab === tab.id && !selectedCategory
          ? "border-[#D9C5D2] bg-[#E9E1E8] text-brand-navy shadow-sm"
          : "border-[#E8E2E5] bg-white text-brand-navy hover:border-[#D9C5D2] hover:bg-[#F7F1F5]"
      }`}
    >
      {tab.label}

      {activeTab === tab.id && !selectedCategory && (
        <span className="absolute bottom-0 left-1/2 h-[2px] w-7 -translate-x-1/2 rounded-full bg-brand-yellow" />
      )}
    </button>
  ))}
</div>

{/* Loved By Our Clients */}
{activeTab === "loved" && !selectedCategory ? (
  <LovedProducts onAddToCart={onAddToCart} />
) : (
  <>

            {/* Products Slider */}
            <div
              ref={sliderRef}
              onScroll={handleScroll}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onClickCapture={preventClickAfterDrag}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => {
                if (!dragRef.current.isDragging) {
                  setIsPaused(false);
                }
              }}
              onFocus={() => setIsPaused(true)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) {
                  setIsPaused(false);
                }
              }}
              className={`flex gap-[18px] overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
                isDragging
                  ? "cursor-grabbing scroll-auto select-none"
                  : "cursor-grab scroll-smooth"
              }`}
              style={{
                scrollSnapType: isDragging ? "none" : "x mandatory",
                touchAction: "pan-y",
              }}
            >
              {sliderProducts.map((product, index) => (
                <article
                   key={`${product.id}-${index}`}
                   draggable="false"
                   className="group w-full shrink-0 snap-start overflow-hidden rounded-xl border border-[#E8E2E5] bg-white shadow-[0_4px_14px_rgba(7,40,53,0.07)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#D9C5D2] hover:shadow-[0_12px_28px_rgba(7,40,53,0.13)] sm:w-[calc(50%_-_9px)] lg:w-[calc(33.333%_-_12px)] xl:w-[calc(25%_-_13.5px)]"
                 >
                  <div className="h-full p-3 sm:p-4">

                    {/* Product Image */}
                    <div className="relative overflow-hidden rounded-xl bg-[#FAF8F9]">
                      <div className="aspect-[4/4.5] overflow-hidden rounded-xl">
                        <img
                          src={product.image}
                          alt={product.name}
                          onError={() =>
                            console.error(
                              "Failed image:",
                              product.name,
                              product.image
                            )
                          }
                          draggable="false"
                          loading="lazy"
                          className="pointer-events-none h-full w-full rounded-xl border border-[#E8E2E5] object-contain p-3 transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>

                      {/* Category Badge */}
                      <span className="absolute left-3 top-3 z-10 rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-brand-navy shadow-sm">
                        {product.category}
                      </span>

                      {/* Sale Badge */}
                      {product.isOnSale && (
                        <span className="absolute right-3 top-3 z-10 rounded-full bg-[#C4301C] px-3 py-1.5 text-[10px] font-bold tracking-wider text-white shadow-md">
                          SALE
                        </span>
                      )}
                    </div>

                    {/* Product Details */}
                    <div className="px-1 pb-1 pt-4 text-center">
                      <h3 className="min-h-[44px] text-sm font-semibold leading-6 text-brand-navy transition-colors duration-300 group-hover:text-[#A77D91] sm:text-base">
                        {product.name}
                      </h3>

                      {/* Product Price */}
                      <div className="mt-2 flex items-center justify-center gap-2">
                        <span
                          className={`text-base font-bold ${
                            product.isOnSale
                              ? "text-[#C4301C]"
                              : "text-brand-navy"
                          }`}
                        >
                          {product.price}
                        </span>

                        {product.compareAtPrice && (
                          <del className="text-sm text-[#92999B]">
                            {product.compareAtPrice}
                          </del>
                        )}
                      </div>
                    <button
                     type="button"
                      onClick={() => onAddToCart(product)}
                     className="mt-3 sm:mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-brand-navy px-3 py-2 text-[10px] font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#FFE477] hover:text-brand-navy hover:shadow-[0_4px_12px_rgba(254,202,4,0.22)] active:translate-y-0 sm:gap-2 sm:px-4 sm:py-3 sm:text-xs"
                          >
                      <ShoppingBag size={14} />
                        Add to Cart
                       
                      </button>
                    </div>
                  </div>
               </article >
              ))}
            </div>

            {/* Centered Slider Controls */}
            <div className="mt-7 flex items-center justify-center gap-4 sm:mt-9 sm:gap-6">

              {/* Previous Arrow */}
              <button
                type="button"
                onClick={() => moveSlider(-1)}
                aria-label="Previous products"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E8E2E5] bg-white text-brand-navy shadow-sm transition-all duration-300 hover:-translate-x-1 hover:border-[#D9C5D2] hover:bg-[#E9E1E8] hover:shadow-md sm:h-11 sm:w-11"
              >
                <ArrowLeft size={18} strokeWidth={1.8} />
              </button>

              {/* Pagination Dots */}
              <div className="hidden sm:flex flex items-center justify-center gap-2.5">
                {activeProducts.map((product, index) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => goToSlide(index)}
                    aria-label={`Go to product ${index + 1}`}
                    aria-current={
                      activeSlide === index ? "true" : undefined
                    }
                    className={`rounded-full transition-all duration-300 ${
                      activeSlide === index
                        ? "h-2.5 w-7 bg-[#A77D91]"
                        : "h-2.5 w-2.5 bg-brand-yellow hover:bg-[#D9C5D2]"
                    }`}
                  />
                ))}
              </div>

              {/* Next Arrow */}
              <button
                type="button"
                onClick={() => moveSlider(1)}
                aria-label="Next products"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E8E2E5] bg-white text-brand-navy shadow-sm transition-all duration-300 hover:translate-x-1 hover:border-[#D9C5D2] hover:bg-[#E9E1E8] hover:shadow-md sm:h-11 sm:w-11"
              >
                <ArrowRight size={18} strokeWidth={1.8} />
              </button>

            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default FeaturedProducts;
