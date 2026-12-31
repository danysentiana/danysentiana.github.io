import { Link, useLocation } from "react-router-dom";
import Logo from "@/components/Logo";
import { ThemeToggle } from "@/components/ui/ToggleButton";

const menuItems = [
  { to: "/projects", label: "Projects" },
  { to: "/#experience", label: "Experience" },
  { to: "/#contact", label: "Contact" },
];

const Navbar = () => {
  const { pathname } = useLocation();

  return (
    <header className="shell flex items-center justify-between py-6">
      <Link to="/" aria-label="Dany Sentiana, home">
        <Logo className="size-9 md:size-10" />
      </Link>

      <nav aria-label="Main" className="label flex items-center gap-3 tracking-normal min-[380px]:gap-4 sm:gap-7 sm:tracking-wide">
        {menuItems.map(({ to, label }) => {
          const active = pathname.startsWith(to);
          return (
            <Link
              key={to}
              to={to}
              aria-current={active ? "true" : undefined}
              className={`py-2 transition-colors hover:text-foreground ${
                active ? "text-brand" : "text-neutral-600 dark:text-neutral-400"
              }`}
            >
              {label}
            </Link>
          );
        })}
        <ThemeToggle className="-mr-2 size-9 border-0 bg-transparent shadow-none dark:bg-transparent" />
      </nav>
    </header>
  );
};

export default Navbar;
