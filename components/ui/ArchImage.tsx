"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface ArchImageProps {
  src?: string;
  alt: string;
  label?: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  onClick?: () => void;
}

export function ArchImage({
  src,
  alt,
  label = "Add photo",
  className,
  priority = false,
  sizes = "(max-width: 768px) 50vw, 25vw",
  onClick,
}: ArchImageProps) {
  const [error, setError] = useState(false);
  const showPlaceholder = !src || error;

  return (
    <div
      className={cn(
        "arch-mask-lg relative aspect-[3/4] w-full bg-blush-pink/40 shadow-soft",
        onClick && "cursor-pointer transition-transform duration-300 hover:scale-[1.02]",
        className
      )}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") onClick();
            }
          : undefined
      }
    >
      {showPlaceholder ? (
        <div className="flex h-full flex-col items-center justify-center gap-2 p-4 text-center">
          <svg
            className="h-10 w-10 text-mocha-brown/30"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <span className="text-xs uppercase tracking-wider text-mocha-brown/50">
            {label}
          </span>
        </div>
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          sizes={sizes}
          priority={priority}
          onError={() => setError(true)}
        />
      )}
    </div>
  );
}
