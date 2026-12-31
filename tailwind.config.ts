import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";
import plugin from "tailwindcss/plugin";
import typography from "@tailwindcss/typography";

export default {
  darkMode: ["class"],
  // A finger leaves :hover stuck on what it touched: hover styles are for mice only.
  future: { hoverOnlyWhenSupported: true },
  content: ["./client/index.html", "./client/src/**/*.{js,jsx,ts,tsx}", "./shared/framedHero.ts"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.5rem",
        lg: "2rem",
        xl: "3rem",
        "2xl": "4rem",
      },
    },
    extend: {
      screens: {
        xs: "375px",
      },
      // --rs (index.css) is 1 by default and >1 where corner-shape is supported: a squircle of the same radius
      // reads tighter than a circular arc, so the radii grow to keep the same softness.
      borderRadius: {
        DEFAULT: "calc(0.25rem * var(--rs, 1))" /* bare `rounded`: same 4px scale as sm */,
        sm: "calc(0.25rem * var(--rs, 1))" /* 4px */,
        md: "calc(0.5rem * var(--rs, 1))" /* 8px */,
        lg: "calc(0.75rem * var(--rs, 1))" /* 12px */,
        xl: "calc(0.75rem * var(--rs, 1))",
        "2xl": "calc(1rem * var(--rs, 1))",
        "3xl": "calc(1.5rem * var(--rs, 1))",
      },
      colors: {
        // Flat / base colors (regular buttons)
        background: "hsl(var(--background) / <alpha-value>)",
        foreground: "hsl(var(--foreground) / <alpha-value>)",
        border: "hsl(var(--border) / <alpha-value>)",
        input: "hsl(var(--input) / <alpha-value>)",
        card: {
          DEFAULT: "hsl(var(--card) / <alpha-value>)",
          foreground: "hsl(var(--card-foreground) / <alpha-value>)",
          border: "hsl(var(--card-border) / <alpha-value>)",
        },
        popover: {
          DEFAULT: "hsl(var(--popover) / <alpha-value>)",
          foreground: "hsl(var(--popover-foreground) / <alpha-value>)",
          border: "hsl(var(--popover-border) / <alpha-value>)",
        },
        primary: {
          DEFAULT: "hsl(var(--primary) / <alpha-value>)",
          foreground: "hsl(var(--primary-foreground) / <alpha-value>)",
          border: "var(--primary-border)",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary) / <alpha-value>)",
          foreground: "hsl(var(--secondary-foreground) / <alpha-value>)",
          border: "var(--secondary-border)",
        },
        muted: {
          DEFAULT: "hsl(var(--muted) / <alpha-value>)",
          foreground: "hsl(var(--muted-foreground) / <alpha-value>)",
          border: "var(--muted-border)",
        },
        accent: {
          DEFAULT: "hsl(var(--accent) / <alpha-value>)",
          foreground: "hsl(var(--accent-foreground) / <alpha-value>)",
          border: "var(--accent-border)",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive) / <alpha-value>)",
          foreground: "hsl(var(--destructive-foreground) / <alpha-value>)",
          border: "var(--destructive-border)",
        },
        nav: "hsl(var(--nav) / <alpha-value>)",
        // Tint of the framed hero (PageHero variant="framed"), shared with the school's web.
        cielo: "hsl(var(--cielo) / <alpha-value>)",
        panel: "var(--panel)",
        cta: {
          DEFAULT: "hsl(var(--cta) / <alpha-value>)",
          foreground: "hsl(var(--cta-foreground) / <alpha-value>)",
        },
        whatsapp: {
          DEFAULT: "hsl(var(--whatsapp) / <alpha-value>)",
          hover: "hsl(var(--whatsapp-hover) / <alpha-value>)",
          active: "hsl(var(--whatsapp-active) / <alpha-value>)",
        },
        success: {
          DEFAULT: "hsl(var(--success) / <alpha-value>)",
          foreground: "hsl(var(--success-foreground) / <alpha-value>)",
        },
        popular: {
          DEFAULT: "hsl(var(--popular) / <alpha-value>)",
          foreground: "hsl(var(--popular-foreground) / <alpha-value>)",
        },
        "hero-cta-secondary": {
          DEFAULT: "hsl(var(--hero-cta-secondary) / <alpha-value>)",
          hover: "hsl(var(--hero-cta-secondary-hover) / <alpha-value>)",
        },
        "dark-surface": "hsl(var(--dark-surface) / <alpha-value>)",
        ring: "hsl(var(--ring) / <alpha-value>)",
        chart: {
          "1": "hsl(var(--chart-1) / <alpha-value>)",
          "2": "hsl(var(--chart-2) / <alpha-value>)",
          "3": "hsl(var(--chart-3) / <alpha-value>)",
          "4": "hsl(var(--chart-4) / <alpha-value>)",
          "5": "hsl(var(--chart-5) / <alpha-value>)",
        },
        sidebar: {
          ring: "hsl(var(--sidebar-ring) / <alpha-value>)",
          DEFAULT: "hsl(var(--sidebar) / <alpha-value>)",
          foreground: "hsl(var(--sidebar-foreground) / <alpha-value>)",
          border: "hsl(var(--sidebar-border) / <alpha-value>)",
        },
        "sidebar-primary": {
          DEFAULT: "hsl(var(--sidebar-primary) / <alpha-value>)",
          foreground: "hsl(var(--sidebar-primary-foreground) / <alpha-value>)",
          border: "var(--sidebar-primary-border)",
        },
        "sidebar-accent": {
          DEFAULT: "hsl(var(--sidebar-accent) / <alpha-value>)",
          foreground: "hsl(var(--sidebar-accent-foreground) / <alpha-value>)",
          border: "var(--sidebar-accent-border)",
        },
        status: {
          online: "rgb(34 197 94)",
          away: "rgb(245 158 11)",
          busy: "rgb(239 68 68)",
          offline: "rgb(156 163 175)",
        },
      },
      // Heading scale, mobile first (px at 390 -> max): display 36 -> 60 for
      // photo-hero landings, h1 30 -> 44 for content pages, h2 24 -> 36.
      // h1 must always read bigger than h2 on a phone; before this, both were 24px.
      // Todo texto publico lleva 1px menos: --fs-cut vale 1px en :root y 0 en el CRM (html.crm, ver index.css).
      // Las clases text-[...] arbitrarias hacen lo mismo con calc(... - var(--fs-cut)).
      fontSize: {
        display: [
          "calc(clamp(2rem, 4.4vw + 0.5rem, 3.25rem) - var(--fs-cut))",
          { lineHeight: "1.06", letterSpacing: "-0.02em" },
        ],
        h1: ["calc(clamp(1.875rem, 1.45rem + 1.8vw, 2.75rem) - var(--fs-cut))", { lineHeight: "1.15" }],
        h2: ["calc(clamp(1.5rem, 1.2rem + 1.2vw, 2.25rem) - var(--fs-cut))", { lineHeight: "1.2" }],
        "xs": ["calc(0.75rem - var(--fs-cut))", "1rem"],
        "sm": ["calc(0.875rem - var(--fs-cut))", "1.25rem"],
        "base": ["calc(1rem - var(--fs-cut))", "1.5rem"],
        "lg": ["calc(1.125rem - var(--fs-cut))", "1.75rem"],
        "xl": ["calc(1.25rem - var(--fs-cut))", "1.75rem"],
        "2xl": ["calc(1.5rem - var(--fs-cut))", "2rem"],
        "3xl": ["calc(1.875rem - var(--fs-cut))", "2.25rem"],
        "4xl": ["calc(2.25rem - var(--fs-cut))", "2.5rem"],
        "5xl": ["calc(3rem - var(--fs-cut))", "1"],
        "6xl": ["calc(3.75rem - var(--fs-cut))", "1"],
        "7xl": ["calc(4.5rem - var(--fs-cut))", "1"],
        "8xl": ["calc(6rem - var(--fs-cut))", "1"],
        "9xl": ["calc(8rem - var(--fs-cut))", "1"],
      },
      fontFamily: {
        sans: ["'Archivo'", "Inter", "var(--font-sans)"],
        display: ["'Clash Display'", "'Archivo'", "sans-serif"],
        serif: ["var(--font-serif)"],
        mono: ["var(--font-mono)"],
        heading: ["'Clash Display'", "Inter", "sans-serif"],
      },
      keyframes: {
        appear: {
          from: { opacity: "0", transform: "translateY(var(--appear-y, 18px))" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        // One full period of the 28px-step sea wave in TitulinIllustrations (56 user units): loops without a seam.
        "wave-flow": {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(56px)" },
        },
        // Selection frame hopping through three calendar slots (TitulinIllustrations calendar): step-like, 3 s loop.
        // Clipboard lines filling in one by one, then the check popping in (TitulinIllustrations clipboard): 3 s loop.
        "line-fill-1": {
          "0%, 3%": { transform: "scaleX(0)", opacity: "1" },
          "17%, 92%": { transform: "scaleX(1)", opacity: "1" },
          "98%": { transform: "scaleX(1)", opacity: "0" },
          "100%": { transform: "scaleX(0)", opacity: "0" },
        },
        "line-fill-2": {
          "0%, 14%": { transform: "scaleX(0)", opacity: "1" },
          "30%, 92%": { transform: "scaleX(1)", opacity: "1" },
          "98%": { transform: "scaleX(1)", opacity: "0" },
          "100%": { transform: "scaleX(0)", opacity: "0" },
        },
        "line-fill-3": {
          "0%, 27%": { transform: "scaleX(0)", opacity: "1" },
          "38%, 92%": { transform: "scaleX(1)", opacity: "1" },
          "98%": { transform: "scaleX(1)", opacity: "0" },
          "100%": { transform: "scaleX(0)", opacity: "0" },
        },
        "check-pop": {
          "0%, 40%": { transform: "scale(0)", opacity: "0" },
          "50%": { transform: "scale(1.2)", opacity: "1" },
          "58%, 92%": { transform: "scale(1)", opacity: "1" },
          "98%": { transform: "scale(1)", opacity: "0" },
          "100%": { transform: "scale(0)", opacity: "0" },
        },
        "slot-pick": {
          "0%, 20%": { transform: "translateY(0)" },
          "32%, 54%": { transform: "translateY(32px)" },
          "66%, 90%": { transform: "translateY(64px)" },
          "100%": { transform: "translateY(0)" },
        },
        // Sun rays turning a full circle (TitulinIllustrations Sun); linear so the speed never changes.
        "sun-spin": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        // Boat riding the same wave (2.8 s beat): a small lift and tilt, back to where it started.
        "boat-bob": {
          "0%, 100%": { transform: "translateY(0) rotate(-1deg)" },
          "50%": { transform: "translateY(-4px) rotate(1deg)" },
        },
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        "out-quint": "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      boxShadow: {
        // White piece sunk into its surface (badges, light pills): inner edge plus an inner shadow at the top.
        hundida: "inset 0 0 0 1px rgb(0 0 0 / 0.16), inset 0 3px 6px rgb(0 0 0 / 0.14)",
      },
      animation: {
        appear: "appear 0.9s cubic-bezier(0.22, 1, 0.36, 1) both",
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "wave-flow": "wave-flow 2.8s linear infinite",
        "boat-bob": "boat-bob 2.8s ease-in-out infinite",
        "sun-spin": "sun-spin 24s linear infinite",
        "slot-pick": "slot-pick 3s ease-in-out infinite",
        "line-fill-1": "line-fill-1 3s cubic-bezier(0.25, 1, 0.5, 1) infinite",
        "line-fill-2": "line-fill-2 3s cubic-bezier(0.25, 1, 0.5, 1) infinite",
        "line-fill-3": "line-fill-3 3s cubic-bezier(0.25, 1, 0.5, 1) infinite",
        "check-pop": "check-pop 3s cubic-bezier(0.34, 1.56, 0.64, 1) infinite",
      },
    },
  },
  plugins: [
    tailwindcssAnimate,
    typography,
    // pointer-coarse: targets tactiles (iPhone Y iPad, que a 820/1024 recibe el
    // layout de escritorio pero sigue siendo un dedo). No cambia nada con raton.
    plugin(({ addVariant }) => {
      addVariant("pointer-coarse", "@media (pointer: coarse)");
      // Phone on its side: asked by HEIGHT. sm:/md: are generated later and win: use `bajo:!...` against them.
      addVariant("bajo", "@media (max-height: 500px) and (orientation: landscape)");
      // Framed hero in two columns (copy | photo): desktop landscape or a phone on its side, never a portrait tablet.
      addVariant(
        "partido",
        "@media (orientation: landscape) and (min-width: 1024px), (orientation: landscape) and (max-height: 500px)"
      );
    }),
  ],
} satisfies Config;
