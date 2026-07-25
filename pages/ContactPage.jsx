window.ContactPage = function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-700">Contact us</div>
          <h1 className="mt-3 text-3xl font-bold text-slate-900">Let’s discuss your next project</h1>
          <p className="mt-4 leading-8 text-slate-600">
            Share a few details and we’ll reach out with a clear plan, timeline, and next steps.
          </p>
          <div className="mt-6 space-y-3 text-sm text-slate-600">
            <div><strong className="text-slate-900">Email:</strong> hello@shushnatstudio.com</div>
            <div><strong className="text-slate-900">Phone:</strong> +1 (555) 010-2048</div>
            <div><strong className="text-slate-900">Office:</strong> 120 Market Street, New York, NY</div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <form className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <label className="block text-sm text-slate-600">
                <span className="mb-2 block">Name</span>
                <input className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none" placeholder="Your name" />
              </label>
              <label className="block text-sm text-slate-600">
                <span className="mb-2 block">Email</span>
                <input className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none" placeholder="you@example.com" />
              </label>
            </div>
            <label className="block text-sm text-slate-600">
              <span className="mb-2 block">Company</span>
              <input className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none" placeholder="Your company" />
            </label>
            <label className="block text-sm text-slate-600">
              <span className="mb-2 block">Message</span>
              <textarea rows="5" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none" placeholder="Tell us about your idea or project"></textarea>
            </label>
            <button type="button" className="rounded-full bg-sky-700 px-5 py-3 font-semibold text-white">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
};
