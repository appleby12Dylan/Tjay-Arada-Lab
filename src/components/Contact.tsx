import { useState } from "react";
import { Mail, Phone, MapPin, Github, Linkedin, Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { SectionHeading } from "./About";

const EMAIL = "arada.tjay8@gmail.com";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus("error");
      return;
    }
    setStatus("sending");

    // Open the user's mail client with a pre-filled message addressed to T Jay's gmail.
    // This is the most reliable way to deliver mail without backend setup; once Lovable Cloud
    // email infrastructure is enabled this can be swapped for a server send.
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone || "—"}\n\nMessage:\n${form.message}`,
    );
    const mailto = `mailto:${EMAIL}?subject=${subject}&body=${body}`;

    try {
      window.location.href = mailto;
      setTimeout(() => {
        setStatus("sent");
        setForm({ name: "", email: "", phone: "", message: "" });
      }, 600);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative py-28">
      <div className="container mx-auto px-4">
        <SectionHeading
          kicker="05 — Contact"
          title="Let&apos;s build something solid"
          sub="Open to senior full-stack roles with U.S. teams. Comfortable on EST/CST overlap."
        />

        <div className="mx-auto mt-12 grid max-w-6xl gap-6 lg:grid-cols-2">
          {/* LEFT — info */}
          <div className="glass flex flex-col rounded-2xl p-7">
            <div>
              <h3 className="font-display text-xl font-semibold">Reach me directly</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                The fastest way to a real reply. I read everything that lands here.
              </p>
            </div>

            <div className="mt-6 space-y-3">
              <ContactRow href={`mailto:${EMAIL}`} icon={<Mail className="h-4 w-4" />} label="Email" value={EMAIL} />
              <ContactRow href="tel:+639919125197" icon={<Phone className="h-4 w-4" />} label="Phone" value="+63 991 912 5197" />
              <ContactRow icon={<MapPin className="h-4 w-4" />} label="Location" value="Lipa City, Batangas, Philippines" />
              <ContactRow href="https://github.com/amnweb" icon={<Github className="h-4 w-4" />} label="GitHub" value="github.com/amnweb" />
              <ContactRow href="https://www.linkedin.com/in/t-jay-arada" icon={<Linkedin className="h-4 w-4" />} label="LinkedIn" value="linkedin.com/in/t-jay-arada" />
            </div>

            <div className="mt-auto pt-6">
              <div className="rounded-xl border border-border bg-secondary/50 p-4">
                <p className="font-mono text-xs text-accent">Availability</p>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  Open to U.S. remote roles · EST/CST overlap · 9 years experience
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT — form */}
          <form onSubmit={submit} className="glass flex flex-col rounded-2xl p-7">
            <div>
              <h3 className="font-display text-xl font-semibold">Send a message</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Drop the details — I&apos;ll get back to you within one working day.
              </p>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Field
                label="Name"
                value={form.name}
                onChange={(v) => setForm((f) => ({ ...f, name: v }))}
                placeholder="Jane Doe"
                required
              />
              <Field
                label="Email"
                type="email"
                value={form.email}
                onChange={(v) => setForm((f) => ({ ...f, email: v }))}
                placeholder="jane@company.com"
                required
              />
            </div>

            <div className="mt-4">
              <Field
                label="Phone (optional)"
                value={form.phone}
                onChange={(v) => setForm((f) => ({ ...f, phone: v }))}
                placeholder="+1 555 000 0000"
              />
            </div>

            <div className="mt-4 flex-1">
              <label className="block text-xs font-medium text-muted-foreground">Message</label>
              <textarea
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                rows={6}
                placeholder="What are you working on?"
                required
                className="mt-1.5 w-full resize-none rounded-lg border border-border bg-input/50 px-3 py-2.5 text-sm outline-none transition-all placeholder:text-muted-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/30"
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent px-5 py-3 text-sm font-semibold text-primary-foreground shadow-lg transition-all hover:scale-[1.01] disabled:opacity-70"
            >
              {status === "sending" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Opening mail…
                </>
              ) : (
                <>
                  Contact me
                  <Send className="h-4 w-4" />
                </>
              )}
            </button>

            {status === "sent" && (
              <p className="mt-3 inline-flex items-center gap-2 text-sm text-accent">
                <CheckCircle2 className="h-4 w-4" /> Your mail client opened — hit send to deliver.
              </p>
            )}
            {status === "error" && (
              <p className="mt-3 inline-flex items-center gap-2 text-sm text-destructive">
                <AlertCircle className="h-4 w-4" /> Please fill in name, email and message.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-muted-foreground">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="mt-1.5 w-full rounded-lg border border-border bg-input/50 px-3 py-2.5 text-sm outline-none transition-all placeholder:text-muted-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/30"
      />
    </div>
  );
}

function ContactRow({
  href,
  icon,
  label,
  value,
}: {
  href?: string;
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  const inner = (
    <>
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 text-primary">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{label}</p>
        <p className="truncate text-sm font-medium">{value}</p>
      </div>
    </>
  );
  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel="noreferrer"
        className="flex items-center gap-3 rounded-xl border border-transparent p-2 transition-all hover:border-border hover:bg-secondary/50"
      >
        {inner}
      </a>
    );
  }
  return <div className="flex items-center gap-3 p-2">{inner}</div>;
}

export function Footer() {
  return (
    <footer className="relative border-t border-border/40 py-8">
      <div className="container mx-auto px-4 text-center">
        <p className="font-mono text-xs text-muted-foreground">
          © {new Date().getFullYear()} T Jay Arada — Built with care, shipped with intent.
        </p>
      </div>
    </footer>
  );
}
