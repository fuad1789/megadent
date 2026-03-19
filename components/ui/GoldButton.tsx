import Link from "next/link";
import { type ReactNode } from "react";

interface GoldButtonProps {
  href?: string;
  onClick?: () => void;
  variant?: "filled" | "outline";
  children: ReactNode;
  className?: string;
  external?: boolean;
}

export default function GoldButton({
  href,
  onClick,
  variant = "filled",
  children,
  className = "",
  external = false,
}: GoldButtonProps) {
  const base =
    "inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm transition-all duration-300 cursor-pointer select-none";

  const styles =
    variant === "filled"
      ? "bg-gold text-navy-dark hover:bg-gold-light hover:scale-105 shadow-lg shadow-gold/30"
      : "border-2 border-gold text-gold hover:bg-gold hover:text-navy-dark hover:scale-105";

  const combined = `${base} ${styles} ${className}`;

  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={combined}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={combined}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={combined}>
      {children}
    </button>
  );
}
