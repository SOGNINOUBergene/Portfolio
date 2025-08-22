import { useState } from "react";
import { ChefHat, Menu, X } from "lucide-react";
import LanguageToggle from "./LanguageToggle";
import { useTranslation } from "react-i18next";

export default function Navbar() {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-base-100 p-4 shadow-md">
      <div className="flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="flex items-center font-bold text-3xl md:text-xl">
          <ChefHat className="mr-2" />
          B<span className="text-accent">Numerique</span>
        </a>

        {/* Menu Desktop */}
        <ul className="hidden md:flex space-x-4">
          <li><a href="#Home" className="btn btn-sm btn-ghost">{t("home")}</a></li>
          <li><a href="#About" className="btn btn-sm btn-ghost">{t("services")}</a></li>
          <li><a href="#Experiences" className="btn btn-sm btn-ghost">{t("skills")}</a></li>
          <li><a href="#Projects" className="btn btn-sm btn-ghost">{t("projects")}</a></li>
          <li><LanguageToggle /></li>
        </ul>

        {/* Hamburger Mobile */}
        <div className="md:hidden">
          <button
            className="p-2 rounded-md border border-gray-300"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {isOpen && (
        <ul className="md:hidden mt-4 flex flex-col gap-3 text-center bg-base-200 p-4 rounded-lg shadow-md">
          <li><a href="#Home" onClick={() => setIsOpen(false)} className="btn btn-sm btn-ghost">{t("home")}</a></li>
          <li><a href="#About" onClick={() => setIsOpen(false)} className="btn btn-sm btn-ghost">{t("services")}</a></li>
          <li><a href="#Experiences" onClick={() => setIsOpen(false)} className="btn btn-sm btn-ghost">{t("skills")}</a></li>
          <li><a href="#Projects" onClick={() => setIsOpen(false)} className="btn btn-sm btn-ghost">{t("projects")}</a></li>
          <li className="flex justify-center"><LanguageToggle /></li>
        </ul>
      )}
    </nav>
  );
}
