import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "Home", id: "hero" },
  { label: "Funcionalidades", id: "integrations" },
  { label: "Depoimentos", id: "testimonials" },
  { label: "Contato", id: "contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-4 left-4 right-4 z-50"
    >
      {/* Glass Container */}
      <div
        className={`relative mx-auto max-w-7xl rounded-full transition-all duration-500
        ${
          scrolled
            ? "bg-background/80 backdrop-blur-xl border border-border shadow-[0_20px_60px_rgba(0,0,0,0.4)]"
            : "bg-background/40 backdrop-blur-md border border-border/30"
        }`}
      >
        {/* Subtle gradient glow */}
        <div className="absolute inset-0 rounded-full pointer-events-none bg-gradient-to-r from-primary/10 via-transparent to-primary/10" />

        <div className="relative px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollTo("hero")}
            className="flex items-center gap-3"
          >
            <div className="w-11 h-11 rounded-full bg-white p-1 shadow-md">
              <img
                src="/logo.png"
                alt="Norte Digital"
                className="w-full h-full object-contain rounded-full"
              />
            </div>
          </button>

          {/* Desktop Menu */}
          <div
            className="hidden md:flex items-center gap-6 bg-white/5 px-6 py-3 rounded-full"
            style={{
              clipPath:
                "polygon(5% 0, 95% 0, 100% 50%, 95% 100%, 5% 100%, 0% 50%)",
            }}
          >
            {navItems.map((item) => (
              <motion.button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="relative text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                whileHover="hover"
              >
                {item.label}
                <motion.span
                  variants={{ hover: { width: "100%" } }}
                  transition={{ duration: 0.3 }}
                  className="absolute left-0 -bottom-1 h-[2px] w-0 bg-primary rounded-full"
                />
              </motion.button>
            ))}
          </div>

          {/* CTA Desktop */}
          <div className="hidden md:block">
            <button
              onClick={() => scrollTo("contact")}
              className="relative overflow-hidden rounded-full px-6 py-2.5 bg-primary text-primary-foreground font-semibold text-sm transition-all shadow-[0_0_0_0_rgba(16,185,129,0.6)] hover:shadow-[0_0_40px_8px_rgba(16,185,129,0.25)] hover:scale-105"
            >
              Solicitar Orçamento
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(true)}
            className="md:hidden p-2 rounded-full bg-white/10 backdrop-blur-md"
          >
            <Menu size={20} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="md:hidden mt-4 mx-4 rounded-2xl bg-background/90 backdrop-blur-xl border border-border p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <span className="text-sm uppercase tracking-widest text-muted-foreground">
                Menu
              </span>
              <button
                onClick={() => setMobileOpen(false)}
                className="p-2 rounded-full bg-white/10"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className="text-muted-foreground hover:text-primary text-base font-medium transition-colors text-left"
                >
                  {item.label}
                </button>
              ))}

              <button
                onClick={() => scrollTo("contact")}
                className="mt-4 rounded-xl bg-primary text-primary-foreground font-semibold py-2"
              >
                Solicitar Orçamento
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
