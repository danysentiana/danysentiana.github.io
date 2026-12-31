import { ArrowUp } from "lucide-react";
import { contact } from "@/data/contact";
import { useLanguage } from "@/hooks/useLanguage";

const links = [
  { label: "GitHub", url: contact.github },
  { label: "LinkedIn", url: contact.linkedin },
  { label: "WhatsApp", url: contact.whatsapp },
];

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="shell label flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-10 text-neutral-600 dark:text-neutral-400">
      <p className="mr-auto">© {new Date().getFullYear()} Dany Sentiana</p>
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0 })}
        className="flex items-center gap-1.5 uppercase transition-colors hover:text-brand sm:order-last"
      >
        {t.backToTop}
        <ArrowUp className="size-3.5" aria-hidden="true" />
      </button>
      <ul className="flex gap-6">
        {links.map(({ label, url }) => (
          <li key={label}>
            <a href={url} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-brand">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
};

export default Footer;
