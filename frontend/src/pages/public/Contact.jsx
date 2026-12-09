
import { useState } from "react";
import {
  Mail,
  MessageSquare,
  Clock,
  MapPin,
  Send,
  CheckCircle,
  AlertCircle,
  Loader2,
  Phone,
} from "lucide-react";
import SectionHeader from "../../components/public/SectionHeader";
import api from "../../services/api";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const update = (e) => {
    setForm((current) => ({
      ...current,
      [e.target.name]: e.target.value,
    }));

    setSuccess("");
    setError("");
  };

  const submit = async (e) => {
    e.preventDefault();

    setSubmitting(true);
    setSuccess("");
    setError("");

    try {
      const response = await api.post("/contact/messages", form);

      setSuccess(
        response?.message ||
          "Your message has been sent successfully. Our support team will contact you soon."
      );

      setForm(initialForm);
    } catch (err) {
      setError(
        err.message ||
          "Unable to send your message. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const contactItems = [
    [Mail, "Email us", "support@example.com", "Send us an email"],
    [MessageSquare, "Contact sales", "sales@example.com", "Business inquiries"],
    [Clock, "Availability", "24/7 AI assistance", "Automated customer support"],
    [MapPin, "Location", "Online platform", "Supporting teams everywhere"],
  ];

  return (
    <>
      <section className="bg-slate-950 px-5 py-24 text-center text-white sm:px-8">
        <span className="text-sm font-semibold text-blue-400">
          GET IN TOUCH
        </span>

        <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-bold sm:text-6xl">
          Let's start a conversation.
        </h1>

        <p className="mx-auto mt-6 max-w-xl leading-8 text-slate-400">
          Have a question, need help, or want to explore SupportIQ for your
          business? We'd love to hear from you.
        </p>
      </section>

      <section className="bg-slate-50 px-5 py-20 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <SectionHeader
              centered={false}
              eyebrow="Contact information"
              title="We're here to help."
              description="Reach out to our team for product questions, business inquiries, or general assistance."
            />

            <div className="space-y-6">
              {contactItems.map(([Icon, title, value, description]) => (
                <div key={title} className="flex items-start gap-4">
                  <span className="rounded-xl bg-blue-100 p-3 text-blue-600">
                    <Icon size={22} />
                  </span>

                  <div>
                    <p className="font-semibold text-slate-900">{title}</p>
                    <p className="mt-1 text-sm text-blue-600">{value}</p>
                    <p className="mt-1 text-xs text-slate-500">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10 lg:col-span-3">
            <h2 className="text-2xl font-bold text-slate-900">
              Send us a message
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Fill in the form and our support team will get back to you.
            </p>

            {success && (
              <div
                role="status"
                className="mt-6 flex items-start gap-3 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700"
              >
                <CheckCircle size={20} className="mt-0.5 shrink-0" />
                <p>{success}</p>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="mt-6 flex items-start gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-700"
              >
                <AlertCircle size={20} className="mt-0.5 shrink-0" />
                <p>{error}</p>
              </div>
            )}

            <form onSubmit={submit} className="mt-8 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Full name
                  </label>

                  <input
                    id="contact-name"
                    name="name"
                    value={form.name}
                    onChange={update}
                    required
                    minLength={2}
                    maxLength={150}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Email address
                  </label>

                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={update}
                    required
                    maxLength={255}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Phone number (optional)
                </label>

                <div className="relative">
                  <Phone
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={update}
                    maxLength={30}
                    placeholder="+20 100 000 0000"
                    className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Subject
                </label>

                <input
                  id="contact-subject"
                  name="subject"
                  value={form.subject}
                  onChange={update}
                  required
                  maxLength={200}
                  placeholder="How can we help?"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  value={form.message}
                  onChange={update}
                  required
                  minLength={10}
                  maxLength={10000}
                  rows={6}
                  placeholder="Write your message here..."
                  className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    Sending...
                    <Loader2 size={18} className="animate-spin" />
                  </>
                ) : (
                  <>
                    Send Message
                    <Send size={18} />
                  </>
                )}
              </button>

              <p className="text-xs text-slate-400">
                Your message will be delivered directly to our support team's
                inbox.
              </p>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
