
import { useState } from "react";
import {
  Search,
  UserRound,
  ShoppingBag,
  Menu,
  X,
} from "lucide-react";

import { products, lovedProducts } from "../data/products";

// روابط القائمة الرئيسية داخل الصفحة الرئيسية
const navLinks = [
  { label: "Makeup", href: "#shop-by-category" },
  { label: "Skincare", href: "#shop-by-category" },
  { label: "Haircare", href: "#shop-by-category" },
  { label: "Fragrance", href: "#shop-by-category" },
  { label: "Brands", href: "#featured-brands" },
  {
    label: "SALE",
    href: "#featured-products",
    isSale: true,
  },
];

// دمج المنتجات وإزالة المكرر حسب الرابط
const searchableProducts = [
  ...new Map(
    [...products, ...lovedProducts].map((product) => [
      product.id,
      product,
    ])
  ).values(),
];

function Header({ cartCount, onCartClick }) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  // البحث ضمن منتجات المشروع فقط
  const searchResults = normalizedQuery
    ? searchableProducts
        .filter((product) => {
          const searchableText = [
            product.name,
            product.brand,
            product.category,
            product.shade,
          ]
            .filter(Boolean)
            .join(" ")
            .toLowerCase();

          return searchableText.includes(normalizedQuery);
        })
        .slice(0, 6)
    : [];

  // فتح وإغلاق البحث
  function toggleSearch() {
    setIsSearchOpen((current) => !current);
    setIsMenuOpen(false);
    setSearchQuery("");
  }

  // إغلاق البحث
  function closeSearch() {
    setIsSearchOpen(false);
    setSearchQuery("");
  }

  // إغلاق قائمة الموبايل
  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#E8E2E5] bg-white shadow-[0_2px_12px_rgba(7,40,53,0.04)]">

      {/* Main Header */}
      <div className="mx-auto flex max-w-[1700px] items-center justify-between px-4 py-3.5 sm:px-8 lg:px-12">

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => {
            setIsMenuOpen((current) => !current);
            setIsSearchOpen(false);
          }}
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-full text-brand-navy transition-all duration-300 hover:bg-[#E9E1E8] lg:hidden"
        >
          {isMenuOpen ? <X size={22} /> : <Menu size={23} />}
        </button>

        {/* Logo */}
        <a
          href="#home"
          className="flex shrink-0 items-center"
          aria-label="Snapaholic Home"
        >
          <img
            src="https://snapaholicshop.com/cdn/shop/files/logo-2.png?v=1780215827&width=360"
            alt="Snapaholic Shop"
            className="h-auto w-32 object-contain sm:w-40 lg:w-44"
          />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 lg:flex xl:gap-8">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={
                item.isSale
                  ? "rounded-full bg-[#C4301C]/10 px-3 py-1.5 text-sm font-bold tracking-wide text-[#C4301C] transition-all duration-300 hover:bg-[#C4301C] hover:text-white"
                  : "text-sm font-semibold text-brand-navy transition-colors duration-300 hover:text-[#A77D91]"
              }
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Header Actions */}
        <div className="flex items-center gap-1 sm:gap-2">

          {/* Search Button */}
          <button
            type="button"
            onClick={toggleSearch}
            aria-label={isSearchOpen ? "Close search" : "Open search"}
            aria-expanded={isSearchOpen}
            className={`flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300 ${
              isSearchOpen
                ? "bg-[#E9E1E8] text-[#967087]"
                : "text-brand-navy hover:bg-[#E9E1E8]"
            }`}
          >
            {isSearchOpen ? (
              <X size={21} />
            ) : (
              <Search size={21} />
            )}
          </button>

          {/* Account - Not connected yet */}
          <button
            type="button"
            disabled
            aria-label="Account coming soon"
            className="hidden h-10 w-10 items-center justify-center rounded-full text-brand-navy opacity-60 sm:flex"
          >
            <UserRound size={21} />
          </button>

          
      
      {/* Shopping Bag */}
<button
  type="button"
  onClick={onCartClick}
  aria-label={`Shopping bag with ${cartCount} items`}
  className="relative flex h-10 w-10 items-center justify-center rounded-full text-brand-navy transition-all duration-300 hover:bg-[#E9E1E8]"
>
  <ShoppingBag size={21} />

  <span className="absolute right-0.5 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-brand-yellow text-[9px] font-bold text-brand-navy">
    {cartCount}
  </span>
