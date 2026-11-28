import type { Config } from "tailwindcss";

// Breakpoints mirror GrocerGo's desktop-first (max-width) screen system:
// `md:` means "767px and below", `xl:` means "1279px and below", etc.
const config: Config = {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    screens: {
      xgg: { max: "1920px" },
      gg: { max: "1739px" },
      xxl: { max: "1535px" },
      xl: { max: "1279px" },
      lg: { max: "1023px" },
      md: { max: "767px" },
      sm: { max: "639px" },
      xs: { max: "479px" },
      xxs: { max: "364px" },
    },
    extend: {
      colors: {
        // Single, restrained accent taken from Step Inn's red shop signage.
        brand: {
          50: "#fdf3f2",
          100: "#fbe4e1",
          500: "#d8483b",
          600: "#c23a2e",
          700: "#a02f25",
        },
      },
      fontSize: {
        // Modular type scale (≈1.25 ratio)
        "display-xl": ["3.815rem", { lineHeight: "1.05", letterSpacing: "-0.035em" }],
        "display-lg": ["3.052rem", { lineHeight: "1.08", letterSpacing: "-0.03em" }],
        "display-md": ["2.441rem", { lineHeight: "1.12", letterSpacing: "-0.025em" }],
        "display-sm": ["1.953rem", { lineHeight: "1.2", letterSpacing: "-0.02em" }],
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
