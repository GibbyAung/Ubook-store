import React, { useState, useEffect, useRef } from "react";
import {
  ShoppingCart,
  Library,
  Search,
  User as UserIcon,
  Sun,
  Moon,
  Menu,
  X,
  Languages,
  ArrowRight,
  Frown,
} from "lucide-react";
import { ViewState, User, Language, Book } from "../types";
import { BOOKS } from "../constants";

interface NavbarProps {
  cartCount: number;
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
  onSelectBook: (book: Book) => void;
  user: User | null;
  theme: "light" | "dark";
  onToggleTheme: () => void;
  language: Language;
  onToggleLanguage: () => void;
  navTranslations: { [key: string]: string };
}

const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  currentView,
  onNavigate,
  onSelectBook,
  user,
  theme,
  onToggleTheme,
  language,
  onToggleLanguage,
  navTranslations,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [suggestions, setSuggestions] = useState<Book[]>([]);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        setIsSearchFocused(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    if (debouncedQuery.trim().length > 1) {
      const filtered = BOOKS.filter(
        (book) =>
          book.title.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
          book.author.toLowerCase().includes(debouncedQuery.toLowerCase())
      ).slice(0, 8);
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  }, [debouncedQuery]);

  const handleNav = (view: ViewState) => {
    onNavigate(view);
    setIsMobileMenuOpen(false);
    setIsSearchFocused(false);
  };

  const handleSuggestionClick = (book: Book) => {
    onSelectBook(book);
    setSearchQuery("");
    setSuggestions([]);
    setIsSearchFocused(false);
    setIsMobileMenuOpen(false);
  };

  const getLangName = (l: Language) => {
    switch (l) {
      case "MM":
        return "မြန်မာ";
      case "TH":
        return "ไทย";
      case "ZH":
        return "中文";
      default:
        return "EN";
    }
  };

  const NavLink = ({ view, label }: { view: ViewState; label: string }) => (
    <button
      onClick={() => handleNav(view)}
      className={`px-4 py-2 text-sm font-bold transition-all duration-300 relative group ${
        currentView === view
          ? "text-[#FBC02D]"
          : "text-slate-600 dark:text-white/70 hover:text-[#FBC02D]"
      }`}
    >
      <span className="relative z-10 uppercase tracking-widest text-[11px]">
        {label}
      </span>
      {currentView === view && (
        <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-[#FBC02D] rounded-full shadow-[0_0_10px_#FBC02D]"></span>
      )}
    </button>
  );

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-500 ${
        scrolled
          ? "py-2 bg-white/70 dark:bg-[#0f172a]/80 backdrop-blur-2xl backdrop-saturate-150 shadow-xl border-b border-[#FBC02D]/10"
          : "py-4 md:py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Brand */}
        <div
          className="flex items-center cursor-pointer group gap-3 shrink-0"
          onClick={() => handleNav("HOME")}
        >
          <div className="relative w-9 h-9 sm:w-11 sm:h-11 transition-transform duration-500 group-hover:scale-105 active:scale-90">
            <img
              src="https://i.ibb.co/zV7yw4vc/ubook-store.png"
              alt="UBook Store Logo"
              className="w-full h-full object-cover rounded-[0.75rem] border-2 border-[#FBC02D] shadow-lg shadow-[#FBC02D]/20"
            />
          </div>
          <div className="flex font-black text-lg sm:text-2xl tracking-tighter leading-none">
            <span className="text-[#FBC02D]">UBook</span>
            <span className="text-[#2E7D32] ml-1">Store</span>
          </div>
        </div>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center bg-black/5 dark:bg-white/5 rounded-full px-2 py-1 border border-white/10">
          <NavLink view="HOME" label={navTranslations.home} />
          <NavLink view="BLOG" label={navTranslations.blog} />
          <NavLink view="ABOUT" label={navTranslations.about} />
          <NavLink view="CONTACT" label={navTranslations.contact} />
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-1 sm:gap-3">
          {/* Search (Desktop) */}
          <div className="hidden md:block relative" ref={searchRef}>
            <div
              className={`flex items-center bg-slate-200/40 dark:bg-white/5 border border-transparent rounded-full px-4 py-2 w-40 lg:w-56 focus-within:w-64 lg:focus-within:w-80 transition-all duration-500 focus-within:bg-white dark:focus-within:bg-slate-900 focus-within:ring-2 ring-[#FBC02D]/20 focus-within:border-[#FBC02D]/50 ${
                isSearchFocused ? "w-64" : ""
              }`}
            >
              <Search
                className={`w-4 h-4 transition-colors ${
                  isSearchFocused ? "text-[#FBC02D]" : "text-slate-400"
                }`}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                placeholder={navTranslations.search}
                className="bg-transparent border-none outline-none text-xs font-bold text-slate-800 dark:text-white placeholder-slate-400 w-full ml-2"
              />
            </div>

            {isSearchFocused && debouncedQuery.trim().length > 1 && (
              <div className="absolute top-full mt-3 left-0 right-0 lg:-right-20 glass-card rounded-[1.5rem] shadow-2xl overflow-hidden border border-[#FBC02D]/20 animate-in fade-in zoom-in-95 duration-300">
                <div className="max-h-[400px] overflow-y-auto p-2 space-y-1">
                  {suggestions.length > 0 ? (
                    suggestions.map((book) => (
                      <button
                        key={book.id}
                        onClick={() => handleSuggestionClick(book)}
                        className="w-full flex items-center p-3 hover:bg-[#FBC02D]/10 dark:hover:bg-white/5 rounded-xl transition-all group"
                      >
                        <img
                          src={book.coverUrl}
                          className="w-10 h-14 object-cover rounded-lg shadow-md mr-3"
                          alt={book.title}
                        />
                        <div className="text-left flex-1 min-w-0">
                          <h4 className="text-[11px] font-black text-slate-800 dark:text-white line-clamp-1 uppercase tracking-tight group-hover:text-[#FBC02D]">
                            {book.title}
                          </h4>
                          <p className="text-[9px] font-bold text-slate-400 dark:text-white/30 uppercase tracking-widest mt-0.5">
                            {book.author}
                          </p>
                        </div>
                        <ArrowRight className="w-3 h-3 text-slate-300 group-hover:text-[#FBC02D] group-hover:translate-x-1 transition-all" />
                      </button>
                    ))
                  ) : (
                    <div className="p-8 text-center bg-white dark:bg-[#0f172a] rounded-xl">
                      <Frown className="w-8 h-8 text-slate-200 dark:text-slate-700 mx-auto mb-3" />
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                        No results found
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center space-x-1 sm:space-x-1.5">
            <button
              onClick={onToggleLanguage}
              className="flex md:hidden lg:flex items-center space-x-1.5 p-2 sm:p-2.5 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-[#FBC02D]/10 transition-all font-black text-[9px] uppercase tracking-widest active:scale-90"
              title="Switch Language"
            >
              <Languages className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{getLangName(language)}</span>
            </button>

            {/* Celestial Theme Toggle Button */}
            <button
              onClick={onToggleTheme}
              className={`relative p-2 sm:p-2.5 rounded-full transition-all duration-500 overflow-hidden group active:scale-90 ${
                theme === "dark"
                  ? "bg-[#FBC02D]/10 text-[#FBC02D] shadow-[0_0_15px_rgba(251,192,45,0.3)]"
                  : "hover:bg-[#FBC02D]/10 text-slate-700"
              }`}
              title={
                theme === "dark"
                  ? "Switch to Light Mode"
                  : "Switch to Dark Mode"
              }
            >
              <div className="relative z-10 transition-transform duration-500 group-hover:rotate-12">
                {theme === "dark" ? (
                  <Sun className="w-4 h-4 fill-[#FBC02D]/20" />
                ) : (
                  <Moon className="w-4 h-4 fill-slate-700/10" />
                )}
              </div>
              {theme === "dark" && (
                <div className="absolute inset-0 bg-gradient-to-tr from-[#FBC02D]/20 to-transparent animate-pulse"></div>
              )}
            </button>

            <button
              onClick={() => handleNav("LIBRARY")}
              className={`p-2 sm:p-2.5 rounded-full transition-all active:scale-90 ${
                currentView === "LIBRARY"
                  ? "text-[#FBC02D] bg-[#FBC02D]/10 shadow-inner"
                  : "hover:bg-[#FBC02D]/10"
              }`}
            >
              <Library className="w-4 h-4" />
            </button>

            <button
              onClick={() => handleNav("CHECKOUT")}
              className="relative p-2 sm:p-2.5 rounded-full hover:bg-[#FBC02D]/10 group transition-all active:scale-90"
            >
              <ShoppingCart className="w-4 h-4 group-hover:scale-110 transition-transform" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-[#E53935] rounded-full flex items-center justify-center text-[8px] sm:text-[9px] font-black text-white shadow-lg border-2 border-white dark:border-slate-900 animate-in zoom-in">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => handleNav("ACCOUNT")}
              className={`p-0.5 rounded-full border-2 transition-all ml-1 active:scale-90 ${
                currentView === "ACCOUNT"
                  ? "border-[#FBC02D] scale-110 shadow-lg"
                  : "border-transparent hover:scale-105"
              }`}
            >
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full overflow-hidden bg-slate-200 dark:bg-white/10 ring-1 ring-black/5">
                {user?.avatarUrl ? (
                  <img
                    src={user.avatarUrl}
                    alt={user.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <UserIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                )}
              </div>
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden p-2 text-[#1E3A8A] dark:text-white bg-[#FBC02D]/10 rounded-xl transition-all active:scale-90"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[56px] sm:top-[64px] bg-white/95 dark:bg-[#0f172a]/95 backdrop-blur-2xl z-[70] flex flex-col p-6 animate-in slide-in-from-top-4 duration-500 overflow-y-auto">
          <div className="relative mb-6 md:hidden" ref={searchRef}>
            <div className="flex items-center bg-slate-100 dark:bg-white/5 border border-transparent focus-within:border-[#FBC02D]/50 rounded-2xl px-5 py-4 transition-all shadow-inner">
              <Search className="w-5 h-5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={navTranslations.search}
                className="bg-transparent border-none outline-none text-sm font-bold text-slate-800 dark:text-white placeholder-slate-400 w-full ml-3"
              />
            </div>
            {debouncedQuery.trim().length > 1 && (
              <div className="mt-4 grid grid-cols-1 gap-2 max-h-[50vh] overflow-y-auto pr-1">
                {suggestions.length > 0 ? (
                  suggestions.map((book) => (
                    <button
                      key={book.id}
                      onClick={() => handleSuggestionClick(book)}
                      className="flex items-center p-3 bg-white dark:bg-white/5 rounded-2xl shadow-sm border border-slate-100 dark:border-white/5 active:scale-98"
                    >
                      <img
                        src={book.coverUrl}
                        className="w-10 h-14 object-cover rounded-lg mr-4"
                        alt={book.title}
                      />
                      <div className="text-left flex-1 min-w-0">
                        <h4 className="text-[11px] font-black uppercase tracking-tight dark:text-white line-clamp-1">
                          {book.title}
                        </h4>
                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">
                          {book.author}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#FBC02D]" />
                    </button>
                  ))
                ) : (
                  <div className="p-10 text-center bg-white dark:bg-white/5 rounded-2xl">
                    <Frown className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    <p className="text-[10px] font-black uppercase text-slate-400">
                      No results found
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3">
            {["home", "blog", "about", "contact", "library"].map((v) => (
              <button
                key={v}
                onClick={() => handleNav(v.toUpperCase() as ViewState)}
                className={`text-left px-6 py-5 rounded-[1.25rem] text-sm font-black uppercase tracking-[0.2em] transition-all flex items-center justify-between group active:scale-95 ${
                  currentView === v.toUpperCase()
                    ? "bg-[#FBC02D] text-black shadow-lg shadow-[#FBC02D]/20"
                    : "bg-slate-50 dark:bg-white/5 text-slate-600 dark:text-white/60 hover:bg-slate-100"
                }`}
              >
                <span>{navTranslations[v] || v}</span>
                <ArrowRight
                  className={`w-4 h-4 transition-transform ${
                    currentView === v.toUpperCase()
                      ? "translate-x-0"
                      : "-translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="mt-auto py-10 flex flex-col items-center border-t border-slate-100 dark:border-white/5">
            <div className="flex items-center space-x-6 mb-6">
              <button
                onClick={onToggleLanguage}
                className="flex flex-col items-center gap-1.5 group active:scale-90"
              >
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/5">
                  <Languages className="w-6 h-6" />
                </div>
                <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">
                  {getLangName(language)}
                </span>
              </button>
              <button
                onClick={onToggleTheme}
                className="flex flex-col items-center gap-1.5 group active:scale-90"
              >
                <div
                  className={`p-4 rounded-2xl transition-all ${
                    theme === "dark"
                      ? "bg-[#FBC02D]/10 text-[#FBC02D]"
                      : "bg-slate-50 dark:bg-white/5 text-slate-400"
                  }`}
                >
                  {theme === "dark" ? (
                    <Sun className="w-6 h-6" />
                  ) : (
                    <Moon className="w-6 h-6" />
                  )}
                </div>
                <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">
                  {theme === "dark" ? "Light" : "Dark"}
                </span>
              </button>
            </div>
            <p className="text-[10px] font-black text-slate-300 dark:text-white/20 tracking-[0.4em] uppercase">
              UBook Store &copy; 2024
            </p>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
