
import { Heart, Sparkles, ShoppingBag } from "lucide-react";
import { lovedProducts } from "../data/products";

function LovedProducts({ onAddToCart }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
      {lovedProducts.map((product) => (
        <article
          key={product.shade}
          className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#E9E1E8] bg-white p-2.5 shadow-[0_4px_14px_rgba(7,40,53,0.06)] transition-all duration-300 ease-out hover:-translate-y-2 hover:border-[#D9C5D2] hover:shadow-[0_14px_30px_rgba(7,40,53,0.13)] sm:p-4"
        >
          {/* Product Image Area */}
          <div className="relative flex h-[155px] items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#F5ECF2] via-white to-[#FFF9E5] sm:h-[220px]">
            <Heart
              size={145}
              strokeWidth={0.7}
              className="absolute text-[#E9E1E8]/80 fill-[#E9E1E8]/30 transition-all duration-500 group-hover:scale-110 group-hover:fill-[#FECA04]/25 group-hover:text-[#D9C3D0]"
            />

            <Sparkles
              size={19}
              className="absolute left-4 top-5 text-[#C4A000] opacity-60 transition-all duration-500 group-hover:scale-125 group-hover:rotate-12 group-hover:opacity-100"
            />

            {/* Heart Badge */}
            <div className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/80 bg-white/80 shadow-sm backdrop-blur-sm">
              <Heart
                size={18}
                className="loved-heart fill-[#E9E1E8] text-[#A77D91] transition-colors duration-300 group-hover:fill-[#FECA04] group-hover:text-[#A77D91]"
              />
            </div>

            {/* Product Image */}
            <img
              src={product.image}
              alt={`Huda Beauty ${product.name} - ${product.shade}`}
              loading="lazy"
              className="relative z-10 h-[140px] w-full object-contain mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-110 sm:h-[195px]"
            />
          </div>

          {/* Product Info */}
          <div className="flex flex-1 flex-col items-center px-1 pb-1 pt-4 text-center sm:px-2">
            <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#A77D91] sm:text-[10px]">
              Huda Beauty
            </span>

            <h3 className="mt-2 line-clamp-2 min-h-[38px] text-xs font-semibold leading-5 text-brand-navy sm:min-h-[44px] sm:text-sm">
              {product.name}
            </h3>

            <p className="mt-1 text-[11px] text-text-muted sm:text-xs">
              {product.shade}
            </p>

            <div className="mt-auto flex items-center justify-between gap-2 pt-4">
              <span className="text-sm font-bold text-brand-navy sm:text-base">
                {product.price}
              </span>
            </div>  
              {/* Add to Bag */}
             
         <button
              type="button"
              onClick={() =>
                  onAddToCart({
                 ...product,
                   id: product.id ?? `loved-${product.shade}`,
                })
                    }
                 className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-navy px-3 py-2.5 text-[10px] font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#FFE477] hover:text-brand-navy hover:shadow-[0_4px_12px_rgba(254,202,4,0.22)] active:translate-y-0 sm:mt-4 sm:py-3 sm:text-xs"
                      >
            <ShoppingBag size={14} />
            Add to Cart
          </button>
            
          </div>

          {/* Yellow Bottom Accent */}
          <span className="absolute bottom-0 left-1/2 h-[3px] w-0 -translate-x-1/2 rounded-full bg-brand-yellow transition-all duration-300 group-hover:w-2/3" />
        </article>
      ))}
    </div>
  );
}

export default LovedProducts;
