import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Shop",
  description: "Illusion Tricking merchandise — clothing and accessories. Coming soon.",
};

const products = [
  {
    name: "Illusion Tricking Tee",
    description: "Classic crew neck t-shirt with the Illusion Tricking logo.",
    price: "$45",
  },
  {
    name: "Illusion Hoodie",
    description: "Warm pullover hoodie with embroidered logo on the chest.",
    price: "$85",
  },
  {
    name: "Training Shorts",
    description: "Lightweight, flexible shorts designed for movement and training.",
    price: "$55",
  },
  {
    name: "Illusion Cap",
    description: "Snapback cap with embroidered Illusion Tricking branding.",
    price: "$35",
  },
];

export default function ShopPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-20">
      {/* Page Header */}
      <h1 className="text-4xl font-bold uppercase tracking-wide text-foreground sm:text-5xl">
        <span className="text-accent">Shop</span>
      </h1>
      <div className="mt-2 h-1 w-16 bg-accent" />

      {/* Coming Soon Banner */}
      <div className="mt-8 rounded-2xl border border-accent/30 bg-accent/5 p-6 text-center">
        <p className="text-lg font-medium text-foreground">
          Online store coming soon!
        </p>
        <p className="mt-2 text-sm text-muted">
          In the meantime, get in touch to order merchandise directly.{" "}
          <Link href="/contact" className="font-medium text-accent hover:underline">
            Contact us
          </Link>
        </p>
      </div>

      {/* Product Preview */}
      <section className="mt-12">
        <h2 className="mb-8 text-2xl font-bold uppercase tracking-wide text-foreground">
          Merchandise
        </h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {products.map((product) => (
            <div
              key={product.name}
              className="rounded-2xl border border-border bg-surface overflow-hidden"
            >
              {/* Image placeholder */}
              <div className="flex h-48 items-center justify-center bg-gradient-to-br from-accent/10 to-surface-light">
                <svg className="h-16 w-16 text-accent/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0 0 22.5 18.75V5.25A2.25 2.25 0 0 0 20.25 3H3.75A2.25 2.25 0 0 0 1.5 5.25v13.5A2.25 2.25 0 0 0 3.75 21Z" />
                </svg>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-lg font-bold text-foreground">{product.name}</h3>
                  <span className="shrink-0 text-lg font-bold text-accent">{product.price}</span>
                </div>
                <p className="mt-2 text-sm text-muted">{product.description}</p>
                <p className="mt-3 text-xs font-medium uppercase tracking-wide text-muted">
                  Contact to order
                </p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-muted">
          * Prices are in NZD. All prices are indicative — contact us for exact pricing and availability.
        </p>
      </section>
    </div>
  );
}
