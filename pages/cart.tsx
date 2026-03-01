import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { items, removeOne, addToCart, totalPrice, totalItems } = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h1 className="font-display text-2xl font-bold text-slate-900">Your cart</h1>
        <p className="mt-4 text-slate-600">Your cart is empty.</p>
        <Link
          href="/products"
          className="mt-6 inline-block rounded-xl bg-brand-500 px-6 py-2.5 font-medium text-white hover:bg-brand-600"
        >
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-bold text-slate-900">Your cart</h1>
      <p className="mt-1 text-slate-600">{totalItems} item{totalItems !== 1 ? "s" : ""}</p>

      <ul className="mt-8 space-y-4">
        {items.map(({ product, quantity }) => (
          <li
            key={product.id}
            className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-card sm:flex-row sm:items-center"
          >
            <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-xl bg-slate-100">
              <Image
                src={product.image}
                alt={product.title}
                fill
                className="object-cover"
                sizes="96px"
              />
            </div>
            <div className="min-w-0 flex-1">
              <Link
                href={`/products/${product.id}`}
                className="font-display font-semibold text-slate-900 hover:text-brand-600"
              >
                {product.title}
              </Link>
              <p className="text-brand-600 font-medium">
                ${product.price.toFixed(2)} each
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => removeOne(product.id)}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 text-slate-700 transition hover:bg-slate-100"
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="min-w-[2rem] text-center font-medium">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => addToCart(product)}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 text-slate-700 transition hover:bg-slate-100"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
            <p className="font-semibold text-slate-900 sm:text-right">
              ${(product.price * quantity).toFixed(2)}
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-col items-end gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-6">
        <p className="text-lg">
          <span className="text-slate-600">Total: </span>
          <span className="font-display font-bold text-slate-900">
            ${totalPrice.toFixed(2)}
          </span>
        </p>
        <p className="text-sm text-slate-500">
          (No backend — checkout is disabled.)
        </p>
      </div>
    </div>
  );
}
