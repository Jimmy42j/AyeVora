import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import Home from './pages/Home';
import Shop from './pages/Shop';
import { ProductProvider } from './contexts/ProductContext';
import { cartService } from './services/api';

function App() {
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Load cart count
    const cart = cartService.loadCart();
    setCartCount(cart.itemCount || 0);

    // Check if user is logged in (you can implement proper auth later)
    const userLoggedIn = localStorage.getItem('user_logged_in') === 'true';
    setIsLoggedIn(userLoggedIn);

    // Load wishlist count
    const wishlist = localStorage.getItem('wishlist');
    const wishlistItems = wishlist ? JSON.parse(wishlist) : [];
    setWishlistCount(wishlistItems.length);
  }, []);

  const toggleChatbot = () => {
    setIsChatbotOpen(!isChatbotOpen);
  };

  return (
    <ProductProvider>
      <Router>
        <div className="min-h-screen bg-white">
          <Navigation
            cartCount={cartCount}
            wishlistCount={wishlistCount}
            isLoggedIn={isLoggedIn}
          />
          
          <main className="pt-16">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/shop/:category" element={<Shop />} />
            </Routes>
          </main>

          <Footer />

          <Chatbot
            isOpen={isChatbotOpen}
            onToggle={toggleChatbot}
          />
        </div>
      </Router>
    </ProductProvider>
  );
}

export default App;
