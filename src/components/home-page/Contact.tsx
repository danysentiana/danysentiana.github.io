import ContactModal from "@/components/ContactModal";
import { contact } from "@/data/contact";

const Contact = () => (
  <section id="contact" className="shell pb-20 md:pb-28">
    <h2 className="outline-title">Contact</h2>
    <p className="copy mt-6 max-w-xl md:mt-8">
      Have a project or a role in mind? Send me a message and I'll get back to you by email.
    </p>
    <p className="mt-6 flex flex-col items-start gap-1 text-xl sm:text-2xl">
      <a href={`mailto:${contact.email}`} className="link">{contact.email}</a>
      <a href={contact.phoneHref} className="link">{contact.phone}</a>
    </p>
    <div className="mt-8">
      <ContactModal />
    </div>
  </section>
);

export default Contact;
