
import { useState } from "react";

import AnnouncementBar from "./components/AnnouncementBar";
import Header from "./components/Header";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import ShopByCategory from "./components/ShopByCategory";
import FeaturedProducts from "./components/FeaturedProducts";
import BeautyStatement from "./components/BeautyStatement";
import FeaturedBrands from "./components/FeaturedBrands";
import FAQ from "./components/FAQ";
import WhatsAppButton from "./components/WhatsAppButton";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";

function App() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // إضافة منتج إلى السلة
  function handleAddToCart(product) {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...currentItems, { ...product, quantity: 1 }];
    });
  }

  // تعديل كمية المنتج
  function handleUpdateQuantity(productId, newQuantity) {
    if (newQuantity < 1) return;

    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  }

  // حذف منتج من السلة
  function handleRemoveFromCart(productId) {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.id !== productId)
    );
  }

  // حساب عدد القطع في السلة
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <>
      <AnnouncementBar />

      <Header
        cartCount={cartCount}
        onCartClick={() => setIsCartOpen(true)}
      />

      <Hero />

      <TrustBar />

      <ShopByCategory onSelectCategory={setSelectedCategory} />

      <FeaturedProducts
        selectedCategory={selectedCategory}
        onClearCategory={() => setSelectedCategory(null)}
        onShowAllProducts={() => setSelectedCategory("all")}
        onAddToCart={handleAddToCart}
      />

      <BeautyStatement />

      <FeaturedBrands />

      <FAQ />

      <Footer />

      <WhatsAppButton />

      {/* Shopping Cart */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
      />
    </>
  );
}

export default App;
