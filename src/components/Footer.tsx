import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUp, Volume2, VolumeX } from "lucide-react";
import Logo from "@/components/Logo";
import { contact } from "@/data/contact";
import { useLanguage } from "@/hooks/useLanguage";
import { isSoundOn, playVoice, setSoundOn } from "@/lib/sound";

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
    void playVoice("meow"); // silent when just switched off
  };

  return (
    <footer className="shell label flex flex-wrap items-center justify-between gap-x-3 gap-y-3 py-10 sm:gap-x-8 text-neutral-600 dark:text-neutral-400">
      <div className="mr-auto flex items-center gap-2.5 sm:gap-3">
        <Link to="/" aria-label={`Dany Sentiana, ${t.home}`} className="-m-1.5 p-1.5 text-foreground">
          <Logo className="size-8" drawWhenSeen />
        </Link>
        <p>© {new Date().getFullYear()} Dany Sentiana</p>
      </div>
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0 })}
        className="flex items-center gap-1.5 uppercase transition-colors hover:text-brand sm:order-1"
      >
        {t.backToTop}
        <ArrowUp className="size-3.5" aria-hidden="true" />
      </button>
      <ul className="flex items-center gap-6">
        {links.map(({ label, url }) => (
          <li key={label}>
            <a href={url} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-brand">
              {label}
            </a>
          </li>
        ))}
        <li>
          <button
            type="button"
            onClick={toggleSound}
            aria-label={t.sound}
            aria-pressed={soundOn}
            title={t.sound}
            className="-m-2 block p-2 transition-colors hover:text-brand"
          >
            <SoundIcon className="size-4" aria-hidden="true" />
          </button>
        </li>
      </ul>
    </footer>
  );
};

export default Footer;
