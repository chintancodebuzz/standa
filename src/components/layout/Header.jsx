"use client";

import { useState } from "react";
import { Icon } from "@iconify/react";
import { Link, useNavigate } from "react-router-dom";
import { MAIN_MENU } from "../../data/menuData";
import Logo_Dark from "../../assets/logos/Logo_Dark.svg";
import Facebook from "../../assets/header/facebook.svg";
import Linkedin from "../../assets/header/linkedin.svg";
import Whatsapp from "../../assets/header/whatsapp.svg";

export default function Header({ activeMenu }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleMenuClick = (menuId) => {
    // Navigate to the corresponding route
    switch (menuId) {
      case "products":
        navigate("/products");
        break;
      case "support":
        navigate("/support");
        break;
      case "company":
        navigate("/company");
        break;
      case "contacts":
        navigate("/contacts");
        break;

      default:
        navigate("/");
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 shadow-md">
      <div className="bg-white border-b border-[#e8e8e8]">
        <div className="flex items-center justify-between px-2 md:px-6 py-3 md:py-4">
          {/* Logo - Link to home */}
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <img
              src={Logo_Dark}
              alt="PulsedLabs"
              className="h-10 md:h-12 w-auto"
            />
          </Link>

          {/* Navigation Menu - Desktop */}
          <nav className="hidden lg:flex items-center gap-6 flex-1 mx-20">
            {MAIN_MENU.map((menu) => (
              <button
                key={menu.id}
                onClick={() => handleMenuClick(menu.id)}
                className={`text-xs cursor-pointer md:text-sm font-medium transition-all hover:opacity-80 whitespace-nowrap px-2 py-1 rounded ${activeMenu === menu.id
                  ? "text-[#025a70] bg-[rgba(2,90,112,0.05)]"
                  : "text-[#1a1a1a] hover:text-[#025a70]"
                  }`}
              >
                {menu.label}
              </button>
            ))}
          </nav>

          {/* Search and Icons */}
          <div className="flex items-center gap-3 md:gap-4">
            {/* Search Bar - Hidden on small screens */}
            <div className="hidden sm:flex items-center gap-2 bg-[#FBFBFE] px-3 md:px-4 py-2 rounded border border-gray-200">
              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent text-xs outline-none w-32 md:w-40 text-[#1a1a1a]"
              />
              <Icon
                icon="mdi:magnify"
                width="16"
                height="16"
                className="text-[#666666]"
              />
            </div>

            {/* Social Icons - Hidden on mobile */}
            <div className="hidden md:flex items-center gap-1 md:gap-2">
              <button
                className="transition-all hover:opacity-60"
                aria-label="Facebook"
              >
                <img src={Facebook} alt="facebook" className="w-9 h-9" />
              </button>
              <button
                className="transition-all hover:opacity-60"
                aria-label="LinkedIn"
              >
                <img src={Linkedin} alt="linkedin" className="w-9 h-9" />
              </button>
              <button
                className="transition-all hover:opacity-60"
                aria-label="Instagram"
              >
                <img src={Whatsapp} alt="whatsapp" className="w-9 h-9" />
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden flex items-center justify-center p-2 rounded hover:bg-gray-100 transition-all"
              aria-label="Menu"
            >
              <Icon
                icon={mobileMenuOpen ? "mdi:close" : "mdi:menu"}
                width="24"
                height="24"
                className="text-[#1a1a1a]"
              />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#e8e8e8]">
            <nav className="px-4 py-3 space-y-2 flex flex-col">
              {MAIN_MENU.map((menu) => (
                <button
                  key={menu.id}
                  onClick={() => handleMenuClick(menu.id)}
                  className={`text-sm font-medium transition-all text-left py-2 px-3 rounded hover:bg-gray-100 ${activeMenu === menu.id
                    ? "text-[#025a70] bg-[rgba(2,90,112,0.05)]"
                    : "text-[#1a1a1a]"
                    }`}
                >
                  {menu.label}
                </button>
              ))}
              {/* Mobile Social Icons */}
              <div className="pt-3 border-t border-[#e8e8e8]">
                <div className="flex items-center gap-3 px-3 py-2">
                  <button
                    className="transition-all hover:opacity-60"
                    aria-label="Facebook"
                  >
                    <Icon
                      icon="mdi:facebook"
                      width="18"
                      height="18"
                      className="text-[#666666]"
                    />
                  </button>
                  <button
                    className="transition-all hover:opacity-60"
                    aria-label="LinkedIn"
                  >
                    <Icon
                      icon="mdi:linkedin"
                      width="18"
                      height="18"
                      className="text-[#666666]"
                    />
                  </button>
                  <button
                    className="transition-all hover:opacity-60"
                    aria-label="Instagram"
                  >
                    <Icon
                      icon="mdi:instagram"
                      width="18"
                      height="18"
                      className="text-[#666666]"
                    />
                  </button>
                </div>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
