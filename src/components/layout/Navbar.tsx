import * as React from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Heart, ShoppingBag, Menu, X, Sun, Moon, User } from "lucide-react";
import { categories, products } from "@/data/catalog";
import { useStore } from "@/lib/store";
import { useTheme } from "@/lib/theme";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/about", label: "Atelier" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const { cartCount, wishlist } = useStore();
  const { theme, toggle } = useTheme();
  const navigate = useNavigate();

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  const suggestions = React.useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return products.filter(p =>
      p.name.toLowerCase().includes(q) || p.category.includes(q)
    ).slice(0, 6);
  }, [query]);

  const submitSearch = () => {
    if (!query.trim()) return;
    setSearchOpen(false);
    navigate({ to: "/search", search: { q: query } as never });
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
          scrolled ? "glass border-b border-border" : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10 h-16 lg:h-20 flex items-center justify-between gap-6">
          <button
            aria-label="Menu"
            className="lg:hidden text-foreground"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </button>

          <Link to="/" className="flex-1 lg:flex-none text-center lg:text-left">
            <span className="font-display text-2xl lg:text-3xl tracking-tight">
              AKASH<span className="text-primary"> FASHIONS</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className="eyebrow text-foreground/80 hover:text-primary transition-colors relative"
                activeProps={{ className: "eyebrow text-primary" }}
                activeOptions={{ exact: link.to === "/" }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1 lg:gap-2">
            <button
              aria-label="Search"
              onClick={() => setSearchOpen(true)}
              className="h-10 w-10 grid place-items-center rounded-sm hover:bg-accent transition-colors"
            >
              <Search className="h-4 w-4" />
            </button>
            <button
              aria-label="Theme"
              onClick={toggle}
              className="h-10 w-10 grid place-items-center rounded-sm hover:bg-accent transition-colors"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <Link
              to="/wishlist"
              aria-label="Wishlist"
              className="h-10 w-10 grid place-items-center rounded-sm hover:bg-accent transition-colors relative"
            >
              <Heart className="h-4 w-4" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 h-4 min-w-4 px-1 rounded-full bg-primary text-primary-foreground text-[10px] grid place-items-center">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <Link
              to="/cart"
              aria-label="Cart"
              className="h-10 w-10 grid place-items-center rounded-sm hover:bg-accent transition-colors relative"
            >
              <ShoppingBag className="h-4 w-4" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 h-4 min-w-4 px-1 rounded-full bg-primary text-primary-foreground text-[10px] grid place-items-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* Search overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xl"
          >
            <div className="mx-auto max-w-3xl px-6 pt-24">
              <div className="flex items-center justify-between mb-8">
                <span className="eyebrow text-muted-foreground">Search Akash Fashions</span>
                <button onClick={() => setSearchOpen(false)} className="p-2 hover:bg-accent rounded-sm" aria-label="Close">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex items-center gap-3 border-b border-foreground pb-3">
                <Search className="h-5 w-5 text-muted-foreground" />
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && submitSearch()}
                  placeholder="Search for jackets, watches, shoes…"
                  className="flex-1 bg-transparent font-display text-2xl lg:text-3xl outline-none placeholder:text-muted-foreground/50"
                />
              </div>
              {suggestions.length > 0 && (
                <ul className="mt-6 space-y-2">
                  {suggestions.map(p => (
                    <li key={p.id}>
                      <Link
                        to="/product/$slug" params={{ slug: p.slug }}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center gap-4 p-3 hover:bg-accent rounded-sm transition-colors"
                      >
                        <img src={p.images[0]} alt={p.name} className="h-14 w-14 object-cover rounded-sm" />
                        <div className="flex-1">
                          <div className="font-medium">{p.name}</div>
                          <div className="text-sm text-muted-foreground capitalize">{p.category.replace("-", " ")}</div>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              {!query && (
                <div className="mt-12">
                  <p className="eyebrow text-muted-foreground mb-4">Popular categories</p>
                  <div className="flex flex-wrap gap-2">
                    {categories.slice(0, 6).map(c => (
                      <button
                        key={c.slug}
                        onClick={() => { setQuery(c.name); }}
                        className="px-4 py-2 border border-border rounded-sm hover:border-primary hover:text-primary transition-colors text-sm"
                      >
                        {c.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}
            transition={{ type: "tween", duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-background"
          >
            <div className="flex items-center justify-between p-6 border-b border-border">
              <span className="font-display text-xl">AKASH FASHIONS</span>
              <button onClick={() => setMobileOpen(false)} aria-label="Close" className="p-2"><X className="h-5 w-5" /></button>
            </div>
            <div className="p-6 space-y-1">
              {navLinks.map(link => (
                <Link key={link.to} to={link.to} onClick={() => setMobileOpen(false)}
                  className="block font-display text-3xl py-3 border-b border-border">
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="p-6 mt-4">
              <p className="eyebrow text-muted-foreground mb-4">Shop by category</p>
              <div className="grid grid-cols-2 gap-2">
                {categories.map(c => (
                  <Link key={c.slug} to="/category/$slug" params={{ slug: c.slug }}
                    onClick={() => setMobileOpen(false)}
                    className="py-3 px-4 border border-border text-sm hover:border-primary hover:text-primary transition-colors">
                    {c.name}
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}