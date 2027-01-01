import ContactModal from "@/components/ContactModal";
import PeekingCat from "@/components/PeekingCat";
import { contact } from "@/data/contact";
import { useLanguage } from "@/hooks/useLanguage";
import { voiceOnHover } from "@/lib/sound";

const Contact = () => {
  const { t } = useLanguage();

  return (
    <section id="contact" className="shell pb-20 md:pb-28">
      <h2 className="outline-title">{t.menu.contact}</h2>
      <p className="copy mt-6 max-w-xl md:mt-8">
        {t.contactIntro}
      </p>
      <p className="mt-6 flex flex-col items-start gap-1 text-xl sm:text-2xl">
        <a href={`mailto:${contact.email}`} className="link">{contact.email}</a>
        <a href={contact.phoneHref} className="link">{contact.phone}</a>
      </p>
      <div onPointerEnter={voiceOnHover("meow")} className="group relative isolate mt-12 w-fit">
        <PeekingCat />
        <ContactModal />
      </div>
    </section>
  );
};

export default Contact;