</button>
 </div>
      </div>
      {/* Local Search Panel */}
      <div
        className={`absolute left-0 right-0 top-full z-50 border-b border-[#E8E2E5] bg-white shadow-[0_12px_25px_rgba(7,40,53,0.08)] transition-all duration-300 ${
          isSearchOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <div className="mx-auto max-w-3xl px-4 py-5 sm:px-8">

          {/* Search Input */}
          <div className="flex items-center gap-3 rounded-xl border border-[#E8E2E5] bg-[#FCFAFB] p-2 transition-all duration-300 focus-within:border-[#B995AB] focus-within:shadow-[0_0_0_3px_rgba(233,225,232,0.65)]">

            <Search
              size={21}
              className="ml-2 shrink-0 text-[#A77D91]"
            />

            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  closeSearch();
                }
              }}
              placeholder="Search our products..."
              aria-label="Search our products"
              className="min-w-0 flex-1 bg-transparent py-2.5 text-sm text-brand-navy outline-none placeholder:text-[#9BA6A9]"
            />

            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#879397] transition hover:bg-[#E9E1E8] hover:text-brand-navy"
              >
                <X size={17} />
              </button>
            )}

          </div>

          {/* Search Results */}
          <div className="mt-4 max-h-[360px] overflow-y-auto">

            {!normalizedQuery ? (
              <p className="py-4 text-center text-xs text-[#879397]">
                Search by product name, brand, category or shade.
              </p>
            ) : searchResults.length > 0 ? (
              <div className="space-y-2">

                <p className="mb-3 text-xs font-semibold text-[#A77D91]">
                  {searchResults.length} matching result
                  {searchResults.length > 1 ? "s" : ""}
                </p>

                {searchResults.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={closeSearch}
                    className="group flex w-full items-center gap-4 rounded-xl border border-transparent p-2.5 text-left transition-all duration-300 hover:border-[#E9E1E8] hover:bg-[#F9F5F8]"
                  >

                    {/* Product Image */}
                    <div className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#E8E2E5] bg-white">
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        className="h-full w-full object-contain p-1"
                      />

                      {product.isOnSale && (
                        <span className="absolute bottom-0 left-0 right-0 bg-[#C4301C] py-0.5 text-center text-[8px] font-bold text-white">
                          SALE
                        </span>
                      )}
                    </div>

                    {/* Product Information */}
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-sm font-semibold text-brand-navy transition-colors group-hover:text-[#A77D91]">
                        {product.name}
                      </h3>

                      <p className="mt-1 truncate text-xs text-[#879397]">
                        {product.brand || product.category}
                        {product.shade ? ` · ${product.shade}` : ""}
                      </p>
                    </div>

                    {/* Product Price */}
                    <div className="flex shrink-0 flex-col items-end gap-1">
                      <span
                        className={`text-sm font-bold ${
                          product.isOnSale
                            ? "text-[#C4301C]"
                            : "text-brand-navy"
                        }`}
                      >
                        {product.price}
                      </span>

                      {product.compareAtPrice && (
                        <del className="text-[11px] text-[#92999B]">
                          {product.compareAtPrice}
                        </del>
                      )}
                    </div>

                  </button>
                ))}

              </div>
            ) : (
              <div className="py-8 text-center">
                <Search
                  size={28}
                  className="mx-auto mb-3 text-[#C9B6C2]"
                />

                <p className="text-sm font-semibold text-brand-navy">
                  No products found
                </p>

                <p className="mt-2 text-xs text-[#879397]">
                  Try another product name, brand or category.
                </p>
              </div>
            )}

          </div>

          <p className="mt-3 border-t border-[#F0EBEF] pt-3 text-center text-[10px] text-[#9BA6A9]">
            Showing products from our selected collections.
          </p>

        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav className="border-t border-[#E8E2E5] bg-white px-5 py-4 shadow-md lg:hidden">
          <div className="flex flex-col">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={closeMenu}
                className={`border-b border-[#F0EBEF] py-3.5 text-sm transition-colors duration-300 ${
                  item.isSale
                    ? "font-bold text-[#C4301C] hover:text-[#A12216]"
                    : "font-semibold text-brand-navy hover:text-[#A77D91]"
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}

    </header>
  );
}

export default Header;
