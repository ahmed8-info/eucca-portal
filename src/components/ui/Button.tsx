import React from "react";
import Link from "next/link";

type ButtonVariant = "primary" | "secondary" | "ghost" | "reversed" | "outline-reversed";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  href?: string;
  children: React.ReactNode;
  className?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-flag-blue text-paper hover:bg-wordmark-blue border border-flag-blue hover:shadow-[0_6px_16px_-6px_rgba(4,33,138,0.3)]",
  secondary:
    "bg-paper text-wordmark-blue hover:bg-flag-blue-20/40 border-[1.5px] border-flag-blue",
  ghost:
    "bg-transparent text-wordmark-blue hover:bg-grey-10 border border-transparent",
  reversed:
    "bg-paper text-wordmark-blue hover:bg-flag-blue-20 border border-paper hover:shadow-[0_6px_16px_-6px_rgba(0,0,0,0.22)]",
  "outline-reversed":
    "bg-transparent text-paper hover:bg-paper/10 border-[1.5px] border-paper",
};

export function Button({
  variant = "primary",
  href,
  children,
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  const classes = `group font-ui inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold rounded-[2px] transition-all duration-200 ease-out hover:-translate-y-px active:translate-y-0 cursor-pointer whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed ${variantClasses[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
