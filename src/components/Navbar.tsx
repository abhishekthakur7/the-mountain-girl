import { motion, AnimatePresence } from "motion/react";
import { ShoppingBag, Mail, Menu, X, Trash2 } from "lucide-react";
import { useState, useEffect } from "react";

interface NavbarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export default function Navbar({ currentPage, onPageChange }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Our Story", id: "home" },
    { name: "Resin Art", id: "resin-art" },
    { name: "Bespoke Candles", id: "bespoke-candles" },
    { name: "Gallery", id: "gallery" },
    { name: "Custom Process", id: "custom-process" },
    { name: "Contact", id: "contact" },
  ];

  // Mock cart items
  const cartItems = [
    { id: 1, name: "The Monolith Candle", price: 48, quantity: 1 },
    { id: 2, name: "Coastal Ripple Candle", price: 42, quantity: 2 },
  ];

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-surface/80 backdrop-blur-xl shadow-sm py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="flex justify-between items-center px-8 md:px-16 max-w-screen-2xl mx-auto">
        <button
          onClick={() => onPageChange("home")}
          className="font-headline text-2xl tracking-tight text-primary cursor-pointer"
        >
          The Mountain Girl
        </button>

        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => onPageChange(link.id)}
              className={`font-headline italic text-lg transition-all duration-300 cursor-pointer ${
                currentPage === link.id
                  ? "text-primary border-b border-primary pb-1 font-bold"
                  : "text-on-surface-variant hover:text-primary"
              }`}
            >
              {link.name}
            </button>
          ))}
        </div>

        <div className="flex items-center space-x-6">
          <button
            onClick={() => setIsCartOpen(true)}
            className="text-primary hover:opacity-70 transition-opacity cursor-pointer relative"
          >
            <ShoppingBag size={20} strokeWidth={1.5} />
            <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
              {cartItems.length}
            </span>
          </button>
          <button
            onClick={() => onPageChange("contact")}
            className="text-primary hover:opacity-70 transition-opacity cursor-pointer"
          >
            <Mail size={20} strokeWidth={1.5} />
          </button>
          <button
            className="md:hidden text-primary cursor-pointer"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 w-full bg-surface shadow-xl p-8 space-y-6 flex flex-col items-center"
          >
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  onPageChange(link.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`font-headline italic text-xl ${
                  currentPage === link.id ? "text-primary font-bold" : "text-on-surface-variant"
                }`}
              >
                {link.name}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[60]"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-surface z-[70] shadow-2xl p-10 flex flex-col"
            >
              <div className="flex justify-between items-center mb-12">
                <h3 className="font-headline text-3xl italic text-primary">Your Collection</h3>
                <button onClick={() => setIsCartOpen(false)} className="text-primary cursor-pointer">
                  <X size={24} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-8 no-scrollbar">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-6 items-center">
                    <div className="w-20 h-24 bg-surface-container rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        className="w-full h-full object-cover sepia-glow"
                        src="https://picsum.photos/seed/candle/200/300"
                        alt={item.name}
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-headline text-xl italic text-primary mb-1">{item.name}</h4>
                      <p className="font-body text-sm text-on-surface-variant">Qty: {item.quantity}</p>
                      <p className="font-body text-sm text-primary font-semibold mt-1">${item.price}</p>
                    </div>
                    <button className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>

              <div className="mt-12 pt-8 border-t border-primary/10">
                <div className="flex justify-between items-center mb-8">
                  <span className="font-label text-xs uppercase tracking-widest text-on-surface-variant">Subtotal</span>
                  <span className="font-headline text-2xl italic text-primary">${subtotal}</span>
                </div>
                <button className="w-full py-5 bg-primary text-white rounded-full font-label text-sm uppercase tracking-widest hover:bg-primary-container transition-colors cursor-pointer">
                  Checkout
                </button>
                <p className="text-center mt-4 font-body text-xs text-on-surface-variant opacity-60">
                  Shipping and taxes calculated at checkout
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
