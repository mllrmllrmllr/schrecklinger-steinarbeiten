module.exports = {
  content: ["./dist/**/*.html", "./src/**/*.{md,html,njk}"],
  theme: {
    fontSize: {
      // base: ["1.125rem", { lineHeight: "1.5" }],
      // rg: "1.125rem", // 19
      xs: "0.8421052632rem", // 16
      sm: "0.875rem", // 14
      base: ["1.1875rem", { lineHeight: "1.5" }],
      rg: "1.1875rem", // 19
      md: "1.3125rem", // 21
      lg: "1.75rem", // 28
      xl: "2.25rem", // 36
      xl2: "3.25rem", // 48
      xl3: "3.75rem", // 48
    },
    colors: {
      transparent: "transparent",
      current: "currentColor",
      white: "#ffffff",
      black: "#000000",
      neutral: "#e1e1e1",
      "neutral-medium": "rgb(118, 118, 118)",
      "neutral-dark": "rgb(53,53,53)",
    },
    letterSpacing: {
      wide: "0.02em",
    },
    extend: {
      fontWeight: {
        normal: "500",
        medium: "600",
        bold: "700",
      },
      fontFamily: { sans: ["Work Sans", "sans-serif"] },
      width: {
        logo: "10rem", // 160
        "logo-medium": "13.75rem", // 220
        "logo-large": "15.8125rem", // 317
      },
      brightness: {
        25: ".25",
        65: ".65",
        175: "1.75",
      },
    },
  },
  plugins: [require("@tailwindcss/forms"), require("@tailwindcss/typography")],
};
