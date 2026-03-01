import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-bold text-slate-900">
        About us
      </h1>
      <div className="mt-6 space-y-4 text-slate-600">
        <p>
          We are a curated e-commerce store focused on quality and design. Our
          products are chosen for their durability, aesthetics, and value.
        </p>
        <p>
          From everyday essentials to special finds, we aim to make shopping
          simple and enjoyable. Thank you for being part of our journey.
        </p>
        <p>
          Have questions? Visit our{" "}
          <Link href="/contact" className="text-brand-600 hover:underline">
            Contact
          </Link>{" "}
          page—we’d love to hear from you.
        </p>
      </div>
    </div>
  );
}
