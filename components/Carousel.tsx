import { useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const slides = [
  {
    id: "c1",
    title: "New Arrivals",
    subtitle: "Discover our latest collection",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=600&fit=crop",
    cta: "Shop now",
    href: "/products",
  },
  {
    id: "c2",
    title: "Summer Essentials",
    subtitle: "Light, fresh, and ready for the season",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&h=600&fit=crop",
    cta: "View collection",
    href: "/products",
  },
  {
    id: "c3",
    title: "Free Shipping",
    subtitle: "On orders over $50",
    image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&h=600&fit=crop",
    cta: "Learn more",
    href: "/about",
  },
];

export default function Carousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    let idx = 0;
    const interval = setInterval(() => {
      idx = (idx + 1) % slides.length;
      el.scrollTo({ left: el.clientWidth * idx, behavior: "smooth" });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      ref={scrollRef}
      className="carousel-container flex h-[320px] w-full overflow-x-auto snap-x snap-mandatory rounded-2xl border border-slate-200/80 bg-slate-100 shadow-inner md:h-[400px]"
    >
      {slides.map((slide) => (
        <div
          key={slide.id}
          className="carousel-slide relative min-w-full flex-shrink-0"
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-slate-900/40" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center text-white">
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              {slide.title}
            </h2>
            <p className="max-w-md text-lg text-white/90">{slide.subtitle}</p>
            <Link
              href={slide.href}
              className="mt-2 rounded-xl bg-white px-6 py-2.5 font-medium text-slate-900 transition hover:bg-slate-100"
            >
              {slide.cta}
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
