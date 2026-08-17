import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", dates: "", travelers: "2", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Please tell us your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = "Enter a valid email address.";
    if (!form.message.trim()) errs.message = "Let us know what you're planning.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sent");
  };

  return (
    <section id="contact" className="bg-parchment">
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-20 md:py-28 grid lg:grid-cols-[0.85fr_1.15fr] gap-14">
        <div>
          <p className="text-clay font-bold tracking-[0.2em] uppercase text-xs mb-4">Plan Your Trip</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink leading-tight">
            Tell us your dates. We'll send a route within a day.
          </h2>
          <p className="mt-5 text-charcoal/75 leading-relaxed max-w-md">
            No obligation, no generic PDF. You'll get a real itinerary with a
            named coordinator attached to it.
          </p>

          <dl className="mt-10 space-y-5">
            <div>
              <dt className="text-xs font-bold uppercase tracking-wider text-clay">WhatsApp / Phone</dt>
              <dd className="text-ink font-semibold mt-1">+94 77 100 2244</dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-wider text-clay">Email</dt>
              <dd className="text-ink font-semibold mt-1">hello@kumbuktrails.com</dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-wider text-clay">Based In</dt>
              <dd className="text-ink font-semibold mt-1">Colombo &amp; Kandy, Sri Lanka</dd>
            </div>
          </dl>
        </div>

        <div className="bg-white rounded-3xl border border-ink/8 p-7 md:p-10 shadow-sm">
          {status === "sent" ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#B5502F" strokeWidth="1.8">
                <circle cx="12" cy="12" r="10" />
                <path d="M8 12.5l2.5 2.5L16 9" />
              </svg>
              <h3 className="font-display text-2xl font-semibold text-ink mt-5">Request received</h3>
              <p className="text-charcoal/70 mt-2 max-w-xs">
                Thanks, {form.name.split(" ")[0]}. A coordinator will reply at {form.email} within a day.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="grid sm:grid-cols-2 gap-5">
              <div className="sm:col-span-1">
                <label htmlFor="name" className="block text-sm font-semibold text-ink mb-1.5">Full name</label>
                <input
                  id="name" type="text" value={form.name} onChange={update("name")}
                  className="w-full rounded-xl border border-ink/15 px-4 py-3 text-sm focus:border-clay outline-none"
                  aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined}
                />
                {errors.name && <p id="name-err" className="text-clay text-xs mt-1.5">{errors.name}</p>}
              </div>

              <div className="sm:col-span-1">
                <label htmlFor="email" className="block text-sm font-semibold text-ink mb-1.5">Email</label>
                <input
                  id="email" type="email" value={form.email} onChange={update("email")}
                  className="w-full rounded-xl border border-ink/15 px-4 py-3 text-sm focus:border-clay outline-none"
                  aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined}
                />
                {errors.email && <p id="email-err" className="text-clay text-xs mt-1.5">{errors.email}</p>}
              </div>

              <div className="sm:col-span-1">
                <label htmlFor="dates" className="block text-sm font-semibold text-ink mb-1.5">Travel dates</label>
                <input
                  id="dates" type="text" placeholder="e.g. 12–22 Jan 2027" value={form.dates} onChange={update("dates")}
                  className="w-full rounded-xl border border-ink/15 px-4 py-3 text-sm focus:border-clay outline-none"
                />
              </div>

              <div className="sm:col-span-1">
                <label htmlFor="travelers" className="block text-sm font-semibold text-ink mb-1.5">Travellers</label>
                <select
                  id="travelers" value={form.travelers} onChange={update("travelers")}
                  className="w-full rounded-xl border border-ink/15 px-4 py-3 text-sm focus:border-clay outline-none bg-white"
                >
                  {["1", "2", "3", "4", "5", "6+"].map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="message" className="block text-sm font-semibold text-ink mb-1.5">What are you planning?</label>
                <textarea
                  id="message" rows={4} value={form.message} onChange={update("message")}
                  placeholder="Round tour, a couple of safaris, mostly beach — tell us roughly what you have in mind."
                  className="w-full rounded-xl border border-ink/15 px-4 py-3 text-sm focus:border-clay outline-none resize-none"
                  aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-err" : undefined}
                />
                {errors.message && <p id="message-err" className="text-clay text-xs mt-1.5">{errors.message}</p>}
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-clay text-parchment font-bold text-sm hover:bg-clayDark transition-colors"
                >
                  Request My Itinerary
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
