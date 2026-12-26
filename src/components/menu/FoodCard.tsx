"use client";

import Image from "next/image";
import { useState } from "react";
import { addToCart, useCart } from "@/lib/cart";
import QuantityStepper from "@/components/QuantityStepper";
import type { Dish } from "@/data/menu";

const formatPrice = (value: number) => `$${value.toFixed(2)}`;

function Stars({ value }: { value: number }) {
  return (
    <span role="img" aria-label={`Rated ${value} out of 5`} className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <svg
          key={n}
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={`size-4 lg:size-5 ${n <= value ? "fill-warning-light stroke-warning-light" : "fill-none stroke-gray-4"}`}
          strokeWidth="1.5"
          strokeLinejoin="round"
        >
          <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
        </svg>
      ))}
    </span>
  );
}

export default function FoodCard({ dish }: { dish: Dish }) {
  const [liked, setLiked] = useState(false);
  const inCart = useCart()?.[dish.id] ?? 0;
  const [imageFailed, setImageFailed] = useState(false);

  const oldPrice = dish.discount ? Math.round((dish.price / (1 - dish.discount / 100)) * 2) / 2 : null;

  return (
    <article className="flex overflow-hidden rounded-2xl border border-accent bg-white">
      <div className="relative w-24 shrink-0 self-stretch bg-gray-3 sm:w-32 lg:w-44">
        {imageFailed ? (
          <span className="absolute inset-0 flex items-center justify-center text-gray-5" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="size-8">
              <path d="M7 3v8a2 2 0 0 0 2 2v8M11 3v8M7 7h4M17 3c-2 2-3 5-3 8h3v10" />
            </svg>
          </span>
        ) : (
          <Image
            src={`/menu/${dish.id}.png`}
            alt={dish.name}
            fill
            sizes="(min-width: 1024px) 176px, 128px"
            className="object-cover"
            onError={() => setImageFailed(true)}
          />
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1 p-3 lg:gap-2 lg:p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-caption-lg lg:text-h6">{dish.name}</h3>
          <button
            type="button"
            aria-label={liked ? `Remove ${dish.name} from favorites` : `Add ${dish.name} to favorites`}
            aria-pressed={liked}
            onClick={() => setLiked((v) => !v)}
            className="shrink-0 text-gray-6"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              strokeWidth="1.5"
              strokeLinejoin="round"
              className={`size-5 lg:size-6 ${liked ? "fill-error-light stroke-error-light" : "fill-none stroke-current"}`}
            >
              <path d="M12 20s-8-4.5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6.5-8 11-8 11z" />
            </svg>
          </button>
        </div>

        <p className="line-clamp-2 text-caption-md text-gray-7 lg:text-body-sm">{dish.description}</p>

        <div className="mt-auto flex items-end justify-between gap-2 pt-1">
          <Stars value={dish.rating} />
          <div className="flex flex-col items-end">
            {dish.discount && oldPrice && (
              <span className="flex items-center gap-1 text-caption-md lg:text-body-sm">
                <span className="rounded bg-error-light px-1 text-white">{dish.discount}% OFF</span>
                <s className="text-gray-5">{formatPrice(oldPrice)}</s>
              </span>
            )}
            <span className="text-caption-lg lg:text-body-md">{formatPrice(dish.price)}</span>
          </div>
        </div>

        {inCart > 0 ? (
          <QuantityStepper id={dish.id} name={dish.name} quantity={inCart} className="mt-1 flex-row-reverse lg:py-1" />
        ) : (
          <button
            type="button"
            onClick={() => addToCart(dish.id)}
            className="mt-1 rounded bg-primary py-1 text-caption-md text-white transition-colors hover:bg-shade-1 lg:py-2 lg:text-button-lg"
          >
            Add to Cart
          </button>
        )}
      </div>
    </article>
  );
}
