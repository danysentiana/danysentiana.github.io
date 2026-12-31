import { contact } from "@/data/contact";

const links = [
  { label: "GitHub", url: contact.github },
  { label: "LinkedIn", url: contact.linkedin },
  { label: "WhatsApp", url: contact.whatsapp },
];

const Footer = () => (
  <footer className="shell label flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-10 text-neutral-600 dark:text-neutral-400">
    <p>© {new Date().getFullYear()} Dany Sentiana</p>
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

export default Footer;
