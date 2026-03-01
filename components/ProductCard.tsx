import Image from "next/image";
import Link from "next/link";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
  showButton?: boolean;
}

export default function ProductCard({ product, showButton = true }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-0.5">
      <Link href={`/products/${product.id}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-slate-100">
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
        <div className="p-4 sm:p-5">
          <h3 className="font-display text-lg font-semibold text-slate-900 line-clamp-2">
            {product.title}
          </h3>
          <p className="mt-1 text-xl font-bold text-brand-600">
            ${product.price.toFixed(2)}
          </p>
        </div>
      </Link>
      {showButton && (
        <div className="px-4 pb-4 sm:px-5 sm:pb-5">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              addToCart(product);
            }}
            className="w-full rounded-xl bg-slate-900 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2"
          >
            Add to cart
          </button>
        </div>
      )}
    </article>
  );
}
