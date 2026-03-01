import Image from "next/image";
import { useRouter } from "next/router";
import { useCart } from "@/context/CartContext";
import { products } from "@/data/products";

export default function ProductDetailPage() {
  const router = useRouter();
  const { id } = router.query;
  const { addToCart } = useCart();
  const product = typeof id === "string" ? products.find((p) => p.id === id) : null;

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center">
        <p className="text-slate-600">Product not found.</p>
        <button
          type="button"
          onClick={() => router.push("/products")}
          className="mt-4 text-brand-600 hover:underline"
        >
          Back to products
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
        <div className="flex flex-col justify-center">
          <h1 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
            {product.title}
          </h1>
          <p className="mt-2 text-2xl font-bold text-brand-600">
            ${product.price.toFixed(2)}
          </p>
          {product.description && (
            <p className="mt-4 text-slate-600">{product.description}</p>
          )}
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="mt-6 w-full rounded-xl bg-slate-900 py-3 text-base font-medium text-white transition-colors hover:bg-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 sm:w-auto sm:px-8"
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}
