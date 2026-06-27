import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/topics/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        math: {
          definition: "#1e3a5f",
          theorem: "#1a4731",
          proof: "#3d1f5c",
          example: "#4a2c0a",
          note: "#1a3a4f",
        },
      },
    },
  },
  plugins: [],
};

export default config;
