import ContactForm from "./ContactForm";
import Icon, { type IconName } from "./Icons";
import Reveal from "./Reveal";

/*
  These three lines are the facts a stranger wants before writing: whether you
  are taking work, how long a reply takes, and what time zone they are dealing
  with. Edit them here; nothing else has to change.
*/
const AVAILABILITY: { label: string; value: string; icon: IconName }[] = [
  {
    label: "Status",
    value: "Open to internships and freelance work",
    icon: "status",
  },
  { label: "Reply time", value: "Usually within a day", icon: "clock" },
  { label: "Location", value: "Indonesia (GMT+7)", icon: "pin" },
];

export default function Contact() {
  return (
    <section id="contact" className="content-wrap pb-32 pt-16 md:pb-36 md:pt-36">
      {/* Two columns from lg up so the form sits beside the heading rather than
          under it. Below that the heading would be squeezed into half the
          width, so they stack instead. */}
      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
        {/*
          min-w-0 on both grid items. Without it a grid item keeps
          min-width: auto, so the hCaptcha iframe inside the form sets the
          column's minimum to its own width (302px) and the page cannot shrink
          past it. The form then measures itself as wide enough for the strip
          shape, which holds the iframe at 302px, and the two keep each other
          alive: load wide, narrow to a phone, and the page overflows by 56px.
          Letting the column shrink lets the form fall back to the compact
          widget instead.
        */}
        <Reveal className="min-w-0">
          <span className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface text-accent">
            <Icon name="mail" />
          </span>
          <h2 className="max-w-[16ch] text-[28px] leading-[1.12] font-semibold tracking-[-0.02em] text-ink md:text-[40px]">
            Have an idea? Let&apos;s build something useful.
          </h2>

        <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3 text-[15px]">
          <a
            href="mailto:fiqihbadrian@gmail.com"
            className="flex items-center gap-1.5 text-ink transition-colors duration-250 hover:text-accent"
          >
            <Icon name="mail" className="h-[18px] w-[18px]" /> Email me
          </a>
          {/*
            Arrow points up-right on the two links that leave the site, and
            straight right on the mailto, which stays in the mail client.
          */}
          <a
            href="https://github.com/fiqihbadrian"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-ink transition-colors duration-250 hover:text-accent"
          >
            <Icon name="github" className="h-[17px] w-[17px]" /> GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/fiqih-badrian-27b73b286"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-ink transition-colors duration-250 hover:text-accent"
          >
            <Icon name="linkedin" className="h-[17px] w-[17px]" /> LinkedIn
          </a>
          <a
            href="https://instagram.com/bian_bd"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-ink transition-colors duration-250 hover:text-accent"
          >
            <Icon name="instagram" className="h-[17px] w-[17px]" /> Instagram
          </a>
        </div>

        {/* Fills the space the form's height leaves under this column, and
            puts the useful facts where someone deciding to write will see
            them. */}
        <div className="mt-12">
          <h3 className="text-[13px] font-medium tracking-wide text-muted">
            Availability
          </h3>
          <dl className="mt-4 space-y-4">
            {AVAILABILITY.map(({ label, value, icon }) => (
              <div key={label} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-accent">
                  <Icon name={icon} className="h-[17px] w-[17px]" />
                </span>
                <div>
                  <dt className="text-[13px] text-muted">{label}</dt>
                  <dd className="mt-0.5 text-[15px] text-ink">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
        </Reveal>

        <Reveal delay={60} className="min-w-0">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
