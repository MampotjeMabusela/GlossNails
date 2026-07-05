import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline" | "whatsapp";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  external?: boolean;
  children: React.ReactNode;
  className?: string;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-mocha-brown text-cream hover:bg-deep-brown hover:scale-[1.03] shadow-pill",
  secondary:
    "bg-blush-pink text-deep-brown hover:bg-mocha-brown hover:text-cream hover:scale-[1.03] shadow-soft",
  outline:
    "border-2 border-mocha-brown text-mocha-brown hover:bg-mocha-brown hover:text-cream",
  whatsapp:
    "bg-[#25D366] text-white hover:bg-[#1da851] hover:scale-[1.03] shadow-soft",
};

const sizes: Record<ButtonSize, string> = {
  sm: "px-5 py-2 text-xs tracking-wide",
  md: "px-8 py-3 text-sm tracking-wider",
  lg: "px-10 py-4 text-sm tracking-widest",
};

export function Button({
  variant = "primary",
  size = "md",
  href,
  external,
  children,
  className,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-pill font-sans font-medium uppercase transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mocha-brown disabled:opacity-50 disabled:pointer-events-none",
    variants[variant],
    sizes[size],
    className
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
