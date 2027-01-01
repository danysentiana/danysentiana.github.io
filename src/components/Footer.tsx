import { useState } from "react";
import { ArrowUp, Volume2, VolumeX } from "lucide-react";
import { contact } from "@/data/contact";
import { useLanguage } from "@/hooks/useLanguage";
import { isSoundOn, playCat, setSoundOn } from "@/lib/catSound";

const links = [
  { label: "GitHub", url: contact.github },
  { label: "LinkedIn", url: contact.linkedin },
  { label: "WhatsApp", url: contact.whatsapp },
];

const Footer = () => {
  const { t } = useLanguage();
  const [soundOn, setSound] = useState(isSoundOn);
  const SoundIcon = soundOn ? Volume2 : VolumeX;

  const toggleSound = () => {
    setSoundOn(!soundOn);
    setSound(!soundOn);
    void playCat("meow"); // silent when just switched off
  };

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
        {/* The cats answer a mouse only, so touch screens do not need the switch. */}
        <li className="hidden [@media(pointer:fine)]:block">
          <button
            type="button"
            onClick={toggleSound}
            aria-label={t.catSound}
            aria-pressed={soundOn}
            title={t.catSound}
            className="-m-2 p-2 transition-colors hover:text-brand"
          >
            <SoundIcon className="size-4" aria-hidden="true" />
          </button>
        </li>
      </ul>
    </footer>
  );
};

export default Footer;
