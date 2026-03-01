export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-bold text-slate-900">
        Contact us
      </h1>
      <p className="mt-2 text-slate-600">
        Get in touch for support, feedback, or wholesale inquiries.
      </p>
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
        <dl className="space-y-4">
          <div>
            <dt className="text-sm font-medium text-slate-500">Email</dt>
            <dd>
              <a
                href="mailto:hello@shop.example.com"
                className="text-brand-600 hover:underline"
              >
                hello@shop.example.com
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-slate-500">Phone</dt>
            <dd className="text-slate-900">+1 (555) 123-4567</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-slate-500">Address</dt>
            <dd className="text-slate-900">
              123 Commerce Street, Suite 100
              <br />
              New York, NY 10001
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
