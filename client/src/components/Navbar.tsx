import { Link, useLocation } from "wouter";
import { useState } from "react";
import { Menu, X, HeartHandshake } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();

  const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/projects", label: "Projects" },
    { href: "/gallery", label: "Gallery" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 glass-nav transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white shadow-lg group-hover:bg-primary/90 transition-colors">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <span className="font-display font-bold text-xl md:text-2xl text-primary tracking-tight">APV Rwanda</span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className={`text-sm font-medium transition-colors hover:text-primary ${location === link.href ? "text-primary font-bold" : "text-muted-foreground"}`}>
                {link.label}
              </Link>
            ))}
            <Link href="/contact">
              <button className="px-5 py-2.5 rounded-full bg-secondary text-white font-semibold text-sm shadow-md hover:shadow-lg hover:bg-secondary/90 transition-all hover:-translate-y-0.5">
                Contact
              </button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-foreground p-2 focus:outline-none">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-t border-border"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {links.map((link) => (
                <Link key={link.href} href={link.href} onClick={() => setIsOpen(false)}>
                  <span className={`block px-3 py-3 text-base font-medium rounded-md hover:bg-primary/5 hover:text-primary ${location === link.href ? "text-primary bg-primary/5" : "text-muted-foreground"}`}>
                    {link.label}
                  </span>
                </Link>
              ))}
              <div className="pt-4">
                <Link href="/contact" onClick={() => setIsOpen(false)}>
                   <span className="block w-full text-center px-5 py-3 rounded-xl bg-secondary text-white font-bold shadow-md active:scale-95 transition-transform">
                    Contact
                  </span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
