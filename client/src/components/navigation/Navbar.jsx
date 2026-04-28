import { Heart, LayoutGrid, LogOut, Moon, Search, SunMedium, Swords } from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { toggleTheme } from "../../redux/slices/uiSlice";
import { useSearchSuggestions } from "../../hooks/useSearchSuggestions";
import { logout } from "../../redux/slices/authSlice";

const categories = [
  { label: "Mobiles", href: "/mobiles" },
  { label: "Laptops", href: "/laptops" },
  { label: "Earbuds", href: "/earbuds" },
  { label: "Headphones", href: "/headphones" },
  { label: "Watches", href: "/watches" },
  { label: "PC Components", href: "/pc-components" },
];

const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { items } = useAppSelector((state) => state.compare);
  const { items: wishlist } = useAppSelector((state) => state.wishlist);
  const { darkMode } = useAppSelector((state) => state.ui);
  const { user } = useAppSelector((state) => state.auth);
  const [term, setTerm] = useState("");
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);
  const suggestions = useSearchSuggestions(term);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setUserMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const onSubmit = (event) => {
    event.preventDefault();
    navigate(`/search?q=${encodeURIComponent(term)}`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/40 bg-white/75 backdrop-blur-2xl dark:border-slate-700/60 dark:bg-slate-950/80">
      <div className="shell flex flex-col gap-4 py-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ink text-white shadow-glow">
              <LayoutGrid className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-xl font-semibold tracking-tight">CompareHub</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Prices, specs, smarter picks</p>
            </div>
          </Link>

          <form onSubmit={onSubmit} className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
            <input
              value={term}
              onChange={(event) => setTerm(event.target.value)}
              placeholder="Search products, brands, processors..."
              className="h-14 w-full rounded-2xl border border-slate-200 bg-white pl-12 pr-4 text-sm shadow-soft outline-none ring-0 transition focus:border-ink dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
            {term && suggestions.length > 0 && (
              <div className="absolute top-[calc(100%+0.5rem)] w-full rounded-3xl border border-slate-200 bg-white p-2 shadow-soft dark:border-slate-700 dark:bg-slate-900">
                {suggestions.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigate(`/product/${item.id}`)}
                    className="flex w-full items-center gap-3 rounded-2xl px-3 py-2 text-left transition hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    <img src={item.image} alt={item.name} className="h-12 w-12 rounded-2xl object-cover" />
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{item.name}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{item.brand} • {item.category}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </form>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => dispatch(toggleTheme())}
              className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900"
            >
              {darkMode ? <SunMedium className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            <NavLink to="/wishlist" className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
              <Heart className="h-5 w-5" />
              <span className="absolute -right-1 -top-1 rounded-full bg-coral px-1.5 text-[10px] font-bold text-white">{wishlist.length}</span>
            </NavLink>
            <NavLink to="/compare" className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
              <Swords className="h-5 w-5" />
              <span className="absolute -right-1 -top-1 rounded-full bg-ink px-1.5 text-[10px] font-bold text-white">{items.length}</span>
            </NavLink>
            {user ? (
              <div ref={userMenuRef} className="relative">
                <button
                  type="button"
                  aria-label="Account menu"
                  aria-expanded={userMenuOpen}
                  onClick={() => setUserMenuOpen((open) => !open)}
                  className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-lg font-bold text-white"
                >
                  {user.name?.[0]?.toUpperCase() || user.email?.[0]?.toUpperCase() || "U"}
                </button>
                {userMenuOpen && (
                  <div className="absolute right-0 top-[calc(100%+0.5rem)] min-w-48 rounded-2xl border border-slate-200 bg-white p-2 shadow-soft dark:border-slate-700 dark:bg-slate-900">
                    <div className="px-3 py-2">
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{user.name || user.email}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{user.email}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        dispatch(logout());
                        setUserMenuOpen(false);
                        navigate("/");
                      }}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      <LogOut className="h-4 w-4" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <NavLink to="/auth" className="cta h-12 px-5">Join us</NavLink>
            )}
          </div>
        </div>

        <nav className="flex flex-wrap gap-2">
          {categories.map((item) => (
            <NavLink key={item.href} to={item.href} className="chip">
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
