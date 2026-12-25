import { useState, type FormEvent } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";

const Contact = () => {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <div className="py-8 md:py-12">
      <section className="text-center">
        <p className="font-semibold uppercase tracking-widest text-blue-600">Contact us</p>
        <h1 className="mt-3 text-4xl font-bold text-gray-900 md:text-5xl">How can we help?</h1>
        <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-600">
          Have a question about JobPortal, a listing, or your account? Send us
          a message and our team will get back to you.
        </p>
      </section>

      <section className="mt-12 grid gap-8 md:grid-cols-[0.75fr_1.25fr]">
        <div className="rounded-3xl bg-slate-950 p-7 text-white md:p-9">
          <h2 className="text-2xl font-bold">Get in touch</h2>
          <p className="mt-3 leading-7 text-slate-300">
            Choose the option that works best for you.
          </p>

          <div className="mt-8 space-y-6">
            <a href="mailto:support@jobportal.com" className="flex items-start gap-4 group">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/10 text-cyan-400">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold">Email</p>
                <p className="mt-1 text-sm text-slate-300 group-hover:text-white">support@jobportal.com</p>
              </div>
            </a>

            <a href="tel:+15551234567" className="flex items-start gap-4 group">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/10 text-cyan-400">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold">Phone</p>
                <p className="mt-1 text-sm text-slate-300 group-hover:text-white">+1 (555) 123-4567</p>
              </div>
            </a>

            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/10 text-cyan-400">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold">Office</p>
                <p className="mt-1 text-sm leading-6 text-slate-300">123 Career Avenue<br />New York, NY 10001</p>
              </div>
            </div>
          </div>

          <div className="mt-9 border-t border-white/10 pt-6 text-sm text-slate-400">
            Monday–Friday, 9:00 AM–6:00 PM
          </div>
        </div>

        <form onSubmit={handleSubmit} className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm md:p-9">
          {sent && (
            <div role="status" className="mb-6 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
              Thanks! Your message has been received.
            </div>
          )}

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-semibold text-gray-700">Name</label>
              <input
                id="name"
                name="name"
                required
                placeholder="Your name"
                className="h-12 w-full rounded-lg border border-gray-300 px-4 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="mb-2 block text-sm font-semibold text-gray-700">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                className="h-12 w-full rounded-lg border border-gray-300 px-4 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          <div className="mt-5">
            <label htmlFor="subject" className="mb-2 block text-sm font-semibold text-gray-700">Subject</label>
            <input
              id="subject"
              name="subject"
              required
              placeholder="How can we help?"
              className="h-12 w-full rounded-lg border border-gray-300 px-4 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="mt-5">
            <label htmlFor="message" className="mb-2 block text-sm font-semibold text-gray-700">Message</label>
            <textarea
              id="message"
              name="message"
              required
              rows={6}
              placeholder="Tell us more about your question..."
              className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <button
            type="submit"
            className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 font-semibold text-white transition hover:bg-blue-700"
          >
            <Send className="h-4 w-4" />
            Send message
          </button>
        </form>
      </section>
    </div>
  );
};

export default Contact;
