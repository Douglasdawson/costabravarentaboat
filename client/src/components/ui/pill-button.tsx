import * as React from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Main button of every public page: full pill, label on the left and arrow on the right. `dark` is navy, `light` is the
 * white pill that sits on navy or on a photo. Polymorphic: `as={Link}` or `href` for links, nothing for a <button>.
 * On a phone it fills its column; from `sm` it is as wide as its label.
 */
type PillButtonProps = {
  tone?: "dark" | "light";
  as?: React.ElementType;
  className?: string;
  children: React.ReactNode;
  /** Submit buttons: replaces label and arrow (see `SendContent`). */
  content?: React.ReactNode;
} & Omit<React.AllHTMLAttributes<HTMLElement>, "as" | "children" | "className" | "content">;

export function PillButton({
  tone = "dark",
  as,
  className,
  children,
  content,
  ...props
}: PillButtonProps) {
  const Comp: React.ElementType = as ?? (props.href ? "a" : "button");
  // Leaving for another site points out of the page; WhatsApp keeps the arrow, it is our own chat.
  const Arrow =
    props.target === "_blank" && !/wa\.me/.test(props.href ?? "") ? ArrowUpRight : ArrowRight;
  const extra = Comp === "button" && !props.type ? { type: "button" as const } : {};
  return (
    <Comp
      {...extra}
      {...props}
      className={cn(
        "group/pill inline-flex min-h-[52px] w-full max-sm:max-w-[440px] cursor-pointer items-center justify-between gap-4 rounded-full py-2.5 pl-6 pr-5 text-left text-base font-medium leading-tight transition-transform duration-200 motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-60 sm:w-auto",
        tone === "dark"
          ? "bg-cta text-cta-foreground focus-visible:outline-cta dark:text-background"
          : "bg-white text-[hsl(215_45%_20%)] shadow-hundida focus-visible:outline-white",
        className
      )}
    >
      {content ?? (
        <>
          <span className="inline-flex min-w-0 items-center text-balance">{children}</span>
          <Arrow
            className="h-5 w-5 shrink-0 transition-transform duration-300 ease-out motion-reduce:transition-none [@media(hover:hover)]:group-hover/pill:translate-x-1"
            aria-hidden="true"
          />
        </>
      )}
    </Comp>
  );
}
