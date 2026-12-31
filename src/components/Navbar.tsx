import { Link, useLocation } from "react-router-dom";
import Logo from "@/components/Logo";
import { ThemeToggle } from "@/components/ui/ToggleButton";
import { useLanguage } from "@/hooks/useLanguage";

const menuItems = [
  { to: "/projects", label: "projects" },
  { to: "/#experience", label: "experience" },
  { to: "/#contact", label: "contact" },
] as const;

const Navbar = () => {
  const { pathname } = useLocation();
  const { language, setLanguage, t } = useLanguage();

  return (
    <header className="shell flex items-center justify-between py-6">
      <Link to="/" aria-label={`Dany Sentiana, ${t.home}`}>
        <Logo className="size-9 max-[359px]:size-8 md:size-10" />
      </Link>

      <nav aria-label={t.mainMenu} className="label flex items-center gap-3 tracking-normal max-[359px]:gap-1.5 max-[399px]:text-[11px] min-[380px]:gap-4 sm:gap-7 sm:tracking-wide">
        {menuItems.map(({ to, label }) => {
          const active = pathname.startsWith(to);
          return (
            <Link
              key={to}
              to={to}
              aria-current={active ? "true" : undefined}
              className={`py-3.5 transition-colors hover:text-foreground ${
                active ? "text-brand" : "text-neutral-600 dark:text-neutral-400"
              }`}
            >
              {t.menu[label]}
            </Link>
          );
        })}
        <button
          type="button"
          onClick={() => setLanguage(language === "en" ? "id" : "en")}
          aria-label={t.switchLanguage.description}
          lang={t.switchLanguage.lang}
          className="-mx-1.5 px-1.5 py-3.5 uppercase text-neutral-600 transition-colors hover:text-foreground dark:text-neutral-400"
        >
          {t.switchLanguage.label}
        </button>
        <ThemeToggle className="-mr-3 size-11 max-[359px]:-mr-2.5 max-[359px]:w-9 border-0 bg-transparent shadow-none dark:bg-transparent" />
      </nav>
    </header>
  );
};

export default Navbar;
