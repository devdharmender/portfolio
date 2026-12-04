import { useState } from "react";
import { Loader2, Mail, MapPin, Send } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { profile } from "@/data/portfolio";
import { Reveal, Section } from "@/components/ui/section";

// Web3Forms access keys are designed to be used in client-side code.
const ACCESS_KEY = "a02735cd-763f-4c2f-a3ef-00293ac102dd";

const emptyForm = { name: "", email: "", subject: "", message: "" };

const contactItems = [
  { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: FaLinkedinIn, label: "LinkedIn", value: "developerdharmender", href: profile.linkedin },
  { icon: FaGithub, label: "GitHub", value: "devdharmender", href: profile.github },
  { icon: MapPin, label: "Location", value: profile.location },
];

function validate(data) {
  const errors = {};
  if (!data.name.trim()) errors.name = "Please enter your name.";
  if (!data.email.trim()) errors.email = "Please enter your email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) errors.email = "Please enter a valid email address.";
  if (!data.subject.trim()) errors.subject = "Please enter a subject.";
  if (!data.message.trim()) errors.message = "Please enter a message.";
  return errors;
}

function Field({ id, label, error, multiline, ...props }) {
  const Control = multiline ? "textarea" : "input";
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold">{label}</label>
      <Control
        id={id}
        name={id}
        className={multiline ? "field resize-y" : "field"}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      />
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm text-danger">{error}</p>}
    </div>
  );
}

export default function Contact({ standalone }) {
  const [data, setData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const sending = status.type === "sending";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((d) => ({ ...d, [name]: value }));
    setErrors((errs) => ({ ...errs, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formElement = e.currentTarget;
    const found = validate(data);
    setErrors(found);

    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      setStatus({ type: "idle", message: "" });
      formElement.elements[firstInvalid].focus();
      return;
    }

    const body = new FormData(formElement); // includes the honeypot field
    body.append("access_key", ACCESS_KEY);
    setStatus({ type: "sending", message: "" });

    try {
      const response = await fetch("https://api.web3forms.com/submit", { method: "POST", body });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message);
      setData(emptyForm);
      setStatus({ type: "success", message: "Thanks! Your message has been sent." });
    } catch (error) {
      console.error("Contact form error:", error);
      setStatus({ type: "error", message: `Your message could not be sent. Please email ${profile.email} instead.` });
    }
  };

  return (
    <Section
      id="contact"
      standalone={standalone}
      eyebrow="Contact"
      title="Let’s work together"
      description="Have a project, a role or a question? Send me a message."
    >
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal className="min-w-0">
          <ul className="space-y-4">
            {contactItems.map(({ icon: Icon, label, value, href }) => {
              const Box = href ? "a" : "div";
              const linkProps = href ? { href, target: href.startsWith("http") ? "_blank" : undefined, rel: "noopener noreferrer" } : {};
              return (
                <li key={label}>
                  <Box {...linkProps} className={`card flex items-center gap-4 p-4 ${href ? "card-hover" : ""}`}>
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent-text">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-medium uppercase tracking-wider text-muted">{label}</span>
                      <span className="block break-words text-sm font-semibold">{value}</span>
                    </span>
                  </Box>
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="min-w-0">
          <form onSubmit={handleSubmit} noValidate className="card space-y-5 p-6 md:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="name" label="Name" placeholder="Your name" autoComplete="name" value={data.name} onChange={handleChange} error={errors.name} />
              <Field id="email" label="Email" type="email" placeholder="you@example.com" autoComplete="email" value={data.email} onChange={handleChange} error={errors.email} />
            </div>
            <Field id="subject" label="Subject" placeholder="What is this about?" value={data.subject} onChange={handleChange} error={errors.subject} />
            <Field id="message" label="Message" multiline rows={5} placeholder="Tell me a little about it" value={data.message} onChange={handleChange} error={errors.message} />

            {/* Honeypot: bots tick it, people never see it. */}
            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

            <button type="submit" disabled={sending} className="btn-primary w-full">
              {sending ? (
                <>Sending… <Loader2 className="h-4 w-4 animate-spin" /></>
              ) : (
                <>Send message <Send className="h-4 w-4" /></>
              )}
            </button>

            <p role="status" className={`text-center text-sm font-medium ${status.type === "error" ? "text-danger" : "text-success"}`}>
              {status.message}
            </p>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
