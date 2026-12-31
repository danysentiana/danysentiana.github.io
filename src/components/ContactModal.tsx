import { useForm, ValidationError } from "@formspree/react";
import { ArrowRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { contact } from "@/data/contact";
import { useLanguage } from "@/hooks/useLanguage";

const primary =
  "h-12 rounded-full bg-neutral-950 px-8 text-base has-[>svg]:px-8 text-neutral-50 shadow-none hover:bg-neutral-700 dark:bg-neutral-50 dark:text-neutral-950 dark:hover:bg-neutral-300";

const labelClass =
  "label text-neutral-600 transition-colors group-focus-within:text-foreground dark:text-neutral-400";

const fieldClass =
  "block w-full rounded-none border-b border-neutral-500 bg-transparent py-2.5 text-xl outline-none transition-[border-color,box-shadow] placeholder:text-neutral-500 focus:border-brand focus:shadow-[0_1px_0_0_var(--brand)]";

const ContactForm = () => {
  const { t } = useLanguage();
  const [state, handleSubmit] = useForm("meqwnkge");

  return (
    <div className="relative">
      <DialogTitle className="font-bebas text-6xl leading-[0.9] font-normal sm:text-8xl">
        {state.succeeded ? t.form.sentTitle : t.form.title}
      </DialogTitle>
      <p className="label mt-3 text-neutral-600 dark:text-neutral-400">
        Depok, Indonesia
      </p>

      {state.succeeded ? (
        <p role="status" className="mt-8 text-xl leading-relaxed">
          {t.form.sentText}
        </p>
      ) : (
        <form className="mt-8 sm:mt-10" onSubmit={handleSubmit}>
          <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
            <label className="group block">
              <span className={labelClass}>{t.form.name}</span>
              <input type="text" name="name" autoComplete="name" placeholder={t.form.namePlaceholder} required className={fieldClass} />
            </label>
            <label className="group block">
              <span className={labelClass}>{t.form.email}</span>
              <input type="email" name="email" autoComplete="email" placeholder={t.form.emailPlaceholder} required className={fieldClass} />
              <ValidationError field="email" prefix="Email" errors={state.errors} className="mt-2" />
            </label>
            <label className="group block sm:col-span-2">
              <span className={labelClass}>{t.form.message}</span>
              <textarea
                name="message"
                rows={3}
                placeholder={t.form.messagePlaceholder}
                required
                className={`${fieldClass} field-sizing-content max-h-60 min-h-28 resize-none leading-relaxed`}
              />
            </label>
          </div>

          {state.errors && (
            <p role="alert" className="mt-5 font-semibold">
              {t.form.error(contact.email)}
            </p>
          )}

          <div className="mt-8 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-center text-neutral-600 sm:text-left dark:text-neutral-400">{t.form.replyNote}</p>
            <Button type="submit" className={`${primary} group`} disabled={state.submitting}>
              {state.submitting ? t.form.sending : t.form.send}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Button>
          </div>
        </form>
      )}
    </div>
  );
};

const ContactModal = () => {
  const { t } = useLanguage();

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className={primary}>{t.form.open}</Button>
      </DialogTrigger>
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto bg-neutral-50 p-6 pt-10 shadow-none sm:max-w-2xl sm:p-10 dark:bg-neutral-950">
        <div className="grid-backdrop pointer-events-none absolute inset-0" aria-hidden="true" />
        <DialogDescription className="sr-only">{t.form.description}</DialogDescription>
        <ContactForm />
      </DialogContent>
    </Dialog>
  );
};

export default ContactModal;
