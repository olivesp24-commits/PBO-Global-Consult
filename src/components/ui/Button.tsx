import { cva, type VariantProps } from "class-variance-authority";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { AnimatedButtonLabel } from "@/components/ui/AnimatedButtonLabel";
import { cn } from "@/lib/utils";

/**
 * FTI-inspired signature consulting button system adapted to PBO's navy & gold tokens:
 * - Asymmetric 10px/0px diagonal radius (`rounded-tl-[10px] rounded-br-[10px]`)
 * - 500ms smooth transition flipping corners on hover (`rounded-tr-[10px] rounded-bl-[10px]`)
 * - Min height 48px (md) / 56px (lg) for accessible touch targets
 */
export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2.5 font-sans font-semibold tracking-[0.01em] transition-all duration-500 ease-[cubic-bezier(0.2,0,0,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)] disabled:opacity-50 disabled:pointer-events-none select-none cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "rounded-tl-[10px] rounded-br-[10px] rounded-tr-none rounded-bl-none border border-[var(--gold-500)] bg-[var(--gold-500)] text-[var(--navy-950)] hover:rounded-tl-none hover:rounded-br-none hover:rounded-tr-[10px] hover:rounded-bl-[10px] hover:bg-[var(--ivory-50)] hover:border-[var(--ivory-50)] hover:text-[var(--navy-950)]",
        "primary-dark":
          "rounded-tl-[10px] rounded-br-[10px] rounded-tr-none rounded-bl-none border border-[var(--navy-900)] bg-[var(--navy-900)] text-[var(--ivory-50)] hover:rounded-tl-none hover:rounded-br-none hover:rounded-tr-[10px] hover:rounded-bl-[10px] hover:bg-[var(--surface)] hover:text-[var(--navy-900)]",
        secondary:
          "rounded-tl-[10px] rounded-br-[10px] rounded-tr-none rounded-bl-none border border-[var(--navy-900)] bg-transparent text-[var(--navy-900)] hover:rounded-tl-none hover:rounded-br-none hover:rounded-tr-[10px] hover:rounded-bl-[10px] hover:bg-[var(--navy-900)] hover:text-[var(--ivory-50)]",
        "secondary-inverse":
          "rounded-tl-[10px] rounded-br-[10px] rounded-tr-none rounded-bl-none border border-[var(--gold-500)] bg-transparent text-[var(--ivory-50)] hover:rounded-tl-none hover:rounded-br-none hover:rounded-tr-[10px] hover:rounded-bl-[10px] hover:bg-[var(--gold-500)] hover:text-[var(--navy-950)]",
        link: "px-0 py-1 h-auto min-h-[44px] bg-transparent text-[var(--navy-900)] border-b border-[var(--gold-500)] rounded-none text-[13px] uppercase tracking-[0.08em] hover:text-[var(--gold-700)] group",
        "link-inverse":
          "px-0 py-1 h-auto min-h-[44px] bg-transparent text-[var(--ivory-50)] border-b border-[var(--gold-500)] rounded-none text-[13px] uppercase tracking-[0.08em] hover:text-[var(--gold-400)] group",
      },
      size: {
        md: "min-h-[48px] px-6 text-[14px]",
        lg: "min-h-[56px] px-8 text-[15px]",
        inline: "min-h-[44px] px-0 text-[13px]",
      },
    },
    defaultVariants: {
      variant: "primary-dark",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  withArrow?: boolean;
}

export function Button({
  className,
  variant,
  size,
  withArrow = false,
  children,
  ...props
}: ButtonProps) {
  const effectiveSize =
    variant === "link" || variant === "link-inverse" ? "inline" : size;
  return (
    <button
      className={cn(
        "group",
        buttonVariants({ variant, size: effectiveSize }),
        className
      )}
      {...props}
    >
      <AnimatedButtonLabel>{children}</AnimatedButtonLabel>
      {withArrow && (
        <ArrowRight
          className="h-4 w-4 stroke-[1.75] transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-1.5"
          aria-hidden="true"
        />
      )}
    </button>
  );
}

export interface ButtonLinkProps
  extends AnchorHTMLAttributes<HTMLAnchorElement>,
    VariantProps<typeof buttonVariants> {
  href: string;
  withArrow?: boolean;
}

export function ButtonLink({
  href,
  className,
  variant,
  size,
  withArrow = false,
  children,
  ...props
}: ButtonLinkProps) {
  const effectiveSize =
    variant === "link" || variant === "link-inverse" ? "inline" : size;
  return (
    <Link
      href={href}
      className={cn(
        "group",
        buttonVariants({ variant, size: effectiveSize }),
        className
      )}
      {...props}
    >
      <AnimatedButtonLabel>{children}</AnimatedButtonLabel>
      {withArrow && (
        <ArrowRight
          className="h-4 w-4 stroke-[1.75] transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-1.5"
          aria-hidden="true"
        />
      )}
    </Link>
  );
}
