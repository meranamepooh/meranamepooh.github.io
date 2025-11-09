import { useState } from "react";
import { Menu, X } from "lucide-react";
import iiscLogo from "@/assets/iisc-logo.png";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "#hero" },
    { label: "About", href: "#about" },
    { label: "Equipment", href: "#equipment" },
    { label: "Microscopy Insights", href: "#insights" },
    { label: "Fluorophores", href: "#fluorophores" },
    { label: "Services", href: "#services" },
    { label: "Team", href: "#team" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-primary text-white shadow-md">
      <nav className="container mx-auto px-4 md:px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={iiscLogo} alt="IISc Logo" className="h-16 w-auto transition-transform duration-300 hover:scale-105" />
            <div>
              <h1 className="text-lg md:text-xl font-semibold">Divisional Bioimaging Facility</h1>
              <p className="text-xs md:text-sm text-white/80">Division of Biological Sciences</p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="px-4 py-2 text-white/90 hover:text-white hover:bg-white/10 transition-all rounded"
              >
                {item.label}
              </a>
            ))}
          </div>

          <button
            className="md:hidden p-2 rounded hover:bg-white/10 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden mt-4 py-4 border-t border-white/20">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="px-4 py-2 text-white/90 hover:text-white hover:bg-white/10 transition-all rounded"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
